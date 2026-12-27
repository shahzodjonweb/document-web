<script setup lang="ts">
/**
 * /app/ielts/writing/<attempt id>: one essay check. While it runs the page follows the
 * attempt (and its job, ?job=, which can fail before the attempt is ever scored); once
 * done it shows what the PDF report says, laid out for a phone: the estimated band and
 * each criterion's, what to fix first, the essay with its mistakes marked and numbered,
 * better words and a stronger version. The PDF is the job's file: downloaded in a
 * browser, saved by Telegram itself in the Mini App (POST /artifacts/{id}/link).
 */
import {
  IELTS_DRAFT,
  IELTS_SENT,
  IELTS_SHORT,
  ieltsBand,
  ieltsError,
  ieltsGone,
  ieltsMarks,
  type IeltsAttempt,
} from '../../composables/useIelts'

interface Issue {
  quote: string
  start: number
  end: number
  correction: string
  explanation: string
  n?: number
}
interface Criterion {
  key: string
  name: string
  band: number
  reasons: string[]
  issues: Issue[]
}
interface Feedback {
  criteria: Criterion[]
  fix_first: string[]
  vocabulary: { used: string; better: string; example: string }[]
  rewrite: string[]
  summary: string
  progress: string[]
  flags: Record<string, boolean>
  under_length: number
  language: string
}

const props = defineProps<{ attemptId: string }>()
const route = useRoute()
const { t, path } = useLocale()
const ws = useWorkspace()
const ielts = useIelts()
const telegram = useTelegramApp()
const tg = telegram.isMiniApp

const attempt = ref<IeltsAttempt | null>(null)
const job = ref<any>(null)
const error = ref('')
const missing = ref(false)
const slow = ref(false)
const jobFailed = ref(false)

const jobId = computed(() => String(route.query.job || attempt.value?.job_id || ''))
const status = computed(() =>
  jobFailed.value && attempt.value?.status !== 'done' ? 'failed' : attempt.value?.status,
)
const waiting = computed(() => status.value === 'scoring' || status.value === ('quoted' as string))
const feedback = computed(() => (attempt.value?.feedback as unknown as Feedback | undefined) || null)
const criteria = computed(() => feedback.value?.criteria || [])
const marks = computed(() => (attempt.value?.essay ? ieltsMarks(attempt.value.essay, criteria.value) : []))
const notes = computed(() =>
  criteria.value
    .flatMap((criterion) =>
      criterion.issues.map((issue) => ({ ...issue, short: IELTS_SHORT[criterion.name] || '' })),
    )
    .sort((a, b) => (a.n || 0) - (b.n || 0)),
)
const flags = computed(() =>
  Object.entries(feedback.value?.flags || {})
    .filter(([, on]) => on)
    .map(([name]) => name),
)
const taskCriterion = computed(() => criteria.value[0]?.name || 'task_response')
const pdf = computed(() =>
  (job.value?.artifacts || []).find((artifact: any) => artifact.mime_type === 'application/pdf'),
)
const FAILED_JOB = ['failed', 'canceled', 'expired']
const ENDED_JOB = ['succeeded', 'no_op', ...FAILED_JOB]

let timer: ReturnType<typeof setTimeout> | null = null
let started = 0
let stopped = false
async function follow() {
  if (stopped) return
  try {
    attempt.value = await ws.api<IeltsAttempt>(`/ielts/attempts/${encodeURIComponent(props.attemptId)}`)
    if (jobId.value && attempt.value.status !== 'done') {
      job.value = await ws.api(`/jobs/${encodeURIComponent(jobId.value)}`).catch(() => job.value)
      jobFailed.value = FAILED_JOB.includes(job.value?.status)
    }
    error.value = ''
  } catch (e) {
    if (ieltsGone(e)) missing.value = true
    // Nothing to show yet: said, with a button to try again.
    else if (!attempt.value) error.value = ieltsError(e, t('ieltsLoadError'))
    // A check being followed: this look did not get through, the next one asks again.
    else schedule()
    return
  }
  if (status.value === 'done') {
    telegram.haptic('success')
    ws.loadAccount().catch(() => {})
    return report()
  }
  if (status.value === 'failed') {
    ws.loadAccount().catch(() => {})
    return
  }
  schedule()
}
/** The next look: every 2 s for the first minute or so, then gently; after 5 minutes the page offers a refresh. */
function schedule() {
  const elapsed = Date.now() - started
  if (elapsed > 300_000) {
    slow.value = true
    return
  }
  timer = setTimeout(follow, elapsed < 60_000 ? 2000 : 5000)
}
/** The PDF's job: the check is done a moment before its file is, so the job is asked for until it has ended. */
async function report(tries = 0) {
  if (stopped || !jobId.value) return
  const value = await ws.api(`/jobs/${encodeURIComponent(jobId.value)}`).catch(() => null)
  if (value) job.value = value
  if (!pdf.value && !ENDED_JOB.includes(value?.status) && tries < 20)
    timer = setTimeout(() => report(tries + 1), 1500)
}
onMounted(() => {
  started = Date.now()
  follow()
})
onBeforeUnmount(() => {
  stopped = true
  if (timer) clearTimeout(timer)
})
function refresh() {
  slow.value = false
  error.value = ''
  started = Date.now()
  follow()
}

// The same essay again after a check that did not finish: the draft it was sent from when this tab has it,
// else the essay as the server kept it (another device, or a page opened from the history).
async function retry() {
  try {
    const sent = JSON.parse(sessionStorage.getItem(IELTS_SENT) || 'null')
    if (sent?.attempt === props.attemptId && sent.draft) {
      sessionStorage.setItem(IELTS_DRAFT, JSON.stringify(sent.draft))
      return navigateTo(path('/app/ielts/writing'))
    }
  } catch {}
  await navigateTo(path(`/app/ielts/writing?again=${props.attemptId}`))
}

const saving = ref(false)
const saved = ref(false)
async function savePdf() {
  if (!pdf.value || saving.value) return
  saving.value = true
  error.value = ''
  try {
    const link = await ws.api<{ url: string; name: string }>(`/artifacts/${pdf.value.id}/link`, {
      method: 'POST',
      body: {},
    })
    if (await telegram.downloadFile(new URL(link.url, location.origin).href, link.name)) {
      saved.value = true
      telegram.haptic('success')
    }
  } catch (e) {
    error.value = ieltsError(e, t('genericError'))
  } finally {
    saving.value = false
  }
}
telegram.usePrimaryAction('ielts-result', () =>
  tg.value && status.value === 'done' && pdf.value && telegram.canDownload.value
    ? { text: t(saved.value ? 'ieltsSaved' : 'ieltsSavePdf'), busy: saving.value, onPress: savePdf }
    : null,
)

const deleting = ref(false)
async function remove() {
  if (deleting.value || !(await telegram.confirm(t('ieltsDeleteConfirm')))) return
  deleting.value = true
  try {
    await ws.api(`/ielts/attempts/${encodeURIComponent(props.attemptId)}`, { method: 'DELETE' })
    await navigateTo(path('/app/ielts'), { replace: true })
  } catch (e) {
    error.value = ieltsError(e, t('genericError'))
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <div class="ielts-page ielts-result" data-testid="ielts-result">
    <NuxtLink v-if="!tg" :to="path('/app/ielts')" class="back-link"
      ><AppIcon name="back" :size="16" />{{ t('ieltsMenu') }}</NuxtLink
    >
    <ErrorBanner v-if="error" :message="error" />
    <div v-if="missing" class="empty-state panel ielts-closed">
      <p>{{ t('ieltsNotFound') }}</p>
      <NuxtLink :to="path('/app/ielts')" class="button secondary small">{{ t('ieltsMenu') }}</NuxtLink>
    </div>
    <button
      v-else-if="!attempt && error"
      class="button secondary small"
      type="button"
      data-testid="ielts-result-reload"
      @click="refresh"
    >
      <AppIcon name="rotate" :size="16" />{{ t('retry') }}
    </button>
    <div v-else-if="!attempt" class="loading-state">
      <AppIcon name="loader" class="spin" :size="28" />{{ t('loading') }}
    </div>

    <section v-else-if="waiting" class="panel ielts-waiting" data-testid="ielts-checking">
      <AppIcon name="loader" class="spin" :size="28" />
      <h1>{{ t(`ieltsTask_${attempt.task}`) }}</h1>
      <p role="status">{{ t('ieltsChecking') }}</p>
      <p v-if="job?.origin_channel === 'mini_app'" class="field-hint">{{ t('ieltsCheckingChat') }}</p>
      <button v-if="slow" class="button secondary small" type="button" @click="refresh">
        <AppIcon name="rotate" :size="16" />{{ t('refresh') }}
      </button>
    </section>

    <section v-else-if="status === 'failed'" class="panel ielts-waiting" data-testid="ielts-failed">
      <AppIcon name="alert" :size="28" />
      <h1>{{ t(`ieltsTask_${attempt.task}`) }}</h1>
      <p role="alert">{{ t('ieltsFailed') }}</p>
      <div class="ielts-actions">
        <button class="button primary" type="button" data-testid="ielts-retry" @click="retry">
          <AppIcon name="rotate" :size="16" />{{ t('ieltsRetry') }}
        </button>
        <NuxtLink :to="path('/app/ielts')" class="button quiet">{{ t('ieltsMenu') }}</NuxtLink>
      </div>
    </section>

    <template v-else-if="feedback">
      <section class="panel ielts-band-card" data-testid="ielts-band-card">
        <p class="ielts-band-label">{{ t(`ieltsTask_${attempt.task}`) }} · {{ t('ieltsEstimated') }}</p>
        <p class="ielts-overall-band num" data-testid="ielts-overall">{{ ieltsBand(attempt.overall) }}</p>
        <p v-if="attempt.target_band" class="ielts-band-target">
          {{ t('ieltsYourTarget') }}: <strong class="num">{{ attempt.target_band }}</strong>
        </p>
        <ul class="ielts-criteria">
          <li v-for="criterion in criteria" :key="criterion.key">
            <span class="ielts-criterion-short">{{ IELTS_SHORT[criterion.name] }}</span>
            <span class="ielts-criterion-name">{{ t(`ieltsCriterion_${criterion.name}`) }}</span>
            <strong class="num">{{ criterion.band }}</strong>
          </li>
        </ul>
        <p class="field-hint">{{ t('ieltsEstimateNote') }}</p>
      </section>

      <p v-if="feedback.under_length" class="warning-banner" role="note">
        <AppIcon name="alert" :size="18" /><span>{{
          t(feedback.under_length > 1 ? 'ieltsUnderLengthTwo' : 'ieltsUnderLength', {
            minimum: ielts.task(attempt.task)?.min_words || (attempt.task === 'task2' ? 250 : 150),
            criterion: IELTS_SHORT[taskCriterion] || 'TR',
          })
        }}</span>
      </p>
      <p v-for="flag in flags" :key="flag" class="warning-banner" role="note">
        <AppIcon name="alert" :size="18" /><span>{{ t(`ieltsFlag_${flag}`) }}</span>
      </p>

      <section v-if="feedback.summary" class="panel ielts-block">
        <h2>{{ t('ieltsSummary') }}</h2>
        <p>{{ feedback.summary }}</p>
      </section>
      <section v-if="feedback.progress?.length" class="panel ielts-block">
        <h2>{{ t('ieltsSince') }}</h2>
        <ul>
          <li v-for="line in feedback.progress" :key="line">{{ line }}</li>
        </ul>
      </section>
      <section v-if="feedback.fix_first?.length" class="panel ielts-block" data-testid="ielts-fix-first">
        <h2>{{ t('ieltsFixFirst') }}</h2>
        <ol>
          <li v-for="line in feedback.fix_first" :key="line">{{ line }}</li>
        </ol>
      </section>

      <section class="panel ielts-block ielts-criteria-detail">
        <details v-for="criterion in criteria" :key="criterion.key">
          <summary>
            <span>{{ t(`ieltsCriterion_${criterion.name}`) }}</span
            ><strong class="num">{{ criterion.band }}</strong>
          </summary>
          <ul>
            <li v-for="reason in criterion.reasons" :key="reason">{{ reason }}</li>
          </ul>
        </details>
      </section>

      <section class="panel ielts-block" data-testid="ielts-marked">
        <h2>{{ t('ieltsMarked') }}</h2>
        <p class="ielts-essay-marked" lang="en">
          <template v-for="(mark, index) in marks" :key="index"
            ><mark v-if="mark.n" :data-criterion="mark.criterion"
              ><sup class="num">{{ mark.n }}</sup
              >{{ mark.text }}</mark
            ><template v-else>{{ mark.text }}</template></template
          >
        </p>
        <template v-if="notes.length">
          <h3>{{ t('ieltsNotes') }}</h3>
          <ol class="ielts-notes" data-testid="ielts-notes">
            <li v-for="note in notes" :key="note.n" :value="note.n">
              <span class="ielts-note-fix" lang="en"
                ><s>{{ note.quote }}</s> → <strong>{{ note.correction }}</strong></span
              >
              <span class="ielts-note-tag">{{ note.short }}</span>
              <span class="ielts-note-why">{{ note.explanation }}</span>
            </li>
          </ol>
        </template>
      </section>

      <section v-if="feedback.vocabulary?.length" class="panel ielts-block">
        <h2>{{ t('ieltsVocabulary') }}</h2>
        <ul class="ielts-vocabulary" lang="en">
          <li v-for="entry in feedback.vocabulary" :key="entry.used">
            <span
              ><s>{{ entry.used }}</s> → <strong>{{ entry.better }}</strong></span
            >
            <small>{{ entry.example }}</small>
          </li>
        </ul>
      </section>
      <section v-if="feedback.rewrite?.length" class="panel ielts-block">
        <h2>{{ t('ieltsRewrite') }}</h2>
        <p v-for="paragraph in feedback.rewrite" :key="paragraph" lang="en">{{ paragraph }}</p>
      </section>

      <section v-if="pdf" class="panel ielts-pdf">
        <AppIcon name="file" :size="20" /><span>{{ t('ieltsPdf') }}</span>
        <button
          v-if="tg && telegram.canDownload.value"
          class="button secondary small"
          type="button"
          :disabled="saving"
          @click="savePdf"
        >
          <AppIcon :name="saved ? 'check' : 'download'" :size="16" />{{
            t(saved ? 'ieltsSaved' : 'ieltsSavePdf')
          }}
        </button>
        <a
          v-else
          class="button secondary small"
          :href="pdf.download_url || `/api/v1/artifacts/${pdf.id}/download`"
          data-testid="ielts-pdf"
          ><AppIcon name="download" :size="16" />{{ t('ieltsDownloadPdf') }}</a
        >
      </section>

      <div class="ielts-actions ielts-next">
        <NuxtLink
          :to="path(`/app/ielts/writing?again=${attempt.id}`)"
          class="button primary"
          data-testid="ielts-again"
          ><AppIcon name="edit" :size="16" />{{ t('ieltsCheckNew') }}</NuxtLink
        >
        <NuxtLink :to="path(`/app/ielts/writing?task=${attempt.task}`)" class="button secondary"
          ><AppIcon name="sparkle" :size="16" />{{ t('ieltsNewQuestion') }}</NuxtLink
        >
        <NuxtLink :to="path('/app/ielts')" class="button quiet">{{ t('ieltsMenu') }}</NuxtLink>
      </div>
      <button class="button quiet small ielts-forget" type="button" :disabled="deleting" @click="remove">
        <AppIcon name="trash" :size="16" />{{ t('ieltsDelete') }}
      </button>
    </template>
  </div>
</template>
