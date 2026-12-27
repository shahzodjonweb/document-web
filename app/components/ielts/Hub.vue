<script setup lang="ts">
/**
 * /app/ielts: the IELTS section's hub, as the bot's (telegram/ielts.py). Three questions
 * the first time (module, target band, exam), then the way to an essay check, the
 * mock exam, the practice library by skill, and the student's bands. Drawn by IeltsSection once
 * GET /ielts/config says `available`; the menus show no way here otherwise.
 */
import {
  IELTS_SKILLS,
  IELTS_TARGETS,
  ieltsBand,
  ieltsError,
  ieltsProgress,
  type IeltsAttempt,
  type IeltsMockSummary,
  type IeltsProfile,
} from '../../composables/useIelts'

const { t, path, date } = useLocale()
const ws = useWorkspace()
const ielts = useIelts()
const telegram = useTelegramApp()

const attempts = ref<IeltsAttempt[]>([])
const mocks = ref(0)
const historyLoaded = ref(false)
const error = ref('')
const notice = ref('')
const editing = ref(false)
const saving = ref(false)
const form = reactive<Record<string, string>>({
  module: '',
  target_band: '',
  exam_window: '',
  feedback_language: '',
})

const profile = computed(() => ielts.profile.value)
const onboarding = computed(() => ielts.available.value && !!profile.value && !profile.value.onboarded)
const showForm = computed(() => onboarding.value || editing.value)
const windows = computed(() => ielts.config.value?.exam_windows || ['month', 'quarter', 'later', 'unbooked'])
const targets = computed(() =>
  (ielts.config.value?.targets || IELTS_TARGETS).filter((band) => Number(band) >= 5),
)
const languages = computed(() => ielts.config.value?.feedback_languages || ['en', 'uz', 'ru'])
const LANGUAGE_NAMES: Record<string, string> = { en: 'English', uz: 'O‘zbekcha', ru: 'Русский' }

function fill(value: IeltsProfile | null) {
  form.module = value?.module || ''
  form.target_band = value?.target_band || ''
  form.exam_window = value?.exam_window || ''
  form.feedback_language = value?.feedback_language || ''
}
watch(profile, fill, { immediate: true })

// "Academic · target 7.0 · exam in 1–3 months", the parts the student gave.
const profileLine = computed(() =>
  [
    profile.value?.module ? t(`ieltsModule_${profile.value.module}`) : '',
    profile.value?.target_band ? t('ieltsTargetLine', { band: profile.value.target_band }) : '',
    profile.value?.exam_window ? t(`ieltsExam_${profile.value.exam_window}`) : '',
  ]
    .filter(Boolean)
    .join(' · '),
)
const summary = computed(() => ieltsProgress(attempts.value, profile.value?.target_band))
const recent = computed(() => attempts.value.slice(0, 5))

async function loadHistory() {
  try {
    const [page, taken] = await Promise.all([
      ws.api<{ attempts: IeltsAttempt[] }>('/ielts/attempts'),
      ws.api<{ mocks: IeltsMockSummary[] }>('/ielts/mocks'),
    ])
    attempts.value = page.attempts
    // Finished mocks are deleted with the history, so a student with no checks is offered it for them.
    mocks.value = (taken.mocks || []).filter((row) => row.status === 'done' || row.status === 'failed').length
  } catch (e) {
    error.value = ieltsError(e, t('ieltsLoadError'))
  } finally {
    historyLoaded.value = true
  }
}
onMounted(loadHistory)

async function save(skip = false) {
  if (saving.value) return
  saving.value = true
  error.value = ''
  try {
    const values = skip
      ? { onboarded: true }
      : {
          module: form.module || null,
          target_band: form.target_band || null,
          exam_window: form.exam_window || null,
          ...(onboarding.value ? {} : { feedback_language: form.feedback_language || null }),
          onboarded: true,
        }
    await ielts.saveProfile(values)
    editing.value = false
    telegram.haptic('success')
  } catch (e) {
    error.value = ieltsError(e, t('genericError'))
    telegram.haptic('error')
  } finally {
    saving.value = false
  }
}
function cancel() {
  fill(profile.value)
  editing.value = false
}

const forgetting = ref(false)
async function forget() {
  if (forgetting.value || !(await telegram.confirm(t('ieltsForgetConfirm')))) return
  forgetting.value = true
  error.value = ''
  try {
    await ws.api('/ielts/attempts', { method: 'DELETE' })
    attempts.value = []
    mocks.value = 0
    notice.value = t('ieltsForgotten')
    telegram.haptic('success')
  } catch (e) {
    error.value = ieltsError(e, t('genericError'))
  } finally {
    forgetting.value = false
  }
}
const STATUS_ICON: Record<string, string> = { scoring: 'loader', quoted: 'clock', failed: 'alert' }
</script>

<template>
  <div class="ielts-page" data-testid="ielts-hub">
    <div class="page-heading">
      <div>
        <h1>{{ t('ieltsNav') }}</h1>
        <p>{{ t('ieltsHubLead') }}</p>
      </div>
    </div>
    <ErrorBanner v-if="error" :message="error" />
    <p v-if="notice" class="success-banner" role="status"><AppIcon name="check" :size="17" />{{ notice }}</p>

    <!-- The three questions the first time; the same fields, with the language, under Change. -->
    <form
      v-if="showForm"
      class="panel ielts-profile-form"
      data-testid="ielts-profile-form"
      @submit.prevent="save()"
    >
      <h2 v-if="!onboarding">{{ t('ieltsSettings') }}</h2>
      <p v-if="onboarding" class="field-hint">{{ t('ieltsWelcome') }}</p>
      <fieldset class="ielts-choices">
        <legend>{{ t('ieltsModule') }}</legend>
        <label v-for="value in ['academic', 'general']" :key="value" class="ielts-chip"
          ><input v-model="form.module" type="radio" name="ielts-module" :value="value" /><span>{{
            t(`ieltsModule_${value}`)
          }}</span></label
        >
      </fieldset>
      <label class="form-field ielts-select"
        ><span>{{ t('ieltsTarget') }}</span
        ><select v-model="form.target_band" name="ielts-target">
          <option value="">{{ t('ieltsNotSet') }}</option>
          <option v-for="band in targets" :key="band" :value="band">{{ band }}</option>
        </select></label
      >
      <fieldset class="ielts-choices">
        <legend>{{ t('ieltsWindow') }}</legend>
        <label v-for="value in windows" :key="value" class="ielts-chip"
          ><input v-model="form.exam_window" type="radio" name="ielts-window" :value="value" /><span>{{
            t(`ieltsWindow_${value}`)
          }}</span></label
        >
      </fieldset>
      <label v-if="!onboarding" class="form-field ielts-select"
        ><span>{{ t('ieltsLanguage') }}</span
        ><select v-model="form.feedback_language" name="ielts-language">
          <option value="">{{ t('ieltsLanguageSame') }}</option>
          <option v-for="value in languages" :key="value" :value="value">
            {{ LANGUAGE_NAMES[value] || value }}
          </option></select
        ><small>{{ t('ieltsLanguageHint') }}</small></label
      >
      <div class="ielts-actions">
        <button class="button primary" type="submit" :disabled="saving">
          <AppIcon v-if="saving" name="loader" class="spin" :size="16" />{{ t('ieltsSave') }}
        </button>
        <button v-if="onboarding" class="button quiet" type="button" :disabled="saving" @click="save(true)">
          {{ t('ieltsSkipAll') }}
        </button>
        <button v-else class="button quiet" type="button" :disabled="saving" @click="cancel">
          {{ t('ieltsCancel') }}
        </button>
      </div>
    </form>

    <template v-if="!onboarding">
      <section v-if="!editing" class="panel ielts-profile">
        <AppIcon name="graduation" :size="20" />
        <span>{{ profileLine || t('ieltsSettings') }}</span>
        <button class="button quiet small" type="button" data-testid="ielts-change" @click="editing = true">
          <AppIcon name="settings" :size="16" />{{ t('ieltsChange') }}
        </button>
      </section>

      <nav class="tg-list ielts-main">
        <NuxtLink :to="path('/app/ielts/writing')" class="tg-cell" data-testid="ielts-write"
          ><span class="tg-cell-icon" data-tone="ielts-write"><AppIcon name="edit" :size="19" /></span
          ><span class="tg-cell-text"
            ><strong>{{ t('ieltsWrite') }}</strong
            ><small>{{ t('ieltsWriteHint') }}</small></span
          ><AppIcon class="tg-cell-chevron" name="chevron" :size="16"
        /></NuxtLink>
        <NuxtLink :to="path('/app/ielts/mock')" class="tg-cell" data-testid="ielts-mock"
          ><span class="tg-cell-icon" data-tone="ielts-mock"><AppIcon name="clock" :size="19" /></span
          ><span class="tg-cell-text"
            ><strong>{{ t('ieltsMock') }}</strong
            ><small>{{ t('ieltsMockHint') }}</small></span
          ><AppIcon class="tg-cell-chevron" name="chevron" :size="16"
        /></NuxtLink>
      </nav>
      <p class="field-hint ielts-counts">{{ t('ieltsHubCounts') }}</p>
      <WeeklyLine kind="ai" />

      <section class="tg-section" :aria-label="t('ieltsLibrary')">
        <h2 class="tg-section-head">{{ t('ieltsLibrary') }}</h2>
        <nav class="tg-list">
          <NuxtLink
            v-for="skill in IELTS_SKILLS"
            :key="skill"
            :to="path(`/app/ielts/library/${skill}`)"
            class="tg-cell"
            :data-testid="`ielts-skill-${skill}`"
            ><span class="tg-cell-icon" data-tone="ielts-library"><AppIcon name="book" :size="19" /></span
            ><span class="tg-cell-text"
              ><strong>{{ t(`ieltsSkill_${skill}`) }}</strong></span
            ><AppIcon class="tg-cell-chevron" name="chevron" :size="16"
          /></NuxtLink>
        </nav>
      </section>

      <section class="tg-section" :aria-label="t('ieltsProgress')" data-testid="ielts-progress">
        <h2 class="tg-section-head">{{ t('ieltsProgress') }}</h2>
        <div v-if="!historyLoaded" class="loading-state">
          <AppIcon name="loader" class="spin" :size="22" />
        </div>
        <p v-else-if="summary.latest == null && !attempts.length" class="panel ielts-empty">
          {{ t('ieltsProgressEmpty') }}
        </p>
        <template v-else>
          <div v-if="summary.latest != null" class="panel ielts-bands">
            <table>
              <thead>
                <tr>
                  <th scope="col">
                    <span class="visually-hidden">{{ t('ieltsProgress') }}</span>
                  </th>
                  <th scope="col">{{ t('ieltsLatest') }}</th>
                  <th scope="col">{{ t('ieltsBest') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in summary.rows" :key="row.key">
                  <th scope="row">{{ row.short }}</th>
                  <td class="num">{{ row.latest ?? '–' }}</td>
                  <td class="num">{{ row.best ?? '–' }}</td>
                </tr>
                <tr class="ielts-overall">
                  <th scope="row">{{ t('ieltsOverall') }}</th>
                  <td class="num">{{ ieltsBand(summary.latest) }}</td>
                  <td class="num">{{ ieltsBand(summary.best) }}</td>
                </tr>
              </tbody>
            </table>
            <p v-if="summary.gap != null && profile?.target_band" class="ielts-gap">
              {{
                summary.gap > 0
                  ? t('ieltsGap', { target: profile.target_band, gap: ieltsBand(summary.gap) })
                  : t('ieltsReached', { target: profile.target_band })
              }}
            </p>
          </div>
          <h3 class="tg-section-head">{{ t('ieltsRecent') }}</h3>
          <nav class="tg-list">
            <NuxtLink
              v-for="attempt in recent"
              :key="attempt.id"
              :to="path(`/app/ielts/writing/${attempt.id}`)"
              class="tg-cell"
              ><span class="tg-cell-icon" data-tone="ielts-check"
                ><AppIcon
                  :name="STATUS_ICON[attempt.status] || 'check'"
                  :class="{ spin: attempt.status === 'scoring' }"
                  :size="18" /></span
              ><span class="tg-cell-text"
                ><strong>{{ t(`ieltsTask_${attempt.task}`) }}</strong
                ><small>{{ date(attempt.created_at) }}</small></span
              ><span class="ielts-band-tag num">{{
                attempt.status === 'done' ? ieltsBand(attempt.overall) : t(`ieltsStatus_${attempt.status}`)
              }}</span></NuxtLink
            >
          </nav>
        </template>
        <button
          v-if="historyLoaded && (attempts.length || mocks)"
          class="button quiet small ielts-forget"
          type="button"
          :disabled="forgetting"
          data-testid="ielts-forget"
          @click="forget"
        >
          <AppIcon name="trash" :size="16" />{{ t('ieltsForget') }}
        </button>
      </section>
    </template>
  </div>
</template>
