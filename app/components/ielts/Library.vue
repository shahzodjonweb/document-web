<script setup lang="ts">
/**
 * /app/ielts/library/<skill>: the practice library's items of one skill, newest first,
 * the student's module first narrowed to (Academic or General, with the items for both).
 * Each PDF taken is one of the week's file tasks (once a week for each file), counted when
 * its short-lived link is made (POST /ielts/library/{slug}/{part}/link), so a used-up week
 * is said here rather than downloaded as an error. The browser then follows the link; in
 * the Mini App Telegram saves the file itself, or (a Telegram too old for that) opens the
 * link in the phone's browser, as a download link does nothing in a phone's web view.
 * A writing question opens the essay check on it.
 */
import { ieltsError, type IeltsItem, type IeltsSkill } from '../../composables/useIelts'

const props = defineProps<{ skill: IeltsSkill }>()
const { t, path } = useLocale()
const ws = useWorkspace()
const ielts = useIelts()
const telegram = useTelegramApp()
const tg = telegram.isMiniApp

const items = ref<IeltsItem[]>([])
const page = ref(0)
const more = ref(false)
const loading = ref(false)
const error = ref('')
const saving = ref('')
const saved = ref<string[]>([])

async function load() {
  if (loading.value) return
  loading.value = true
  error.value = ''
  try {
    const query = new URLSearchParams({ skill: props.skill, page: String(page.value + 1) })
    if (ielts.profile.value?.module) query.set('module', ielts.profile.value.module)
    const next = await ws.api<{ items: IeltsItem[]; page: number; more: boolean }>(`/ielts/library?${query}`)
    items.value = [...items.value, ...next.items]
    page.value = next.page
    more.value = next.more
  } catch (e) {
    error.value = ieltsError(e, t('ieltsLoadError'))
  } finally {
    loading.value = false
  }
}
onMounted(load)

const fileUrl = (item: IeltsItem, part: string) =>
  `/api/v1/ielts/library/${encodeURIComponent(item.slug)}/${part}`
const inTelegram = computed(() => tg.value && telegram.canDownload.value)
async function save(item: IeltsItem, part: 'sheet' | 'key') {
  const id = `${item.slug}/${part}`
  if (saving.value) return
  saving.value = id
  error.value = ''
  try {
    const link = await ws.api<{ url: string; name: string }>(
      `${fileUrl(item, part).slice('/api/v1'.length)}/link`,
      {
        method: 'POST',
        body: {},
      },
    )
    const url = new URL(link.url, location.origin).href
    if (tg.value && !inTelegram.value && telegram.openLink(url)) {
      saved.value = [...saved.value, id]
    } else if (!inTelegram.value) {
      const anchor = Object.assign(document.createElement('a'), { href: url, download: link.name })
      document.body.append(anchor)
      anchor.click()
      anchor.remove()
      saved.value = [...saved.value, id]
    } else if (await telegram.downloadFile(url, link.name)) {
      saved.value = [...saved.value, id]
      telegram.haptic('success')
    }
    ws.loadAccount().catch(() => {})
  } catch (e) {
    error.value = ieltsError(e, t('genericError'))
  } finally {
    saving.value = ''
  }
}
const label = (item: IeltsItem) =>
  [item.label, t('ieltsBand', { band: item.band }), item.topic].filter(Boolean).join(' · ')
</script>

<template>
  <div class="ielts-page ielts-library" data-testid="ielts-library">
    <div class="page-heading">
      <div>
        <NuxtLink v-if="!tg" :to="path('/app/ielts')" class="back-link"
          ><AppIcon name="back" :size="16" />{{ t('ieltsMenu') }}</NuxtLink
        >
        <h1>{{ t('ieltsLibrary') }} · {{ t(`ieltsSkill_${skill}`) }}</h1>
        <p>{{ t('ieltsLibraryLead') }}</p>
      </div>
    </div>
    <WeeklyLine kind="file" />
    <ErrorBanner v-if="error" :message="error" />
    <p v-if="!loading && !items.length && !error" class="panel ielts-empty">{{ t('ieltsListEmpty') }}</p>
    <ul class="ielts-items">
      <li
        v-for="item in items"
        :key="item.slug"
        class="panel ielts-item"
        :data-testid="`ielts-item-${item.slug}`"
      >
        <div class="ielts-item-text">
          <strong>{{ item.title }}</strong>
          <small>{{ label(item) }}</small>
        </div>
        <div class="ielts-item-actions">
          <template
            v-for="part in item.has_key ? (['sheet', 'key'] as const) : (['sheet'] as const)"
            :key="part"
          >
            <button
              class="button secondary small"
              type="button"
              :disabled="!!saving"
              :data-testid="`ielts-get-${item.slug}-${part}`"
              @click="save(item, part)"
            >
              <AppIcon
                :name="
                  saved.includes(`${item.slug}/${part}`)
                    ? 'check'
                    : saving === `${item.slug}/${part}`
                      ? 'loader'
                      : 'download'
                "
                :class="{ spin: saving === `${item.slug}/${part}` }"
                :size="16"
              />{{ t(part === 'sheet' ? 'ieltsGetPdf' : 'ieltsGetKey') }}
            </button>
          </template>
          <NuxtLink
            v-if="item.task"
            :to="path(`/app/ielts/writing?item=${encodeURIComponent(item.slug)}`)"
            class="button quiet small"
            :data-testid="`ielts-check-${item.slug}`"
            ><AppIcon name="edit" :size="16" />{{ t('ieltsCheckOnItem') }}</NuxtLink
          >
        </div>
      </li>
    </ul>
    <div v-if="loading" class="loading-state"><AppIcon name="loader" class="spin" :size="22" /></div>
    <button v-else-if="more" class="button secondary ielts-more" type="button" @click="load">
      {{ t('ieltsMore') }}
    </button>
  </div>
</template>
