<script setup lang="ts">
import type { JobRating } from '../../generated/api/types'
/**
 * How the service that made this task's file did, on the finished task's page.
 * The server decides when to ask (apps/core/ratings.py: opening the page is the
 * question); a star is saved as it is tapped, and below five the person may say
 * what to improve. A task rated before shows its stars in one quiet line.
 * Nothing here holds the file back: a refusal is said in the card, and "Not now"
 * hides it at once whatever the server answers.
 */
const props = defineProps<{ jobId: string; rating: JobRating }>()
const { t, count } = useLocale()
const ws = useWorkspace()
const telegram = useTelegramApp()
const { name } = useTools()
const categories = useStudioCategories()
const headId = `job-rating-${useId()}`

// The page reads its task again (Try again, Cancel); the card keeps its own copy, so
// the question never turns into the compact line under the person's hand.
const rating = ref<JobRating>({ ...props.rating })
const asking = props.rating.ask
const hidden = ref(false)
/** The stars on screen: what was tapped, ahead of the server's answer. */
const picked = ref<number | null>(props.rating.stars)
const preview = ref<number | null>(null)
const shown = computed(() => preview.value ?? picked.value ?? 0)
const rated = computed(() => rating.value.stars != null)
const low = computed(() => picked.value != null && picked.value < 5)
const changed = ref(false)
const error = ref('')

/** An AI category's own name when its list is at hand, else the service's, as the page names it. */
const label = computed(() => {
  const { service, category } = rating.value
  return (category && categories.find(service, category)?.label) || name(service)
})
onMounted(() => {
  if (props.rating.category) categories.load()
})

// Taps are saved one at a time, the last one last; arrow keys wait a moment, so
// walking along the stars sends only where the person stops.
let wanted: number | null = null
let timer: ReturnType<typeof setTimeout> | undefined
const saving = ref(false)
function choose(stars: number, delay = 0) {
  picked.value = stars
  error.value = ''
  wanted = stars
  if (timer) clearTimeout(timer)
  timer = undefined
  if (delay) timer = setTimeout(flush, delay)
  else flush()
}
function tap(stars: number) {
  telegram.haptic('selection')
  choose(stars)
}
async function flush() {
  timer = undefined
  if (saving.value || wanted == null) return
  const stars = wanted
  wanted = null
  saving.value = true
  try {
    rating.value = await ws.api<JobRating>(`/jobs/${props.jobId}/rating`, { method: 'POST', body: { stars } })
    if (wanted == null) picked.value = rating.value.stars
    changed.value = true
  } catch (e: any) {
    error.value = e.data?.error?.message || t('genericError')
    if (wanted == null) picked.value = rating.value.stars
    telegram.haptic('error')
  } finally {
    saving.value = false
    if (wanted != null && !timer) flush()
  }
}
// Leaving while arrow keys still wait: what the stars show is sent now.
onBeforeUnmount(() => {
  if (!timer) return
  clearTimeout(timer)
  flush()
})

// A radio group's keys: the arrows walk round the five stars, Home and End go to either end.
const STEPS: Record<string, number> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }
const ENDS: Record<string, number> = { Home: 1, End: 5 }
function key(event: KeyboardEvent, stars: number) {
  const step = STEPS[event.key]
  const next = step ? ((stars - 1 + step + 5) % 5) + 1 : ENDS[event.key]
  if (!next) return
  event.preventDefault()
  const row = (event.currentTarget as HTMLElement).parentElement
  ;(row?.children[next - 1] as HTMLElement | undefined)?.focus()
  choose(next, 700)
}

/** "Not now": the card goes at once; a failed answer only means the question may come back. */
function later() {
  hidden.value = true
  ws.api(`/jobs/${props.jobId}/rating`, { method: 'POST', body: { dismiss: true } }).catch(() => {})
}

const comment = ref('')
const commentOpen = ref(asking)
const sendingComment = ref(false)
const commentSent = ref(false)
const commentBox = computed(() => rated.value && low.value && commentOpen.value && !commentSent.value)
const offerComment = computed(
  () =>
    !asking && rated.value && low.value && !commentOpen.value && !commentSent.value && !rating.value.comment,
)
async function sendComment() {
  const text = comment.value.trim()
  if (!text || sendingComment.value) return
  sendingComment.value = true
  error.value = ''
  try {
    rating.value = await ws.api<JobRating>(`/jobs/${props.jobId}/rating`, {
      method: 'POST',
      body: { comment: text },
    })
    commentSent.value = true
    telegram.haptic('success')
  } catch (e: any) {
    error.value = e.data?.error?.message || t('genericError')
    telegram.haptic('error')
  } finally {
    sendingComment.value = false
  }
}
/** Said once the stars are in: glad for five, thanks for a comment, thanks for a changed rating. */
const note = computed(() => {
  if (!rated.value) return ''
  if (commentSent.value && low.value) return t('ratingCommentThanks')
  if (asking) return low.value ? '' : t('ratingGlad')
  return changed.value ? t('ratingThanks') : ''
})
</script>
<template>
  <section
    v-if="!hidden"
    class="panel job-rating"
    :class="{ compact: !asking }"
    :aria-labelledby="headId"
    data-testid="job-rating"
  >
    <div v-if="asking" class="job-rating-head" aria-live="polite">
      <h2 :id="headId">{{ rated ? t('ratingThanks') : t('ratingAsk', { name: label }) }}</h2>
      <p v-if="!rated">{{ t('ratingLead') }}</p>
    </div>
    <div class="job-rating-row">
      <span v-if="!asking" :id="headId" class="job-rating-label">{{ t('ratingYours') }}</span>
      <div class="job-rating-stars" role="radiogroup" :aria-labelledby="headId" @mouseleave="preview = null">
        <button
          v-for="n in 5"
          :key="n"
          type="button"
          role="radio"
          class="job-rating-star"
          :class="{ lit: n <= shown }"
          :aria-checked="picked === n"
          :aria-label="count('ratingStar', n)"
          :tabindex="n === (picked || 1) ? 0 : -1"
          :data-testid="`rating-star-${n}`"
          @mouseenter="preview = n"
          @focus="preview = n"
          @blur="preview = null"
          @click="tap(n)"
          @keydown="key($event, n)"
        >
          <AppIcon name="star" :size="asking ? 34 : 24" />
        </button>
      </div>
      <button
        v-if="asking && !rated"
        type="button"
        class="text-link job-rating-later"
        data-testid="rating-not-now"
        @click="later"
      >
        {{ t('ratingNotNow') }}
      </button>
      <button
        v-else-if="offerComment"
        type="button"
        class="text-link"
        data-testid="rating-add-comment"
        @click="commentOpen = true"
      >
        {{ t('ratingAddComment') }}
      </button>
    </div>
    <p class="job-rating-note" role="status" data-testid="rating-note">{{ note }}</p>
    <form
      v-if="commentBox"
      class="job-rating-comment"
      data-testid="rating-comment-form"
      @submit.prevent="sendComment"
    >
      <label class="form-field"
        ><span>{{ t(picked === 4 ? 'ratingToFive' : 'ratingImprove') }}</span
        ><textarea v-model="comment" rows="3" maxlength="1000" data-testid="rating-comment" />
        <small>{{ t('ratingCommentHint') }}</small>
      </label>
      <button
        class="button secondary"
        type="submit"
        data-testid="rating-send"
        :disabled="!comment.trim() || sendingComment"
      >
        <AppIcon :name="sendingComment ? 'loader' : 'send'" :size="17" :class="{ spin: sendingComment }" />{{
          t('ratingSend')
        }}
      </button>
    </form>
    <ErrorBanner v-if="error" :message="error" />
  </section>
</template>
