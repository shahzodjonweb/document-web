<script setup lang="ts">
import type { Job } from '../../generated/api/types'
const props = defineProps<{ jobId: string }>()
const { t, count, path, date, timeZone } = useLocale()
const ws = useWorkspace()
const telegram = useTelegramApp()
const { name, destination } = useTools()
/** Slides sent from the deck editor are not a tool of their own: a new one is a new deck. */
const nextRoute = computed(() =>
  destination(job.value?.feature_id === 'export.generated_pptx' ? 'ai.pptx' : job.value?.feature_id || ''),
)
const job = ref<Job | null>(null)
const error = ref('')
let timer: ReturnType<typeof setTimeout> | undefined
const terminal = ['succeeded', 'failed', 'canceled', 'expired', 'no_op', 'noop']
const active = computed(() => job.value && !terminal.includes(job.value.status))
const success = computed(() => job.value?.status === 'succeeded')
const noop = computed(() => ['no_op', 'noop'].includes(job.value?.status || ''))
const stages = ['queued', 'preparing', 'processing', 'finalizing', 'succeeded']
const stageIndex = computed(() =>
  job.value
    ? Math.max(
        0,
        stages.indexOf(job.value.stage || (job.value.status === 'running' ? 'processing' : job.value.status)),
      )
    : 0,
)
const outputs = computed(() => job.value?.artifacts || job.value?.outputs || [])
/** A send from the editor names its draft, which Edit under the file reopens. */
const editorSource = computed(() =>
  job.value?.feature_id?.startsWith('editor.')
    ? String((job.value as any)?.parameters?.editor_document_id || '')
    : '',
)
/**
 * A generated document can be changed by asking; a converted file cannot.
 * The draft behind the job is what the change applies to.
 */
const reviseDraftId = computed(() =>
  success.value && isGenerationFeature(job.value?.feature_id || '')
    ? (job.value as any)?.parameters?.generation_draft_id || ''
    : '',
)
/**
 * A CV is changed as a whole: its sections are not pages, and most have no
 * heading to pick them by, so it has no page to choose and its own examples.
 */
const isCv = computed(() => job.value?.feature_id === 'ai.cv')
const change = ref('')
const revising = ref(false)
const revisionSource = ref<any>(null)
const revisionSection = ref('')
watch(reviseDraftId, async (id) => {
  revisionSource.value = null
  revisionSection.value = ''
  if (!id) return
  try {
    const source = await ws.api(`/generation/drafts/${id}`)
    if (reviseDraftId.value === id) revisionSource.value = source
  } catch {
    // Whole-document changes retain the existing path if this optional read fails.
  }
})
/**
 * A finished deck, or slides sent from the deck editor, reopen in the deck editor
 * while its draft is live and drawn. The ai.pptx draft is already read above. A send
 * from the editor that did not make its files goes back there too, once it has ended:
 * that is where it is fixed and sent again.
 */
const studio = useStudio()
const deckSend = computed(() => job.value?.feature_id === 'export.generated_pptx')
const deckDraftId = computed(() =>
  (success.value || (deckSend.value && !active.value)) &&
  ['ai.pptx', 'export.generated_pptx'].includes(job.value?.feature_id || '') &&
  studio.config.value?.limits?.editor?.deck_editor === true
    ? String((job.value as any)?.parameters?.generation_draft_id || '')
    : '',
)
const exportDraft = ref<any>(null)
watch(
  deckDraftId,
  async (id) => {
    exportDraft.value = null
    if (!id || job.value?.feature_id !== 'export.generated_pptx') return
    try {
      const draft = await ws.api(`/generation/drafts/${id}`)
      if (deckDraftId.value === id) exportDraft.value = draft
    } catch {
      // Without the draft the files stay downloadable; only Edit is left out.
    }
  },
  { immediate: true },
)
/**
 * The draft is also changed by "Review draft", which would undo a drawn deck's edits: one
 * writer only. Slides sent from the editor never offer it.
 */
const deckEditable = computed(
  () =>
    !!deckDraftId.value &&
    !!(job.value?.feature_id === 'ai.pptx' ? revisionSource.value?.render : exportDraft.value?.render),
)
/** Edit under the deck's PowerPoint and its PDF both open the slides. */
const deckOf = (artifact: any) =>
  deckEditable.value && /presentationml|application\/pdf/.test(artifact.mime_type || '')
    ? deckDraftId.value
    : ''
const retryAvailable = computed(
  () =>
    job.value?.status === 'failed' &&
    isGenerationFeature(job.value.feature_id) &&
    job.value.feature_id !== 'ai.images',
)
const retryQuote = ref<any>(null)
/**
 * A failed AI edit is retried through the same quote as a new document, but it
 * is checked against the file's own edits, never the week's AI documents. The
 * job says so before a quote exists; the quote says so once it does.
 */
const retryIsEdit = computed(
  () => !!(retryQuote.value?.normalized_parameters?.revision || (job.value as any)?.parameters?.revision),
)
/**
 * A new AI document or deck the AI could not finish. Many of these came from a
 * description too thin to write from, so the retry also says how to make it
 * clearer. Good descriptions often succeed when simply sent again, so the
 * retry itself stays. An outline keeps the plain retry, as it does in the bot:
 * the advice is about describing a new document, and the outline's own draft
 * is already a link away.
 */
const retryIsOutline = computed(
  () =>
    (job.value as any)?.parameters?.stage === 'outline' ||
    retryQuote.value?.normalized_parameters?.stage === 'outline',
)
const retryAdviceDraft = computed(() =>
  retryAvailable.value &&
  !retryIsEdit.value &&
  !retryIsOutline.value &&
  ['ai.pdf_topic', 'ai.pptx', 'ai.cv'].includes(job.value?.feature_id || '') &&
  (job.value?.error as any)?.code === 'provider_failed'
    ? String((job.value as any)?.parameters?.generation_draft_id || '')
    : '',
)
const retryBusy = ref(false)
const retryPending = ref(false)
const retryKey = ref('')
async function reviewRetry() {
  if (retryBusy.value || retryPending.value) return
  retryBusy.value = true
  error.value = ''
  try {
    retryQuote.value = await ws.api(`/generation/jobs/${props.jobId}/retry-quote`, {
      method: 'POST',
      body: {},
    })
    retryKey.value = crypto.randomUUID()
  } catch (e: any) {
    error.value = e.data?.error?.message || t('genericError')
  } finally {
    retryBusy.value = false
  }
}
async function confirmRetry() {
  if (retryBusy.value || !retryQuote.value || retryQuote.value.affordable === false) return
  retryBusy.value = true
  error.value = ''
  const key = retryKey.value || (retryKey.value = crypto.randomUUID())
  const quoteId = retryQuote.value.id
  retryPending.value = true
  sessionStorage.setItem('docmaster-pending-job', JSON.stringify({ quote_id: quoteId, key }))
  try {
    const result: any = await ws.api('/jobs', {
      method: 'POST',
      headers: { 'Idempotency-Key': key },
      body: { quote_id: quoteId },
    })
    sessionStorage.removeItem('docmaster-pending-job')
    retryPending.value = false
    retryQuote.value = null
    await navigateTo(path(`/app/jobs/${result.id}`))
  } catch (e: any) {
    const status = e.statusCode || e.status || e.response?.status
    if (status >= 400 && status < 500) {
      retryPending.value = false
      sessionStorage.removeItem('docmaster-pending-job')
    }
    error.value = e.data?.error?.message || t('genericError')
  } finally {
    retryBusy.value = false
  }
}
async function revise() {
  if (!change.value.trim() || revising.value) return
  revising.value = true
  error.value = ''
  try {
    const draft: any = await ws.api('/generation/drafts', {
      method: 'POST',
      body: {
        prompt: change.value.trim(),
        options: {
          revise_draft_id: reviseDraftId.value,
          ...(revisionSection.value && revisionSource.value
            ? {
                revise_section_ids: [revisionSection.value],
                revise_base_version: revisionSource.value.version,
              }
            : {}),
        },
      },
    })
    await navigateTo(path(`/app/create/${draft.id}`))
  } catch (e: any) {
    error.value = e.data?.error?.message || t('genericError')
  } finally {
    revising.value = false
  }
}
async function cancel() {
  try {
    await ws.api(`/jobs/${props.jobId}/cancel`, { method: 'POST', body: {} })
    if (timer) clearTimeout(timer)
    await refresh()
  } catch (e: any) {
    error.value = e.data?.error?.message || t('genericError')
  }
}
async function refresh() {
  try {
    const wasActive = !!job.value && !!active.value
    job.value = await ws.api(`/jobs/${props.jobId}`)
    error.value = ''
    // Inside Telegram the phone answers a task that finishes while it is watched.
    if (wasActive && !active.value) telegram.haptic(success.value || noop.value ? 'success' : 'error')
    if (active.value) timer = setTimeout(refresh, 1800)
    else await ws.loadAccount()
  } catch (e: any) {
    error.value = e.data?.error?.message || t('apiError')
  }
}
onMounted(refresh)
onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
})
watch(
  () => props.jobId,
  () => {
    if (timer) clearTimeout(timer)
    retryQuote.value = null
    retryPending.value = false
    retryKey.value = ''
    refresh()
  },
)
function downloadUrl(url: string | undefined, id: string) {
  return url || `/api/v1/artifacts/${id}/download`
}
/*
 * Inside Telegram a download link does nothing on a phone, and a PDF opened in the web
 * view has no way back: Telegram saves the file itself, from a link that needs no
 * session (POST /artifacts/{id}/link). A task started here is in the chat already.
 */
const tg = telegram.isMiniApp
const inChat = computed(() => tg.value && job.value?.origin_channel === 'mini_app')
const saving = ref('')
const saved = ref('')
async function saveToPhone(artifact: any) {
  if (saving.value) return
  saving.value = artifact.id
  error.value = ''
  try {
    const link = await ws.api<{ url: string; name: string }>(`/artifacts/${artifact.id}/link`, {
      method: 'POST',
      body: {},
    })
    const accepted = await telegram.downloadFile(new URL(link.url, location.origin).href, link.name)
    if (accepted) {
      saved.value = artifact.id
      telegram.haptic('success')
    }
  } catch (e: any) {
    error.value = e.data?.error?.message || t('genericError')
    telegram.haptic('error')
  } finally {
    saving.value = ''
  }
}
// One file, Telegram's own button at the bottom saves it; several keep a button each.
telegram.usePrimaryAction('job-result', () =>
  tg.value && success.value && outputs.value.length === 1 && telegram.canDownload.value && servable(outputs.value[0])
    ? {
        text: t(saved.value ? 'savedToPhone' : 'saveToPhone'),
        busy: !!saving.value,
        onPress: () => saveToPhone(outputs.value[0]),
      }
    : null,
)
function servable(artifact: any) {
  return artifact?.state !== 'expired'
}
</script>
<template>
  <div class="job-page">
    <NuxtLink class="back-link" :to="path('/app/jobs')"
      ><AppIcon name="back" :size="16" />{{ t('navTasks') }}</NuxtLink
    ><ErrorBanner v-if="error" :message="error"
      ><button class="text-link" @click="refresh">{{ t('retry') }}</button></ErrorBanner
    >
    <div v-if="job" class="job-detail">
      <section class="result-heading">
        <span class="result-symbol" :class="{ success, failed: job.status === 'failed' }"
          ><AppIcon
            :name="success ? 'checks' : noop ? 'check' : job.status === 'failed' ? 'alert' : 'loader'"
            :size="34"
            :class="{ spin: active }" /></span
        ><StatusBadge :status="job.status" />
        <h1>
          {{
            t(
              success
                ? 'taskComplete'
                : noop
                  ? 'taskNoop'
                  : job.status === 'failed'
                    ? 'taskFailed'
                    : 'taskStarted',
            )
          }}
        </h1>
        <p>{{ name(job.feature_id) }} · {{ date(job.created_at, true) }}</p>
      </section>
      <div v-if="active" class="panel processing-stages" role="status" aria-live="polite">
        <div
          v-for="(stage, index) in stages"
          :key="stage"
          :class="{ done: index < stageIndex, active: index === stageIndex }"
        >
          <span
            ><AppIcon
              :name="index < stageIndex ? 'check' : index === stageIndex ? 'loader' : 'circle'"
              :size="19"
              :class="{ spin: index === stageIndex }" /></span
          ><strong>{{ t(stage) }}</strong>
        </div>
      </div>
      <ErrorBanner
        v-if="job.error"
        :message="typeof job.error === 'string' ? job.error : (job.error as any).message || t('genericError')"
      />
      <div v-if="noop" class="info-banner"><AppIcon name="check" :size="20" />{{ t('noopBody') }}</div>
      <section v-if="outputs.length" class="panel result-panel">
        <div class="panel-heading">
          <h2>{{ t('output') }}</h2>
          <span class="count-tag">{{ count('outputs', outputs.length) }}</span>
        </div>
        <div v-for="artifact in outputs" :key="artifact.id" class="artifact-row">
          <span class="file-tile"><AppIcon name="ready" :size="26" /></span>
          <div>
            <strong>{{ artifact.name || artifact.filename || 'PDF' }}</strong
            ><small>{{ Math.max(1, Math.round((artifact.size_bytes || artifact.size || 0) / 1024)) }} KB</small>
          </div>
          <button
            v-if="tg && telegram.canDownload.value && servable(artifact) && outputs.length > 1"
            class="button primary"
            type="button"
            :disabled="!!saving"
            @click="saveToPhone(artifact)"
          >
            <AppIcon :name="saving === artifact.id ? 'loader' : 'download'" :size="17" :class="{ spin: saving === artifact.id }" />{{
              t(saved === artifact.id ? 'savedToPhone' : 'saveToPhone')
            }}
          </button>
          <a v-else-if="!tg" class="button primary" :href="downloadUrl(artifact.download_url, artifact.id)" download
            ><AppIcon name="download" :size="17" />{{ t('download') }}</a
          >
        </div>
        <p v-if="inChat" class="info-banner tg-in-chat" data-testid="result-in-chat">
          <AppIcon name="send" :size="18" />{{ t('resultInChat') }}
        </p>
        <ArtifactActions
          v-for="artifact in outputs"
          :key="`actions-${artifact.id}`"
          :artifact="artifact"
          :source="editorSource"
          :deck="deckOf(artifact)"
        />
        <p v-if="job.expires_at || outputs[0]?.expires_at" class="retention-note">
          <AppIcon name="clock" :size="15" />{{ t('expires') }}
          {{ date(job.expires_at || outputs[0]?.expires_at, true) }} · {{ timeZone }}
        </p>
      </section>
      <p v-for="warning in job.warnings" :key="warning" class="info-banner">{{ t(warning) }}</p>
      <!-- How the service did: asked when the server says so, or the stars given before. -->
      <JobRating
        v-if="success && job.rating && (job.rating.ask || job.rating.stars != null)"
        :key="job.id"
        :job-id="job.id"
        :rating="job.rating"
      />
      <!-- Say what should change; everything unmentioned stays as it is. -->
      <section v-if="reviseDraftId" class="panel revise-panel" data-testid="job-revise">
        <h3><AppIcon name="edit" :size="18" />{{ t('reviseTitle') }}</h3>
        <p>{{ t('reviseBody') }}</p>
        <label v-if="revisionSource?.content?.sections?.length && !isCv" class="form-field">
          <span>{{ t('reviseScope') }}</span>
          <select v-model="revisionSection" data-testid="job-revise-scope">
            <option value="">{{ t('reviseWhole') }}</option>
            <option
              v-for="(section, index) in revisionSource.content.sections"
              :key="section.id"
              :value="section.id"
            >
              {{ Number(index) + 1 }}. {{ section.heading || t('reviseUntitled') }}
            </option>
          </select>
          <small>{{ t('reviseScopeHint') }}</small>
        </label>
        <label class="form-field"
          ><span>{{ t('reviseLabel') }}</span
          ><textarea
            v-model="change"
            data-testid="job-revise-input"
            rows="3"
            :placeholder="t(isCv ? 'revisePlaceholderCv' : 'revisePlaceholder')"
          />
          <small>{{ t(isCv ? 'reviseExamplesCv' : 'reviseExamples') }}</small>
        </label>
        <button
          class="button primary"
          data-testid="job-revise-submit"
          :disabled="!change.trim() || revising"
          @click="revise"
        >
          <AppIcon :name="revising ? 'loader' : 'sparkle'" :size="17" :class="{ spin: revising }" />{{
            t('reviseAction')
          }}
        </button>
        <p class="field-hint">
          {{ t('noChargeBefore') }}
          <template v-if="typeof ws.usage.value?.edits_per_file === 'number'">
            {{ t('editsAllowance', { count: ws.usage.value.edits_per_file }) }}</template
          >
        </p>
      </section>
      <section v-if="retryAvailable" class="panel revise-panel" data-testid="job-retry">
        <h3>{{ t('generationRetryTitle') }}</h3>
        <p data-testid="job-retry-body">{{ t(retryIsEdit ? 'editRetryBody' : 'generationRetryBody') }}</p>
        <p v-if="retryAdviceDraft" class="retry-advice" data-testid="job-retry-advice">
          {{ t(isCv ? 'jobRetryAdviceCv' : 'jobRetryAdvice') }}
          <NuxtLink :to="path(`/app/create/${retryAdviceDraft}`)" class="text-link">{{
            t('jobChangeRequest')
          }}</NuxtLink>
        </p>
        <button
          v-if="!retryQuote"
          class="button primary"
          data-testid="job-retry-review"
          :disabled="retryBusy"
          @click="reviewRetry"
        >
          {{ t('generationRetryReview') }}
        </button>
        <div v-else data-testid="job-retry-quote">
          <!-- An edit counts against the file's own edits, not the week's documents. -->
          <WeeklyLine v-if="!retryIsEdit" kind="ai" :usage="retryQuote.usage" />
          <p v-else-if="typeof retryQuote.usage?.edits_per_file === 'number'" class="field-hint">
            {{ t('editsAllowance', { count: retryQuote.usage.edits_per_file }) }}
          </p>
          <p>{{ t('quoteExpires') }} {{ date(retryQuote.expires_at, true) }}</p>
          <p v-if="retryQuote.affordable === false" class="info-banner" data-testid="job-retry-refused">
            {{ t(retryIsEdit ? 'editLimitReached' : 'quotaExceeded') }}
            <NuxtLink :to="path('/app/billing')" class="text-link">{{ t('studioSeePlans') }}</NuxtLink>
          </p>
          <button
            class="button primary"
            data-testid="job-retry-confirm"
            :disabled="retryBusy || retryQuote.affordable === false"
            @click="confirmRetry"
          >
            {{ t(retryPending ? 'retry' : 'generationRetryConfirm') }}
          </button>
          <button class="button secondary" :disabled="retryBusy || retryPending" @click="reviewRetry">
            {{ t('refreshQuote') }}
          </button>
        </div>
        <p class="field-hint">{{ t('noChargeBefore') }}</p>
      </section>
      <div class="result-actions">
        <NuxtLink
          v-if="deckSend && deckEditable && !success"
          :to="path(`/app/editor/deck/${deckDraftId}`)"
          class="button primary"
          data-testid="job-deck-edit"
          ><AppIcon name="edit" :size="17" />{{ t('editorEdit') }}</NuxtLink
        ><NuxtLink
          v-else-if="
            job.parameters?.generation_draft_id &&
            job.feature_id !== 'ai.images' &&
            !deckSend &&
            !deckEditable
          "
          :to="path(`/app/create/${job.parameters.generation_draft_id}`)"
          class="button primary"
          ><AppIcon name="edit" :size="17" />{{ t('reviewDraft') }}</NuxtLink
        >
        <button v-if="active" class="button secondary" @click="cancel">{{ t('cancelTask') }}</button
        ><NuxtLink :to="path(nextRoute)" class="button secondary"
          ><AppIcon name="plus" :size="17" />{{ t('newOperation') }}</NuxtLink
        ><NuxtLink :to="path('/app/jobs')" class="text-link"
          >{{ t('viewHistory') }}<AppIcon name="right" :size="16"
        /></NuxtLink>
      </div>
    </div>
    <div v-else-if="!error" class="loading-state">
      <AppIcon name="loader" class="spin" :size="30" />{{ t('loading') }}
    </div>
  </div>
</template>
