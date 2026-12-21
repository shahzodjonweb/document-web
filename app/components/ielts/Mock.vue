<script setup lang="ts">
/**
 * /app/ielts/mock/<id>: one mock exam (document-platform apps/ielts/mocks.py). Reading,
 * then Writing, each opened by the student and then under its own clock, counted down
 * from the server's time (GET gives `now`), never the device's. Answers are saved as
 * they change (PUT …/answers, a second after the last change, and when the page hides),
 * and kept in this tab too, so a dropped connection loses nothing it typed. When the
 * clock runs out the section is handed in with what is there; the server takes answers
 * for two minutes more. Then the mock is marked as a job, and its result is drawn here.
 */
import {
  ieltsAnswerKind,
  ieltsClock,
  ieltsError,
  ieltsInstructions,
  ieltsLeft,
  ieltsWords,
  type IeltsMock,
} from '../../composables/useIelts'

type Section = 'reading' | 'writing'
const props = defineProps<{ mockId: string }>()
const { t, path } = useLocale()
const ws = useWorkspace()
const telegram = useTelegramApp()
const tg = telegram.isMiniApp

const mock = ref<IeltsMock | null>(null)
const missing = ref(false)
const error = ref('')
const busy = ref<'' | 'start' | 'submit' | 'again'>('')
const skew = ref(0)
const now = ref(Date.now())
const reading = reactive<Record<string, string>>({})
const writing = reactive<Record<string, string>>({ task1: '', task2: '' })
const part = ref(0)
const taskKey = ref<'task1' | 'task2'>('task1')
const saveState = ref<'' | 'saving' | 'saved' | 'failed'>('')
let dirty = false

const KEPT = (section: Section) => `docmaster-ielts-mock-${props.mockId}-${section}`
const section = computed<Section | null>(() =>
  mock.value?.status === 'reading' || mock.value?.status === 'writing' ? mock.value.status : null,
)
const state = computed(() => (section.value ? mock.value!.sections[section.value].state : ''))
const open = computed(() => state.value === 'open')
const left = computed(() =>
  section.value ? ieltsLeft(mock.value!.sections[section.value].deadline, skew.value, now.value) : 0,
)
const passages = computed(() => mock.value?.reading?.passages || [])
const passage = computed(() => passages.value[part.value])
const tasks = computed(() => mock.value?.writing?.tasks || [])
const task = computed(() => tasks.value.find((row) => row.key === taskKey.value) || tasks.value[0])
const numbers = computed(() =>
  passages.value.flatMap((row, index) =>
    row.groups.flatMap((group) =>
      group.questions.map((question) => ({ number: question.number, part: index })),
    ),
  ),
)
const answered = computed(() => numbers.value.filter((row) => (reading[row.number] || '').trim()).length)
const moduleName = computed(() => (mock.value ? t(`ieltsModule_${mock.value.module}`) : ''))

// ------------------------------------------------------------------ loading

function fill(value: IeltsMock) {
  // What the server saved, then what this tab kept since (never sent, or sent and not yet answered).
  const kept = (name: Section) => {
    try {
      return JSON.parse(sessionStorage.getItem(KEPT(name)) || '{}') as Record<string, string>
    } catch {
      return {}
    }
  }
  if (value.reading)
    Object.assign(reading, (value.reading.answers || {}) as Record<string, string>, kept('reading'))
  if (value.writing)
    Object.assign(writing, (value.writing.answers || {}) as Record<string, string>, kept('writing'))
}
function take(value: IeltsMock, answers = true) {
  skew.value = Date.parse(value.now) - Date.now()
  now.value = Date.now()
  mock.value = value
  if (answers) fill(value)
  if (value.status === 'scoring') follow()
}
async function load(answers = true) {
  try {
    take(await ws.api<IeltsMock>(`/ielts/mocks/${encodeURIComponent(props.mockId)}`), answers)
  } catch (e: any) {
    if (e?.statusCode === 404 || e?.data?.error?.code === 'not_found') missing.value = true
    else error.value = ieltsError(e, t('ieltsLoadError'))
  }
}

let ticking: ReturnType<typeof setInterval> | null = null
let following: ReturnType<typeof setTimeout> | null = null
let stopped = false
onMounted(async () => {
  await load()
  ticking = setInterval(tick, 1000)
  document.addEventListener('visibilitychange', hidden)
})
onBeforeUnmount(() => {
  stopped = true
  if (ticking) clearInterval(ticking)
  if (following) clearTimeout(following)
  if (saving) clearTimeout(saving)
  document.removeEventListener('visibilitychange', hidden)
  if (dirty && open.value) save()
})

// ------------------------------------------------------------------ the clock

function tick() {
  now.value = Date.now()
  // Out of time: handed in with what is there. The server takes answers two minutes past the deadline.
  if (open.value && left.value <= 0 && !busy.value) submit(true)
}

// ------------------------------------------------------------------ saving

let saving: ReturnType<typeof setTimeout> | null = null
function changed() {
  if (!open.value || !section.value) return
  dirty = true
  sessionStorage.setItem(KEPT(section.value), JSON.stringify(section.value === 'reading' ? reading : writing))
  if (saving) clearTimeout(saving)
  saving = setTimeout(save, 1000)
}
watch(reading, changed)
watch(writing, changed)
function hidden() {
  if (document.visibilityState === 'hidden' && dirty) save()
}
async function save() {
  if (saving) clearTimeout(saving)
  saving = null
  if (!dirty || !section.value || !open.value) return
  const name = section.value
  dirty = false
  saveState.value = 'saving'
  try {
    await ws.api(`/ielts/mocks/${props.mockId}/${name}/answers`, {
      method: 'PUT',
      body: { answers: name === 'reading' ? { ...reading } : { ...writing } },
    })
    saveState.value = 'saved'
  } catch (e: any) {
    saveState.value = 'failed'
    if (e?.data?.error?.code === 'ielts_mock_closed') await load(false)
    else dirty = true
  }
}

// ------------------------------------------------------------------ sections

async function start() {
  if (!section.value || busy.value) return
  busy.value = 'start'
  error.value = ''
  try {
    take(
      await ws.api<IeltsMock>(`/ielts/mocks/${props.mockId}/${section.value}/start`, {
        method: 'POST',
        body: {},
      }),
    )
    part.value = 0
    taskKey.value = 'task1'
    telegram.haptic('success')
    window.scrollTo({ top: 0 })
  } catch (e) {
    error.value = ieltsError(e, t('genericError'))
    telegram.haptic('error')
  } finally {
    busy.value = ''
  }
}
async function submit(auto = false) {
  if (!section.value || busy.value) return
  const name = section.value
  if (!auto) {
    const unanswered =
      name === 'reading'
        ? numbers.value.length - answered.value
        : tasks.value.filter((row) => !(writing[row.key] || '').trim()).length
    const question = unanswered
      ? t(name === 'reading' ? 'ieltsMockSubmitReadingGaps' : 'ieltsMockSubmitWritingGaps', {
          count: unanswered,
        })
      : t(name === 'reading' ? 'ieltsMockSubmitReading' : 'ieltsMockSubmitWriting')
    if (!(await telegram.confirm(question))) return
  }
  busy.value = 'submit'
  error.value = ''
  if (saving) clearTimeout(saving)
  try {
    const value = await ws.api<IeltsMock>(`/ielts/mocks/${props.mockId}/${name}/submit`, {
      method: 'POST',
      body: { answers: name === 'reading' ? { ...reading } : { ...writing } },
    })
    dirty = false
    sessionStorage.removeItem(KEPT(name))
    take(value, false)
    telegram.haptic('success')
    window.scrollTo({ top: 0 })
    if (value.status !== 'reading' && value.status !== 'writing') ws.loadAccount().catch(() => {})
  } catch (e: any) {
    if (e?.data?.error?.code === 'ielts_mock_closed') await load(false)
    else error.value = ieltsError(e, t('genericError'))
    telegram.haptic('error')
  } finally {
    busy.value = ''
  }
}
async function again() {
  if (busy.value) return
  busy.value = 'again'
  error.value = ''
  try {
    take(await ws.api<IeltsMock>(`/ielts/mocks/${props.mockId}/again`, { method: 'POST', body: {} }), false)
    ws.loadAccount().catch(() => {})
  } catch (e) {
    error.value = ieltsError(e, t('genericError'))
  } finally {
    busy.value = ''
  }
}

// ------------------------------------------------------------------ marking

let followed = 0
function follow() {
  if (following || stopped) return
  followed ||= Date.now()
  const wait = Date.now() - followed < 60_000 ? 3000 : 6000
  following = setTimeout(async () => {
    following = null
    await load(false)
    if (mock.value?.status === 'done') telegram.haptic('success')
  }, wait)
}

function goTo(number: number, index: number) {
  part.value = index
  nextTick(() =>
    document.getElementById(`ielts-q-${number}`)?.scrollIntoView({ block: 'center', behavior: 'smooth' }),
  )
}
const words = (key: string) => ieltsWords(writing[key] || '')
const pictureUrl = (slug: string) => `/api/v1/ielts/library/${encodeURIComponent(slug)}/picture`

telegram.bindClosingConfirmation(open)
telegram.usePrimaryAction('ielts-mock', () => {
  if (!tg.value || !section.value) return null
  if (state.value === 'ready')
    return {
      text: t(section.value === 'reading' ? 'ieltsMockStartReading' : 'ieltsMockStartWriting'),
      busy: busy.value === 'start',
      onPress: start,
    }
  if (open.value)
    return {
      text: t(section.value === 'reading' ? 'ieltsMockHandInReading' : 'ieltsMockHandInWriting'),
      busy: busy.value === 'submit',
      onPress: () => submit(),
    }
  return null
})
</script>

<template>
  <div class="ielts-page ielts-mock" :class="{ 'ielts-mock-running': open }" data-testid="ielts-mock">
    <div v-if="missing" class="empty-state panel ielts-closed">
      <p>{{ t('ieltsNotFound') }}</p>
      <NuxtLink :to="path('/app/ielts/mock')" class="button secondary small">{{ t('ieltsMock') }}</NuxtLink>
    </div>
    <div v-else-if="!mock && !error" class="loading-state">
      <AppIcon name="loader" class="spin" :size="28" />
    </div>
    <template v-else>
      <div v-if="!open" class="page-heading">
        <div>
          <NuxtLink v-if="!tg" :to="path('/app/ielts/mock')" class="back-link"
            ><AppIcon name="back" :size="16" />{{ t('ieltsMock') }}</NuxtLink
          >
          <h1>
            {{ t('ieltsMock') }}<template v-if="moduleName"> · {{ moduleName }}</template>
          </h1>
        </div>
      </div>
      <ErrorBanner v-if="error" :message="error" />

      <template v-if="mock">
        <!-- A section to open: what it holds, and Start, which starts its clock. -->
        <section v-if="state === 'ready'" class="panel ielts-mock-intro" data-testid="ielts-mock-intro">
          <p class="ielts-mock-step">
            {{ t(section === 'reading' ? 'ieltsMockStepReading' : 'ieltsMockStepWriting') }}
          </p>
          <h2>
            {{ section === 'reading' ? 'Reading' : 'Writing' }} ·
            {{ t('ieltsMinutes', { minutes: mock.sections[section!].minutes }) }}
          </h2>
          <p>
            {{
              section === 'reading'
                ? t('ieltsMockReadingIntro', { count: mock.questions })
                : t('ieltsMockWritingIntro')
            }}
          </p>
          <p class="field-hint">{{ t('ieltsMockClockIntro') }}</p>
          <p
            v-if="mock.sections.reading.state === 'done' && section === 'writing'"
            class="success-banner"
            role="status"
          >
            <AppIcon name="check" :size="17" />{{ t('ieltsMockReadingHandedIn') }}
          </p>
          <button
            v-if="!tg"
            class="button primary"
            type="button"
            :disabled="!!busy"
            data-testid="ielts-mock-section-start"
            @click="start"
          >
            <AppIcon
              :name="busy === 'start' ? 'loader' : 'clock'"
              :class="{ spin: busy === 'start' }"
              :size="16"
            />{{ t(section === 'reading' ? 'ieltsMockStartReading' : 'ieltsMockStartWriting') }}
          </button>
        </section>

        <!-- A section under its clock. -->
        <template v-else-if="open">
          <div class="ielts-mock-bar" data-testid="ielts-mock-bar">
            <strong class="ielts-mock-clock num" :class="{ 'ielts-mock-late': left < 300 }" role="timer"
              ><AppIcon name="clock" :size="17" /><span data-testid="ielts-mock-clock">{{
                ieltsClock(left)
              }}</span></strong
            >
            <span v-if="section === 'reading'" class="ielts-mock-count num">{{
              t('ieltsMockAnswered', { count: answered, total: numbers.length })
            }}</span>
            <span class="ielts-mock-saved" role="status" data-testid="ielts-mock-saved">{{
              saveState ? t(`ieltsMockSave_${saveState}`) : ''
            }}</span>
            <button
              v-if="!tg"
              class="button primary small"
              type="button"
              :disabled="!!busy"
              data-testid="ielts-mock-submit"
              @click="submit()"
            >
              {{ t(section === 'reading' ? 'ieltsMockHandInReading' : 'ieltsMockHandInWriting') }}
            </button>
          </div>

          <!-- Reading: three passages, each with its questions, and every question's number to jump to. -->
          <template v-if="section === 'reading'">
            <nav class="ielts-mock-tabs" :aria-label="t('ieltsMockParts')">
              <button
                v-for="(row, index) in passages"
                :key="row.part"
                type="button"
                class="ielts-mock-tab"
                :aria-current="index === part ? 'page' : undefined"
                :data-testid="`ielts-mock-part-${row.part}`"
                @click="part = index"
              >
                {{ t('ieltsMockPart', { part: row.part }) }}
              </button>
            </nav>
            <div v-if="passage" class="ielts-mock-reading">
              <article class="panel ielts-mock-passage" lang="en">
                <h2>{{ passage.title }}</h2>
                <p v-for="(paragraph, index) in passage.paragraphs" :key="index">
                  <b v-if="paragraph.label" class="ielts-mock-label">{{ paragraph.label }}</b
                  >{{ paragraph.text }}
                </p>
              </article>
              <div class="ielts-mock-questions">
                <section
                  v-for="group in passage.groups"
                  :key="group.first"
                  class="panel ielts-mock-group"
                  :aria-label="t('ieltsMockQuestions', { first: group.first, last: group.last })"
                >
                  <h3>{{ t('ieltsMockQuestions', { first: group.first, last: group.last }) }}</h3>
                  <p class="ielts-mock-instructions" lang="en">{{ ieltsInstructions(group.instructions) }}</p>
                  <ul v-if="group.options.length" class="ielts-mock-box" lang="en">
                    <li v-for="option in group.options" :key="option.label">
                      <b>{{ option.label }}</b> {{ option.text }}
                    </li>
                  </ul>
                  <ol class="ielts-mock-list">
                    <li
                      v-for="question in group.questions"
                      :id="`ielts-q-${question.number}`"
                      :key="question.number"
                      class="ielts-mock-question"
                      :data-testid="`ielts-q-${question.number}`"
                    >
                      <span class="ielts-mock-number num">{{ question.number }}</span>
                      <div class="ielts-mock-ask">
                        <p lang="en">{{ question.text }}</p>
                        <template
                          v-for="answer in [ieltsAnswerKind(group, question, passage.paragraphs)]"
                          :key="answer.kind"
                        >
                          <div
                            v-if="answer.kind === 'choice'"
                            class="ielts-mock-choices"
                            role="radiogroup"
                            :aria-label="String(question.number)"
                          >
                            <label v-for="choice in answer.choices" :key="choice.value" class="ielts-chip"
                              ><input
                                v-model="reading[question.number]"
                                type="radio"
                                :name="`ielts-q-${question.number}`"
                                :value="choice.value"
                              /><span lang="en">{{ choice.label }}</span></label
                            >
                          </div>
                          <select
                            v-else-if="answer.kind === 'select'"
                            v-model="reading[question.number]"
                            class="ielts-mock-select"
                            :aria-label="String(question.number)"
                          >
                            <option value="">–</option>
                            <option
                              v-for="choice in answer.choices"
                              :key="choice.value"
                              :value="choice.value"
                            >
                              {{ choice.label }}
                            </option>
                          </select>
                          <input
                            v-else
                            v-model="reading[question.number]"
                            class="ielts-mock-input"
                            type="text"
                            maxlength="200"
                            autocomplete="off"
                            autocapitalize="off"
                            spellcheck="false"
                            lang="en"
                            :aria-label="String(question.number)"
                          />
                        </template>
                      </div>
                    </li>
                  </ol>
                </section>
              </div>
            </div>
            <nav class="ielts-mock-navigator" :aria-label="t('ieltsMockNavigator')">
              <button
                v-for="row in numbers"
                :key="row.number"
                type="button"
                class="num"
                :class="{ 'ielts-mock-done': (reading[row.number] || '').trim() }"
                @click="goTo(row.number, row.part)"
              >
                {{ row.number }}
              </button>
            </nav>
          </template>

          <!-- Writing: Task 1 and Task 2 under one clock. -->
          <template v-else>
            <nav class="ielts-mock-tabs" :aria-label="t('ieltsMockTasks')">
              <button
                v-for="row in tasks"
                :key="row.key"
                type="button"
                class="ielts-mock-tab"
                :aria-current="row.key === task?.key ? 'page' : undefined"
                :data-testid="`ielts-mock-tab-${row.key}`"
                @click="taskKey = row.key"
              >
                {{ row.key === 'task1' ? 'Task 1' : 'Task 2' }}
                <small class="num">{{
                  t('ieltsWords', { words: ieltsWords(writing[row.key] || '') })
                }}</small>
              </button>
            </nav>
            <section
              v-if="task"
              :key="task.key"
              class="panel ielts-mock-task"
              :data-testid="`ielts-mock-task-${task.key}`"
            >
              <h2>{{ task.label }}</h2>
              <p class="field-hint">
                {{ t('ieltsTaskRules', { minutes: task.minutes, words: task.min_words }) }}
              </p>
              <img
                v-if="task.has_picture"
                class="ielts-chart"
                :src="pictureUrl(task.item_slug)"
                :alt="t('ieltsChartAlt')"
              />
              <p class="ielts-question-text" lang="en">{{ task.question }}</p>
              <label class="form-field ielts-essay"
                ><span>{{ t('ieltsEssay') }}</span
                ><textarea
                  v-model="writing[task.key]"
                  rows="14"
                  lang="en"
                  spellcheck="false"
                  autocapitalize="sentences"
                  :data-testid="`ielts-mock-essay-${task.key}`"
                ></textarea>
              </label>
              <p
                class="ielts-count"
                :class="{ short: words(task.key) > 0 && words(task.key) < task.min_words }"
              >
                <span class="num">{{ t('ieltsWords', { words: words(task.key) }) }}</span>
                <span>· {{ t('ieltsMinWords', { minimum: task.min_words }) }}</span>
              </p>
            </section>
          </template>
        </template>

        <!-- Marking. -->
        <section
          v-else-if="mock.status === 'scoring'"
          class="panel ielts-waiting"
          data-testid="ielts-mock-scoring"
        >
          <AppIcon name="loader" class="spin" :size="26" />
          <p>{{ t('ieltsMockMarking') }}</p>
        </section>
        <section
          v-else-if="mock.status === 'failed'"
          class="panel ielts-waiting"
          data-testid="ielts-mock-failed"
        >
          <AppIcon name="alert" :size="26" />
          <p>{{ t('ieltsMockFailed') }}</p>
          <p class="field-hint">{{ t('ieltsMockAgainCost') }}</p>
          <button
            class="button primary"
            type="button"
            :disabled="!!busy"
            data-testid="ielts-mock-again"
            @click="again"
          >
            <AppIcon
              :name="busy === 'again' ? 'loader' : 'redo'"
              :class="{ spin: busy === 'again' }"
              :size="16"
            />{{ t('ieltsMockAgain') }}
          </button>
        </section>
        <IeltsMockResult v-else-if="mock.status === 'done'" :mock="mock" />
      </template>
    </template>
  </div>
</template>
