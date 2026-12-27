<script setup lang="ts">
/**
 * /app/ielts/mock/<id>: one mock exam (document-platform apps/ielts/mocks.py). Reading,
 * then Writing, each opened by the student and then under its own clock, counted down
 * from the server's time (GET gives `now`), never the device's. Answers are saved as
 * they change (PUT …/answers, a second after the last change, and when the page hides).
 * Only what changed on this page is sent: the mock may be open on a phone too, and what
 * was written there must not be written over by this page's older copy. What is not saved
 * yet is kept in this tab (sessionStorage) until it is, so a dropped connection or a
 * reload loses nothing typed. When the clock runs out the section is handed in with what
 * is there; the server takes answers for two minutes more. Then the mock is marked as a
 * job, and its result is drawn here.
 */
import {
  ieltsAnswerKind,
  ieltsClock,
  ieltsError,
  ieltsGone,
  ieltsInstructions,
  ieltsLeft,
  ieltsWords,
  type IeltsMock,
} from '../../composables/useIelts'

type Section = 'reading' | 'writing'
type Answers = Record<string, string>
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
const reading = reactive<Answers>({})
const writing = reactive<Answers>({ task1: '', task2: '' })
const given: Record<Section, Answers> = { reading, writing }
// The answers the server is known to hold: what differs from them is what this page still has to send.
const held: Record<Section, Answers> = { reading: {}, writing: {} }
// The server's MAX_ESSAY_CHARS: past it an essay would be cut.
const ESSAY_CHARS = 9000
const part = ref(0)
const taskKey = ref<'task1' | 'task2'>('task1')
const saveState = ref<'' | 'saving' | 'saved' | 'failed'>('')

const KEPT = (section: Section) => `docmaster-ielts-unsent-${props.mockId}-${section}`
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

/** What this page changed and the server does not have yet. */
function unsent(name: Section): Answers {
  return Object.fromEntries(
    Object.entries(given[name]).filter(([key, value]) => (value || '') !== (held[name][key] || '')),
  )
}
function keep(name: Section) {
  const changes = unsent(name)
  if (Object.keys(changes).length) sessionStorage.setItem(KEPT(name), JSON.stringify(changes))
  else sessionStorage.removeItem(KEPT(name))
}
function kept(name: Section): Answers {
  try {
    return JSON.parse(sessionStorage.getItem(KEPT(name)) || '{}') as Answers
  } catch {
    return {}
  }
}
/** The server's answers, with this page's own unsent changes over them while their section still takes any. */
function fill(value: IeltsMock) {
  for (const name of ['reading', 'writing'] as const) {
    const part = value[name]
    if (!part) continue
    const mine = value.sections[name].state === 'open' ? { ...kept(name), ...unsent(name) } : {}
    held[name] = { ...((part.answers || {}) as Answers) }
    // Every question has an answer to show, '' until it is given one: a list then shows its "–".
    const every = value.reading?.passages.flatMap((row) =>
      row.groups.flatMap((group) => group.questions.map((question) => String(question.number))),
    )
    const keys = name === 'reading' ? every || [] : ['task1', 'task2']
    for (const key of new Set([...keys, ...Object.keys(given[name]), ...Object.keys(held[name])]))
      given[name][key] = mine[key] ?? held[name][key] ?? ''
    keep(name)
  }
}
function take(value: IeltsMock) {
  skew.value = Date.parse(value.now) - Date.now()
  now.value = Date.now()
  if (mock.value?.status !== value.status) saveState.value = ''
  mock.value = value
  error.value = ''
  fill(value)
  if (value.status === 'scoring') follow()
}
/** The mock read again; false when it could not be (`quiet` leaves saying so to the caller). */
async function load(quiet = false): Promise<boolean> {
  try {
    take(await ws.api<IeltsMock>(`/ielts/mocks/${encodeURIComponent(props.mockId)}`))
    return true
  } catch (e) {
    if (ieltsGone(e)) missing.value = true
    else if (!quiet) error.value = ieltsError(e, t('ieltsLoadError'))
    return false
  }
}
const loading = ref(false)
async function reload() {
  if (loading.value) return
  loading.value = true
  error.value = ''
  await load()
  loading.value = false
}
/** The section ended elsewhere (another device, the clock): what the server has now is shown. */
const closed = (e: any) => e?.data?.error?.code === 'ielts_mock_closed'

let ticking: ReturnType<typeof setInterval> | null = null
let following: ReturnType<typeof setTimeout> | null = null
let stopped = false
onMounted(async () => {
  await load()
  ticking = setInterval(tick, 1000)
  document.addEventListener('visibilitychange', hidden)
  window.addEventListener('online', online)
})
onBeforeUnmount(() => {
  if (open.value) save(true)
  stopped = true
  if (ticking) clearInterval(ticking)
  if (following) clearTimeout(following)
  if (saving) clearTimeout(saving)
  document.removeEventListener('visibilitychange', hidden)
  window.removeEventListener('online', online)
})

// ------------------------------------------------------------------ the clock

let handInAt = 0
function tick() {
  now.value = Date.now()
  // Out of time: handed in with what is there. The server takes answers two minutes past the deadline,
  // so a hand-in that did not get through is tried again every few seconds.
  if (open.value && left.value <= 0 && !busy.value && now.value >= handInAt) {
    handInAt = now.value + 5000
    submit(true)
  }
}

// ------------------------------------------------------------------ saving

const SAVE_AFTER = 1000
const SAVE_WITHIN = 10_000
const SAVE_AGAIN = 5000
let saving: ReturnType<typeof setTimeout> | null = null
let sending = false
let waitingSince = 0
function saveIn(ms: number) {
  if (saving) clearTimeout(saving)
  saving = stopped ? null : setTimeout(() => save(), ms)
}
function changed() {
  if (!open.value || !section.value) return
  keep(section.value)
  if (!Object.keys(unsent(section.value)).length) return
  // A second after the last change, but never more than ten after the first: typing without a pause is saved too.
  waitingSince ||= Date.now()
  saveIn(Math.min(SAVE_AFTER, Math.max(0, waitingSince + SAVE_WITHIN - Date.now())))
}
watch(reading, changed)
watch(writing, changed)
function hidden() {
  if (document.visibilityState === 'hidden') save(true)
}
function online() {
  if (saveState.value === 'failed') save()
}
/** One save at a time, so an older one never lands after a newer. `leaving` is sent even as the page closes. */
async function save(leaving = false) {
  if (!section.value || !open.value || (sending && !leaving)) return
  if (saving) clearTimeout(saving)
  saving = null
  const name = section.value
  const answers = unsent(name)
  if (!Object.keys(answers).length) return
  sending = true
  waitingSince = 0
  saveState.value = 'saving'
  try {
    await ws.api(`/ielts/mocks/${props.mockId}/${name}/answers`, {
      method: 'PUT',
      body: { answers },
      // A browser sends at most 64 KB this way; two whole essays in English are far below it.
      ...(leaving ? { keepalive: true } : {}),
    })
    Object.assign(held[name], answers)
    keep(name)
    if (section.value === name) saveState.value = 'saved'
    // What was typed meanwhile.
    if (section.value === name && Object.keys(unsent(name)).length) saveIn(SAVE_AFTER)
  } catch (e) {
    // Handed in meanwhile, with these answers in it.
    if (section.value !== name || !open.value) return
    saveState.value = 'failed'
    if (ieltsGone(e)) missing.value = true
    else if (closed(e)) await load()
    else saveIn(SAVE_AGAIN)
  } finally {
    sending = false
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
    // Ended elsewhere, or its day is over: what became of it is shown instead of a Start that cannot work.
    if (ieltsGone(e)) missing.value = true
    else if (!closed(e) || !(await load(true))) error.value = ieltsError(e, t('genericError'))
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
    // The clock may have handed it in while the question was open.
    if (!(await telegram.confirm(question)) || busy.value || section.value !== name || !open.value) return
  }
  busy.value = 'submit'
  error.value = ''
  if (saving) clearTimeout(saving)
  try {
    const value = await ws.api<IeltsMock>(`/ielts/mocks/${props.mockId}/${name}/submit`, {
      method: 'POST',
      body: { answers: unsent(name) },
    })
    take(value)
    sessionStorage.removeItem(KEPT(name))
    telegram.haptic('success')
    window.scrollTo({ top: 0 })
    if (value.status !== 'reading' && value.status !== 'writing') ws.loadAccount().catch(() => {})
  } catch (e: any) {
    if (ieltsGone(e)) missing.value = true
    else if (!closed(e) || !(await load(true))) {
      // The clock's own hand-in is tried again by itself: said, without a buzz each time.
      if (!auto || !error.value) telegram.haptic('error')
      error.value = ieltsError(e, t('genericError'))
    }
  } finally {
    busy.value = ''
  }
}
async function again() {
  if (busy.value) return
  busy.value = 'again'
  error.value = ''
  try {
    take(await ws.api<IeltsMock>(`/ielts/mocks/${props.mockId}/again`, { method: 'POST', body: {} }))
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
    // A poll that did not get through is only a poll: the next one asks again (take() follows a good one).
    if (!(await load(true)) && !missing.value) return follow()
    if (mock.value?.status === 'done') {
      telegram.haptic('success')
      ws.loadAccount().catch(() => {})
    }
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
      <p>{{ t('ieltsMockGone') }}</p>
      <NuxtLink :to="path('/app/ielts/mock')" class="button secondary small">{{ t('ieltsMock') }}</NuxtLink>
    </div>
    <div v-else-if="!mock && (!error || loading)" class="loading-state">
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
      <button
        v-if="!mock"
        class="button secondary small"
        type="button"
        :disabled="loading"
        data-testid="ielts-mock-reload"
        @click="reload"
      >
        <AppIcon name="rotate" :size="16" />{{ t('retry') }}
      </button>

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
                :alt="task.picture_text || t('ieltsChartAlt')"
              />
              <p class="ielts-question-text" lang="en">{{ task.question }}</p>
              <label class="form-field ielts-essay"
                ><span>{{ t('ieltsEssay') }}</span
                ><textarea
                  v-model="writing[task.key]"
                  rows="14"
                  :maxlength="ESSAY_CHARS"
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
