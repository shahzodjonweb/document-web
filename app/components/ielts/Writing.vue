<script setup lang="ts">
/**
 * /app/ielts/writing: an essay check, as in the bot. The task, then the question (one
 * from the bank, or the student's own, typed or read from a photo), then the answer:
 * typed or pasted with a live word count and an optional exam timer, or read from photos
 * of handwritten pages, a scan, Word, PDF or .txt into the box to be checked first.
 * Submitted as every task is: POST /ielts/writing/quote, then POST /jobs with an
 * Idempotency-Key; the result page follows the check.
 *
 * Addresses: ?task=task2 starts at the question, ?item=<slug> at the answer on that bank
 * question, ?again=<attempt id> rewrites a checked essay for the same question (the
 * report then compares; one that did not finish is simply sent again). The work in
 * progress is kept in this tab (sessionStorage), so a reload or a look at the library
 * loses no essay, nor pages still being read; it goes once the check is sent, and another
 * question's address asks before it takes an unfinished essay's place.
 */
import {
  IELTS_DRAFT as DRAFT,
  IELTS_SENT as SENT,
  ieltsClock,
  ieltsError,
  ieltsGone,
  ieltsWords,
  type IeltsAttempt,
  type IeltsItem,
  type IeltsRead,
  type IeltsTask,
} from '../../composables/useIelts'

type Step = 'task' | 'question' | 'essay'
interface Draft {
  step: Step
  task: IeltsTask | ''
  item: IeltsItem | null
  own: boolean
  questionText: string
  essay: string
  previous: string
  /** The pages being read, if any: found again after a reload rather than sent again. */
  read: IeltsRead | null
}
interface WritingQuote {
  id: string
  attempt_id: string
  words: number
  min_words: number
  warnings: string[]
}

const route = useRoute()
const { t, path } = useLocale()
const ws = useWorkspace()
const ielts = useIelts()
const telegram = useTelegramApp()
const tg = telegram.isMiniApp

const step = ref<Step>('task')
const task = ref<IeltsTask | ''>('')
const item = ref<IeltsItem | null>(null)
const own = ref(false)
const questionText = ref('')
const essay = ref('')
const previous = ref('')
const shown = ref<string[]>([])
const error = ref('')
const busy = ref<'' | 'question' | 'upload' | 'read' | 'check'>('')
const readNote = ref<'' | 'ieltsReadDone' | 'ieltsReadAdded'>('')
const noQuestions = ref(false)
const restoring = ref(true)

const spec = computed(() => (task.value ? ielts.task(task.value) : undefined))
const words = computed(() => ieltsWords(essay.value))
const minimum = computed(() => spec.value?.min_words || 0)
const question = computed(() => (own.value ? questionText.value.trim() : item.value?.question || ''))
const QUESTION_CHARS = 2000
const questionLong = computed(() => own.value && question.value.length > QUESTION_CHARS)
const questionReady = computed(() =>
  own.value ? question.value.length >= 20 && !questionLong.value : !!item.value?.question,
)
const canCheck = computed(() => questionReady.value && words.value > 0 && !busy.value)
const maxFiles = computed(() => ielts.config.value?.limits?.read_files || 4)

// ------------------------------------------------------------------ the draft

function draft(): Draft {
  return {
    step: step.value,
    task: task.value,
    item: item.value,
    own: own.value,
    questionText: questionText.value,
    essay: essay.value,
    previous: previous.value,
    read: reading.value || slow.value,
  }
}
function keptDraft(): Partial<Draft> | null {
  try {
    return JSON.parse(sessionStorage.getItem(DRAFT) || 'null')
  } catch {
    return null
  }
}
function apply(value: Partial<Draft>) {
  step.value = value.step || 'task'
  task.value = value.task || ''
  item.value = value.item || null
  own.value = !!value.own
  questionText.value = value.questionText || ''
  essay.value = value.essay || ''
  previous.value = value.previous || ''
  slow.value = value.read || null
}
const reading = ref<IeltsRead | null>(null)
const slow = ref<IeltsRead | null>(null)
watch(
  [step, task, item, own, questionText, essay, previous, reading, slow],
  () => {
    if (!restoring.value) sessionStorage.setItem(DRAFT, JSON.stringify(draft()))
  },
  { deep: true },
)

async function itemOf(slug: string) {
  return ws.api<IeltsItem>(`/ielts/library/${encodeURIComponent(slug)}`)
}

onMounted(async () => {
  const kept = keptDraft()
  // What the address starts would take the place of an essay not sent yet: only with the student's word.
  const mayReplace = async () => !kept?.essay?.trim() || (await telegram.confirm(t('ieltsReplaceDraft')))
  try {
    const again = String(route.query.again || '')
    const slug = String(route.query.item || '')
    const asked = String(route.query.task || '')
    if (kept && again && kept.previous === again) apply({ ...kept, step: 'essay' })
    else if (kept && slug && !kept.own && kept.item?.slug === slug) apply({ ...kept, step: 'essay' })
    else if ((again || slug || ielts.task(asked)) && kept && !(await mayReplace())) apply(kept)
    else if (again) {
      // A checked essay rewritten for the same question, or one whose check did not finish sent again.
      const earlier = await ws.api<IeltsAttempt>(`/ielts/attempts/${encodeURIComponent(again)}`)
      const bank = earlier.item_slug ? await itemOf(earlier.item_slug).catch(() => null) : null
      apply({
        step: 'essay',
        task: earlier.task,
        item: bank,
        own: !bank,
        questionText: bank ? '' : earlier.question || '',
        essay: earlier.essay || '',
        previous: earlier.status === 'done' ? earlier.id : earlier.previous_id || '',
      })
    } else if (slug) {
      const bank = await itemOf(slug)
      if (bank.task) apply({ step: 'essay', task: bank.task, item: bank })
    } else if (ielts.task(asked)) {
      apply({ step: 'question', task: asked as IeltsTask })
    } else if (kept) apply(kept)
    // Taken in: a reload now restores the work from the draft, not the address's start again.
    if (again || slug || asked) await navigateTo({ path: route.path, query: {} }, { replace: true })
  } catch (e) {
    error.value = ieltsError(e, t('genericError'))
    if (kept) apply(kept)
  } finally {
    restoring.value = false
  }
  // Pages that were still being read when the page was left: followed again.
  if (slow.value) followAgain()
  if (task.value) sessionStorage.setItem(DRAFT, JSON.stringify(draft()))
  if (!task.value && ielts.tasks.value.length === 1) chooseTask(ielts.tasks.value[0]!.id)
})

// ------------------------------------------------------------------ steps

function chooseTask(id: IeltsTask) {
  if (task.value !== id) {
    item.value = null
    own.value = false
    previous.value = ''
    shown.value = []
  }
  task.value = id
  noQuestions.value = false
  step.value = 'question'
  telegram.haptic('selection')
}
async function giveQuestion() {
  if (!task.value || busy.value) return
  busy.value = 'question'
  error.value = ''
  noQuestions.value = false
  try {
    const query = new URLSearchParams({ task: task.value })
    if (shown.value.length) query.set('exclude', shown.value.slice(-20).join(','))
    const next = await ws.api<IeltsItem>(`/ielts/questions/random?${query}`)
    item.value = next
    own.value = false
    previous.value = ''
    if (!shown.value.includes(next.slug)) shown.value.push(next.slug)
  } catch (e: any) {
    if (e?.data?.error?.code === 'not_found') noQuestions.value = true
    else error.value = ieltsError(e, t('genericError'))
  } finally {
    busy.value = ''
  }
}
function ownQuestion() {
  own.value = true
  item.value = null
  previous.value = ''
}
function toEssay() {
  if (!questionReady.value) return
  step.value = 'essay'
  telegram.haptic('selection')
}
function back() {
  error.value = ''
  if (step.value === 'essay') step.value = 'question'
  else if (step.value === 'question') step.value = 'task'
}
telegram.useBackLayer(
  computed(() => step.value !== 'task'),
  back,
)

// ------------------------------------------------------------------ the exam timer

const timerEnds = ref(0)
const now = ref(Date.now())
let ticking: ReturnType<typeof setInterval> | null = null
const left = computed(() => Math.max(0, Math.round((timerEnds.value - now.value) / 1000)))
function startTimer() {
  timerEnds.value = Date.now() + (spec.value?.minutes || 40) * 60_000
  now.value = Date.now()
  ticking ??= setInterval(() => (now.value = Date.now()), 1000)
}
function stopTimer() {
  timerEnds.value = 0
  if (ticking) clearInterval(ticking)
  ticking = null
}
onBeforeUnmount(stopTimer)

// ------------------------------------------------------------------ reading photos and files

const READ_WAIT = 180_000
let readText = ''
let gone = false
onBeforeUnmount(() => (gone = true))

/** A phone photo shrunk to what reading needs (2400 px, JPEG): the original when it cannot be. */
async function shrink(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 1_500_000) return file
  try {
    const bitmap = await createImageBitmap(file)
    const scale = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(bitmap.width * scale)
    canvas.height = Math.round(bitmap.height * scale)
    canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    bitmap.close()
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85))
    return blob && blob.size < file.size
      ? new File([blob], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' })
      : file
  } catch {
    return file
  }
}
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

async function readFiles(event: Event, purpose: 'essay' | 'question') {
  const input = event.target as HTMLInputElement
  const files = [...(input.files || [])]
  input.value = ''
  if (!files.length || busy.value) return
  error.value = ''
  readNote.value = ''
  if (files.length > maxFiles.value) {
    error.value = t('ieltsTooManyFiles', { count: maxFiles.value })
    return
  }
  busy.value = 'upload'
  try {
    const ids: string[] = []
    for (const file of files) {
      const body = new FormData()
      const small = await shrink(file)
      body.append('file', small, small.name)
      body.append('purpose', 'ielts_essay')
      const asset = await ws.api<{ id: string }>('/files/uploads', { method: 'POST', body })
      ids.push(asset.id)
    }
    const read = await ws.api<IeltsRead>('/ielts/essay-reads', {
      method: 'POST',
      body: { input_ids: ids, purpose },
    })
    await follow(read)
  } catch (e) {
    error.value = ieltsError(e, t('genericError'))
    telegram.haptic('error')
  } finally {
    busy.value = ''
  }
}
/**
 * The read followed until it is done, over a moment without a connection too. One that
 * takes past READ_WAIT is kept (`slow`): "Check again" looks at the same read rather than
 * sending the pages again, which would use another of the day's reads.
 */
async function follow(first: IeltsRead) {
  busy.value = 'read'
  slow.value = null
  let read = first
  reading.value = read
  try {
    const started = Date.now()
    while (read.status === 'queued' || read.status === 'reading') {
      if (Date.now() - started > READ_WAIT) {
        slow.value = read
        return
      }
      await sleep(Date.now() - started < 20_000 ? 1500 : 3000)
      if (gone) return
      try {
        read = await ws.api<IeltsRead>(`/ielts/essay-reads/${read.id}`)
      } catch (e) {
        if (ieltsGone(e)) throw e
        continue
      }
      reading.value = read
    }
    if (read.status === 'failed' || !read.text) {
      error.value = t('ieltsReadFailed')
      telegram.haptic('error')
      return
    }
    if (read.purpose === 'question') questionText.value = read.text
    else {
      // Under what is there already, typed or from other pages; the same pages read again take the first read's place.
      const before = essay.value.trimEnd()
      const added = !!before && before !== readText.trimEnd()
      essay.value = added ? `${before}\n\n${read.text}` : read.text
      readText = added ? '' : read.text
      readNote.value = added ? 'ieltsReadAdded' : 'ieltsReadDone'
    }
    telegram.haptic('success')
  } finally {
    reading.value = null
  }
}
async function followAgain() {
  if (!slow.value || busy.value) return
  error.value = ''
  try {
    await follow(slow.value)
  } catch (e) {
    error.value = ieltsError(e, t('genericError'))
  } finally {
    busy.value = ''
  }
}

// ------------------------------------------------------------------ checking

const held = ref<WritingQuote | null>(null)
const keys: Record<string, string> = {}
// A changed essay is a new check: the warning about the old one no longer holds.
watch([essay, question], () => (held.value = null))

// The last quote and what it was for. Sent again with its own key while nothing changed: when only the
// answer to POST /jobs was lost, the server gives the job it already made, not a second one.
let last: { sent: string; value: WritingQuote } | null = null
async function quote(fresh = false): Promise<WritingQuote> {
  const body = {
    task: task.value,
    essay_text: essay.value,
    ...(own.value ? { question_text: question.value } : { item_slug: item.value?.slug }),
    ...(previous.value ? { previous_attempt_id: previous.value } : {}),
  }
  const sent = JSON.stringify(body)
  if (!fresh && last?.sent === sent) return last.value
  const value = await ws.api<WritingQuote>('/ielts/writing/quote', { method: 'POST', body })
  last = { sent, value }
  return value
}
async function submit(value: WritingQuote, requoted = false): Promise<void> {
  // Inside Telegram the report comes to the chat too, as the bot's does: the bot must be allowed to write.
  const toChat = tg.value && (await telegram.ensureWriteAccess())
  keys[value.id] ??= crypto.randomUUID()
  try {
    const job = await ws.api<{ id: string }>('/jobs', {
      method: 'POST',
      headers: { 'Idempotency-Key': keys[value.id] },
      body: { quote_id: value.id, ...(toChat ? { deliver_to_chat: true } : {}) },
    })
    // Kept for "Check it again" should this check not finish; the draft itself goes.
    sessionStorage.setItem(
      SENT,
      JSON.stringify({ attempt: value.attempt_id, draft: { ...draft(), step: 'essay' } }),
    )
    sessionStorage.removeItem(DRAFT)
    restoring.value = true
    ws.loadAccount().catch(() => {})
    await navigateTo(path(`/app/ielts/writing/${value.attempt_id}?job=${job.id}`))
  } catch (e: any) {
    // A quote left too long on the screen is quoted again, once.
    if (e?.data?.error?.code === 'quote_expired' && !requoted) return submit(await quote(true), true)
    throw e
  }
}
async function check(anyway = false) {
  if (!canCheck.value && !(anyway && held.value)) return
  error.value = ''
  busy.value = 'check'
  try {
    if (anyway && held.value) return await submit(held.value)
    const value = await quote()
    if (value.warnings?.includes('under_length')) {
      held.value = value
      telegram.haptic('warning')
      return
    }
    await submit(value)
  } catch (e) {
    error.value = ieltsError(e, t('genericError'))
    telegram.haptic('error')
  } finally {
    busy.value = ''
  }
}
const criterion = computed(() => (task.value === 'task2' ? 'TR' : 'TA'))

// Telegram's own button at the bottom sends the essay; elsewhere the page's button does.
telegram.usePrimaryAction('ielts-writing', () =>
  tg.value && step.value === 'essay'
    ? {
        text: t(held.value ? 'ieltsCheckAnyway' : 'ieltsCheck'),
        enabled: held.value ? !busy.value : canCheck.value,
        busy: busy.value === 'check',
        onPress: () => check(!!held.value),
      }
    : null,
)
</script>

<template>
  <div class="ielts-page ielts-writing" data-testid="ielts-writing">
    <div class="page-heading">
      <div>
        <NuxtLink v-if="!tg" :to="path('/app/ielts')" class="back-link"
          ><AppIcon name="back" :size="16" />{{ t('ieltsMenu') }}</NuxtLink
        >
        <h1>{{ t('ieltsWrite') }}</h1>
        <p v-if="previous">{{ t('ieltsAgainLead') }}</p>
      </div>
    </div>
    <ErrorBanner v-if="error" :message="error" />

    <!-- 1. The task. -->
    <section v-if="step === 'task'" class="tg-section" :aria-label="t('ieltsChooseTask')">
      <h2 class="tg-section-head">{{ t('ieltsChooseTask') }}</h2>
      <nav class="tg-list">
        <button
          v-for="choice in ielts.tasks.value"
          :key="choice.id"
          type="button"
          class="tg-cell"
          :data-testid="`ielts-task-${choice.id}`"
          @click="chooseTask(choice.id)"
        >
          <span class="tg-cell-icon" data-tone="ielts-write"><AppIcon name="edit" :size="19" /></span
          ><span class="tg-cell-text"
            ><strong>{{ t(`ieltsTask_${choice.id}`) }}</strong
            ><small>{{
              t('ieltsTaskRules', { minutes: choice.minutes, words: choice.min_words })
            }}</small></span
          ><AppIcon class="tg-cell-chevron" name="chevron" :size="16" />
        </button>
      </nav>
    </section>

    <!-- 2. The question. -->
    <section v-else-if="step === 'question'" class="ielts-step" data-testid="ielts-question-step">
      <p class="ielts-step-head">
        <strong>{{ t(`ieltsTask_${task}`) }}</strong>
        <span v-if="spec">{{ t('ieltsTaskRules', { minutes: spec.minutes, words: spec.min_words }) }}</span>
      </p>
      <div v-if="item && !own" class="panel ielts-question" data-testid="ielts-bank-question">
        <h2>{{ t('ieltsQuestion') }}</h2>
        <img
          v-if="item.has_picture"
          class="ielts-chart"
          :src="`/api/v1/ielts/library/${item.slug}/picture`"
          :alt="item.picture_text || t('ieltsChartAlt')"
        />
        <p class="ielts-question-text">{{ item.question }}</p>
      </div>
      <div v-if="own" class="panel ielts-own">
        <label class="form-field"
          ><span>{{ t('ieltsOwnQuestionLabel') }}</span
          ><textarea
            v-model="questionText"
            rows="5"
            maxlength="2000"
            data-testid="ielts-own-question"
          ></textarea
          ><small v-if="questionLong" class="ielts-too-long" role="alert">{{
            t('ieltsQuestionLong', { most: QUESTION_CHARS })
          }}</small
          ><small v-else>{{ t('ieltsOwnQuestionHint') }}</small></label
        >
        <label class="button secondary small ielts-file">
          <AppIcon
            :name="busy === 'upload' || busy === 'read' ? 'loader' : 'camera'"
            :size="16"
            :class="{ spin: busy === 'upload' || busy === 'read' }"
          />{{ t('ieltsQuestionPhoto') }}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,application/pdf,.docx,.txt"
            :disabled="!!busy"
            @change="readFiles($event, 'question')"
          />
        </label>
      </div>
      <p v-if="slow?.purpose === 'question' && own" class="field-hint ielts-slow">
        {{ t('ieltsReadSlow') }}
        <button class="text-link" type="button" :disabled="!!busy" @click="followAgain">
          {{ t('ieltsReadAgain') }}
        </button>
      </p>
      <p v-if="noQuestions" class="info-banner" role="status">{{ t('ieltsNoQuestions') }}</p>
      <div class="ielts-actions">
        <button
          v-if="questionReady"
          class="button primary"
          type="button"
          data-testid="ielts-use-question"
          @click="toEssay"
        >
          {{ t('ieltsEssay') }}<AppIcon name="right" :size="16" />
        </button>
        <button
          class="button secondary"
          type="button"
          :disabled="busy === 'question'"
          data-testid="ielts-give-question"
          @click="giveQuestion"
        >
          <AppIcon
            :name="busy === 'question' ? 'loader' : 'sparkle'"
            :class="{ spin: busy === 'question' }"
            :size="16"
          />{{ t(item && !own ? 'ieltsAnotherQuestion' : 'ieltsGiveQuestion') }}
        </button>
        <button v-if="!own" class="button quiet" type="button" data-testid="ielts-own" @click="ownQuestion">
          {{ t('ieltsOwnQuestion') }}
        </button>
      </div>
      <button v-if="!tg" class="text-link ielts-back" type="button" @click="back">
        <AppIcon name="back" :size="14" />{{ t('ieltsChooseTask') }}
      </button>
    </section>

    <!-- 3. The answer. -->
    <section v-else class="ielts-step" data-testid="ielts-essay-step">
      <details class="panel ielts-question" :open="!previous">
        <summary>
          <strong>{{ t(`ieltsTask_${task}`) }}</strong> · {{ t('ieltsQuestion') }}
        </summary>
        <img
          v-if="item?.has_picture && !own"
          class="ielts-chart"
          :src="`/api/v1/ielts/library/${item.slug}/picture`"
          :alt="item.picture_text || t('ieltsChartAlt')"
        />
        <p class="ielts-question-text">{{ question }}</p>
        <button v-if="!previous" class="text-link" type="button" @click="back">
          {{ t('ieltsChangeQuestion') }}
        </button>
      </details>

      <div class="ielts-timer" :class="{ running: timerEnds }">
        <template v-if="timerEnds">
          <span v-if="left > 0" class="num" role="timer" :aria-label="t('ieltsTimeLeft')"
            ><AppIcon name="clock" :size="16" />{{ ieltsClock(left) }}</span
          >
          <span v-else role="status"><AppIcon name="clock" :size="16" />{{ t('ieltsTimeUp') }}</span>
          <button class="text-link" type="button" @click="stopTimer">{{ t('ieltsTimerStop') }}</button>
        </template>
        <button v-else class="text-link" type="button" data-testid="ielts-timer" @click="startTimer">
          <AppIcon name="clock" :size="16" />{{ t('ieltsTimerStart', { minutes: spec?.minutes || 40 }) }}
        </button>
      </div>

      <label class="form-field ielts-essay"
        ><span>{{ t('ieltsEssay') }}</span
        ><textarea
          v-model="essay"
          rows="14"
          :placeholder="t('ieltsEssayPlaceholder')"
          spellcheck="false"
          autocapitalize="sentences"
          data-testid="ielts-essay"
        ></textarea>
      </label>
      <p
        class="ielts-count"
        :class="{ short: words > 0 && words < minimum }"
        aria-live="polite"
        data-testid="ielts-words"
      >
        <span class="num">{{ t('ieltsWords', { words }) }}</span>
        <span v-if="minimum">· {{ t('ieltsMinWords', { minimum }) }}</span>
      </p>
      <p v-if="readNote" class="info-banner" role="status">{{ t(readNote) }}</p>

      <div class="ielts-upload panel">
        <label class="button secondary small ielts-file">
          <AppIcon
            :name="busy === 'upload' || busy === 'read' ? 'loader' : 'camera'"
            :size="16"
            :class="{ spin: busy === 'upload' || busy === 'read' }"
          />{{ t('ieltsPhotos') }}
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,application/pdf,.docx,.txt"
            :disabled="!!busy"
            data-testid="ielts-files"
            @change="readFiles($event, 'essay')"
          />
        </label>
        <small>{{ t('ieltsPhotosHint', { count: maxFiles }) }}</small>
        <p v-if="busy === 'upload'" role="status">{{ t('ieltsUploading') }}</p>
        <p v-else-if="busy === 'read'" role="status" data-testid="ielts-reading">
          {{
            reading?.status === 'queued' && reading.ahead
              ? t('ieltsReadingAhead', { ahead: reading.ahead })
              : t('ieltsReading')
          }}
        </p>
        <p v-if="slow?.purpose === 'essay'" class="field-hint ielts-slow" data-testid="ielts-read-slow">
          {{ t('ieltsReadSlow') }}
          <button class="text-link" type="button" :disabled="!!busy" @click="followAgain">
            {{ t('ieltsReadAgain') }}
          </button>
        </p>
      </div>

      <div v-if="held" class="warning-banner ielts-short" role="alert" data-testid="ielts-short">
        <AppIcon name="alert" :size="18" /><span>{{
          t('ieltsShort', { minimum: held.min_words, criterion })
        }}</span>
      </div>
      <p class="field-hint">{{ t('ieltsCounts') }}</p>
      <WeeklyLine kind="ai" />
      <div v-if="!tg" class="ielts-actions">
        <button
          class="button primary"
          type="button"
          :disabled="held ? !!busy : !canCheck"
          data-testid="ielts-check"
          @click="check(!!held)"
        >
          <AppIcon v-if="busy === 'check'" name="loader" class="spin" :size="16" />{{
            t(held ? 'ieltsCheckAnyway' : 'ieltsCheck')
          }}
        </button>
      </div>
    </section>
  </div>
</template>
