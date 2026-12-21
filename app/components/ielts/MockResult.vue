<script setup lang="ts">
/**
 * A marked mock exam: a band for each skill taken, Reading by question type and question
 * by question (the answer given, the key, why), each Writing task's band with what to fix,
 * and the result PDF (its marking job's file: a link in a browser, saved by Telegram in the
 * Mini App, as an essay check's report is in Result.vue).
 */
import { ieltsBand, ieltsError, ieltsMarks, ieltsShort, type IeltsMock } from '../../composables/useIelts'

const props = defineProps<{ mock: IeltsMock }>()
const { t, path, date } = useLocale()
const ws = useWorkspace()
const telegram = useTelegramApp()
const tg = telegram.isMiniApp

const result = computed(() => props.mock.result!)
const reading = computed(() => result.value.reading)
const writing = computed(() => result.value.writing)
const parts = computed(() => {
  const review = reading.value?.review || []
  return [...new Set(review.map((row) => row.passage))].map((passage) => ({
    passage,
    rows: review.filter((row) => row.passage === passage),
  }))
})
const marks = (task: NonNullable<typeof writing.value>['tasks'][number]) =>
  task.feedback ? ieltsMarks(task.essay, task.feedback.criteria as any) : [{ text: task.essay }]

const job = ref<any>(null)
const error = ref('')
onMounted(async () => {
  if (props.mock.job_id)
    job.value = await ws.api(`/jobs/${encodeURIComponent(props.mock.job_id)}`).catch(() => null)
})
const pdf = computed(() =>
  (job.value?.artifacts || []).find((artifact: any) => artifact.mime_type === 'application/pdf'),
)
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
telegram.usePrimaryAction('ielts-mock-result', () =>
  tg.value && pdf.value && telegram.canDownload.value
    ? { text: t(saved.value ? 'ieltsSaved' : 'ieltsSavePdf'), busy: saving.value, onPress: savePdf }
    : null,
)

const deleting = ref(false)
async function remove() {
  if (deleting.value || !(await telegram.confirm(t('ieltsMockDeleteConfirm')))) return
  deleting.value = true
  try {
    await ws.api(`/ielts/mocks/${props.mock.id}`, { method: 'DELETE' })
    await navigateTo(path('/app/ielts/mock'))
  } catch (e) {
    error.value = ieltsError(e, t('genericError'))
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <div class="ielts-mock-result" data-testid="ielts-mock-result">
    <ErrorBanner v-if="error" :message="error" />
    <section class="panel ielts-mock-bands">
      <p class="field-hint">{{ date(mock.finished_at || mock.created_at) }}</p>
      <div class="ielts-mock-skills">
        <div class="ielts-mock-skill" data-testid="ielts-mock-reading-band">
          <span>Reading</span>
          <strong class="num">{{ reading ? ieltsBand(reading.band) : '–' }}</strong>
          <small>{{
            reading
              ? t('ieltsMockRight', { right: reading.raw, total: reading.total })
              : t('ieltsMockNotTaken')
          }}</small>
        </div>
        <div class="ielts-mock-skill" data-testid="ielts-mock-writing-band">
          <span>Writing</span>
          <strong class="num">{{ writing ? ieltsBand(writing.band) : '–' }}</strong>
          <small>{{
            writing
              ? writing.tasks
                  .map((task) => `${task.key === 'task1' ? 'Task 1' : 'Task 2'} ${ieltsBand(task.overall)}`)
                  .join(' · ')
              : t('ieltsMockNotTaken')
          }}</small>
        </div>
        <div class="ielts-mock-skill ielts-mock-skill-off">
          <span>Listening · Speaking</span>
          <small>{{ t('ieltsMockNotInShort') }}</small>
        </div>
      </div>
      <p class="field-hint">{{ t('ieltsMockEstimate') }}</p>
    </section>

    <section v-if="pdf" class="panel ielts-pdf">
      <AppIcon name="file" :size="20" /><span>{{ t('ieltsMockPdf') }}</span>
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
        data-testid="ielts-mock-pdf"
        ><AppIcon name="download" :size="16" />{{ t('ieltsDownloadPdf') }}</a
      >
    </section>

    <section v-if="reading" class="panel ielts-block" data-testid="ielts-mock-by-type">
      <h2>Reading</h2>
      <table class="ielts-mock-types">
        <thead>
          <tr>
            <th scope="col">{{ t('ieltsMockType') }}</th>
            <th scope="col">{{ t('ieltsMockRightShort') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in reading.by_type" :key="row.type">
            <th scope="row">{{ t(`ieltsType_${row.type}`) }}</th>
            <td class="num">{{ row.right }} / {{ row.total }}</td>
          </tr>
        </tbody>
      </table>
      <details v-for="group in parts" :key="group.passage" class="ielts-mock-review">
        <summary>
          {{ t('ieltsMockPart', { part: group.passage }) }} ·
          <span class="num"
            >{{ group.rows.filter((row) => row.right).length }} / {{ group.rows.length }}</span
          >
        </summary>
        <ol class="ielts-mock-answers">
          <li
            v-for="row in group.rows"
            :key="row.number"
            :class="row.right ? 'ielts-mock-right' : 'ielts-mock-wrong'"
            :data-testid="`ielts-review-${row.number}`"
          >
            <span class="ielts-mock-number num">{{ row.number }}</span>
            <div>
              <p lang="en">{{ row.text }}</p>
              <p class="ielts-mock-given">
                <AppIcon :name="row.right ? 'check' : 'x'" :size="15" />
                <span lang="en">{{ row.given || t('ieltsMockNoAnswer') }}</span>
                <template v-if="!row.right">
                  · {{ t('ieltsMockKey') }} <strong lang="en">{{ row.key }}</strong></template
                >
              </p>
              <small v-if="row.explanation" lang="en">{{ row.explanation }}</small>
            </div>
          </li>
        </ol>
      </details>
    </section>

    <template v-if="writing">
      <section
        v-for="task in writing.tasks"
        :key="task.key"
        class="panel ielts-block ielts-mock-written"
        :data-testid="`ielts-mock-result-${task.key}`"
      >
        <h2>
          {{ task.label }} · <span class="num">{{ ieltsBand(task.overall) }}</span>
        </h2>
        <p v-if="!task.feedback" class="field-hint">
          {{ task.words ? t('ieltsMockTooShort', { words: task.words }) : t('ieltsMockEmpty') }}
        </p>
        <template v-else>
          <ul class="ielts-mock-criteria">
            <li v-for="criterion in task.feedback.criteria" :key="criterion.key">
              <strong
                >{{ ieltsShort(criterion.key, task.task) }}
                <span class="num">{{ criterion.band }}</span></strong
              >
              <span>{{ criterion.reasons.join(' ') }}</span>
            </li>
          </ul>
          <template v-if="task.feedback.fix_first.length">
            <h3>{{ t('ieltsFixFirst') }}</h3>
            <ol>
              <li v-for="line in task.feedback.fix_first" :key="line">{{ line }}</li>
            </ol>
          </template>
          <p v-if="task.feedback.summary">{{ task.feedback.summary }}</p>
        </template>
        <details v-if="task.essay" class="ielts-mock-essay">
          <summary>{{ t('ieltsMockYourEssay') }}</summary>
          <p class="ielts-question-text" lang="en">{{ task.question }}</p>
          <p class="ielts-essay-marked" lang="en">
            <template v-for="(mark, index) in marks(task)" :key="index"
              ><mark v-if="mark.n" :data-criterion="mark.criterion">{{ mark.text }}</mark
              ><template v-else>{{ mark.text }}</template></template
            >
          </p>
        </details>
      </section>
    </template>

    <div class="ielts-actions ielts-next">
      <NuxtLink :to="path('/app/ielts/mock')" class="button primary" data-testid="ielts-mock-new"
        ><AppIcon name="clock" :size="16" />{{ t('ieltsMockNew') }}</NuxtLink
      >
      <NuxtLink :to="path('/app/ielts')" class="button quiet">{{ t('ieltsMenu') }}</NuxtLink>
    </div>
    <button class="button quiet small ielts-forget" type="button" :disabled="deleting" @click="remove">
      <AppIcon name="trash" :size="16" />{{ t('ieltsMockDelete') }}
    </button>
  </div>
</template>
