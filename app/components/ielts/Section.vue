<script setup lang="ts">
/**
 * Every /app/ielts… address: whether IELTS is shown to this account (GET /ielts/config)
 * is read once here, so no screen of it asks the rest of the API before that is known.
 * /app/ielts is the hub, /writing the essay check, /writing/<id> one check's result,
 * /mock the mock exams, /mock/<id> one mock, and /library/<skill> the practice library.
 */
import type { IeltsSkill } from '../../composables/useIelts'

const props = defineProps<{ view: string }>()
const { t, path } = useLocale()
const ielts = useIelts()
const rest = computed(() => props.view.slice('/app/ielts'.length))
const UUID = /^\/writing\/([0-9a-f-]{36})$/
const SKILL = /^\/library\/(reading|writing|speaking|vocabulary)$/
const MOCK = /^\/mock\/([0-9a-f-]{36})$/
const mockId = computed(() => rest.value.match(MOCK)?.[1] || '')
const attemptId = computed(() => rest.value.match(UUID)?.[1] || '')
const skill = computed(() => (rest.value.match(SKILL)?.[1] || '') as IeltsSkill | '')
onMounted(() => ielts.load())
</script>

<template>
  <div v-if="ielts.failed.value" class="ielts-page" data-testid="ielts-load-failed">
    <ErrorBanner :message="t('ieltsLoadError')" />
    <button class="button secondary small" type="button" @click="ielts.load(true)">
      <AppIcon name="rotate" :size="16" />{{ t('retry') }}
    </button>
  </div>
  <div v-else-if="!ielts.loaded.value" class="loading-state">
    <AppIcon name="loader" class="spin" :size="28" />{{ t('loading') }}
  </div>
  <div
    v-else-if="!ielts.available.value"
    class="empty-state panel ielts-closed"
    data-testid="ielts-unavailable"
  >
    <AppIcon name="graduation" :size="28" />
    <p>{{ t('ieltsUnavailable') }}</p>
    <NuxtLink :to="path('/app')" class="button secondary small">{{ t('navHome') }}</NuxtLink>
  </div>
  <IeltsHub v-else-if="rest === ''" />
  <IeltsWriting v-else-if="rest === '/writing'" />
  <IeltsResult v-else-if="attemptId" :key="attemptId" :attempt-id="attemptId" />
  <IeltsLibrary v-else-if="skill" :key="skill" :skill="skill" />
  <IeltsMockHome v-else-if="rest === '/mock'" />
  <IeltsMock v-else-if="mockId" :key="mockId" :mock-id="mockId" />
  <div v-else class="empty-state panel ielts-closed">
    <p>{{ t('ieltsPageGone') }}</p>
    <NuxtLink :to="path('/app/ielts')" class="button secondary small">{{ t('ieltsMenu') }}</NuxtLink>
  </div>
</template>
