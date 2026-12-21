<script setup lang="ts">
/**
 * /app/ielts/mock: the mock exam, as in the bot (telegram/ielts.py mock_screen). What is
 * in it and what it costs, the module, Start (POST /ielts/mocks), or Continue for the mock
 * being taken, and the last mocks with their bands. A mock takes one of the week's AI
 * documents when it starts; inside Telegram it says so with X-Client-Channel, so the
 * result PDF also comes to the chat (once the bot may write there).
 */
import { ieltsBand, ieltsError, type IeltsMockSummary } from '../../composables/useIelts'

interface MockList {
  mocks: IeltsMockSummary[]
  open: IeltsMockSummary | null
  ready: { academic: boolean; general: boolean }
}

const { t, path, date } = useLocale()
const ws = useWorkspace()
const ielts = useIelts()
const telegram = useTelegramApp()
const tg = telegram.isMiniApp

const list = ref<MockList | null>(null)
const error = ref('')
const starting = ref(false)
const module = ref<'academic' | 'general'>(ielts.profile.value?.module === 'general' ? 'general' : 'academic')

async function load() {
  try {
    list.value = await ws.api<MockList>('/ielts/mocks')
  } catch (e) {
    error.value = ieltsError(e, t('ieltsLoadError'))
  }
}
onMounted(load)

const ready = computed(() => !!list.value?.ready?.[module.value])
const past = computed(() =>
  (list.value?.mocks || []).filter((row) => row.id !== list.value?.open?.id).slice(0, 10),
)

async function start() {
  if (starting.value || !ready.value) return
  starting.value = true
  error.value = ''
  try {
    // Inside Telegram the result comes to the chat too, as the bot's does: the bot must be allowed to write.
    const toChat = tg.value && (await telegram.ensureWriteAccess())
    const mock = await ws.api<{ id: string }>('/ielts/mocks', {
      method: 'POST',
      body: { module: module.value },
      ...(toChat ? { headers: { 'X-Client-Channel': 'mini_app' } } : {}),
    })
    ws.loadAccount().catch(() => {})
    telegram.haptic('success')
    await navigateTo(path(`/app/ielts/mock/${mock.id}`))
  } catch (e) {
    error.value = ieltsError(e, t('genericError'))
    telegram.haptic('error')
  } finally {
    starting.value = false
  }
}
const STATUS_ICON: Record<string, string> = {
  scoring: 'loader',
  failed: 'alert',
  reading: 'clock',
  writing: 'clock',
}
function bands(row: IeltsMockSummary) {
  if (row.status === 'done')
    return `Reading ${row.reading_band ? ieltsBand(row.reading_band) : '–'} · Writing ${row.writing_band ? ieltsBand(row.writing_band) : '–'}`
  return t(`ieltsMockStatus_${row.status}`)
}

telegram.usePrimaryAction('ielts-mock-home', () =>
  tg.value && list.value && !list.value.open && ready.value
    ? { text: t('ieltsMockStart'), busy: starting.value, onPress: start }
    : null,
)
</script>

<template>
  <div class="ielts-page ielts-mock-home" data-testid="ielts-mock-home">
    <div class="page-heading">
      <div>
        <NuxtLink v-if="!tg" :to="path('/app/ielts')" class="back-link"
          ><AppIcon name="back" :size="16" />{{ t('ieltsMenu') }}</NuxtLink
        >
        <h1>{{ t('ieltsMock') }}</h1>
        <p>{{ t('ieltsMockLead') }}</p>
      </div>
    </div>
    <ErrorBanner v-if="error" :message="error" />

    <section class="panel ielts-mock-about">
      <ul class="ielts-mock-parts">
        <li>
          <AppIcon name="book" :size="19" /><span
            ><strong>Reading · {{ t('ieltsMinutes', { minutes: 60 }) }}</strong
            ><small>{{ t('ieltsMockReadingPart') }}</small></span
          >
        </li>
        <li>
          <AppIcon name="edit" :size="19" /><span
            ><strong>Writing · {{ t('ieltsMinutes', { minutes: 60 }) }}</strong
            ><small>{{ t('ieltsMockWritingPart') }}</small></span
          >
        </li>
      </ul>
      <p class="field-hint">{{ t('ieltsMockClock') }}</p>
      <p class="field-hint">{{ t('ieltsMockNotIn') }}</p>
    </section>

    <div v-if="!list && !error" class="loading-state"><AppIcon name="loader" class="spin" :size="22" /></div>
    <template v-else-if="list">
      <section v-if="list.open" class="panel ielts-mock-open" data-testid="ielts-mock-open">
        <p>{{ t('ieltsMockOpenLine') }}</p>
        <NuxtLink :to="path(`/app/ielts/mock/${list.open.id}`)" class="button primary"
          ><AppIcon name="arrow" :size="16" />{{ t('ieltsMockContinue') }}</NuxtLink
        >
      </section>
      <section v-else class="panel ielts-mock-start">
        <fieldset class="ielts-choices">
          <legend>{{ t('ieltsModule') }}</legend>
          <label v-for="value in ['academic', 'general'] as const" :key="value" class="ielts-chip"
            ><input v-model="module" type="radio" name="ielts-mock-module" :value="value" /><span>{{
              t(`ieltsModule_${value}`)
            }}</span></label
          >
        </fieldset>
        <p v-if="!ready" class="field-hint" data-testid="ielts-mock-unavailable">
          {{ t('ieltsMockUnavailable') }}
        </p>
        <p class="field-hint ielts-counts">{{ t('ieltsMockCost') }}</p>
        <WeeklyLine kind="ai" />
        <button
          v-if="!tg"
          class="button primary"
          type="button"
          :disabled="!ready || starting"
          data-testid="ielts-mock-start"
          @click="start"
        >
          <AppIcon :name="starting ? 'loader' : 'arrow'" :class="{ spin: starting }" :size="16" />{{
            t('ieltsMockStart')
          }}
        </button>
      </section>

      <section v-if="past.length" class="tg-section" :aria-label="t('ieltsMockHistory')">
        <h2 class="tg-section-head">{{ t('ieltsMockHistory') }}</h2>
        <nav class="tg-list">
          <NuxtLink
            v-for="row in past"
            :key="row.id"
            :to="path(`/app/ielts/mock/${row.id}`)"
            class="tg-cell"
            :data-testid="`ielts-mock-row-${row.id}`"
            ><span class="tg-cell-icon" data-tone="ielts-check"
              ><AppIcon
                :name="STATUS_ICON[row.status] || 'check'"
                :class="{ spin: row.status === 'scoring' }"
                :size="18" /></span
            ><span class="tg-cell-text"
              ><strong>{{ t(`ieltsModule_${row.module}`) }}</strong
              ><small>{{ date(row.created_at) }}</small></span
            ><span class="ielts-band-tag num">{{ bands(row) }}</span></NuxtLink
          >
        </nav>
      </section>
    </template>
  </div>
</template>
