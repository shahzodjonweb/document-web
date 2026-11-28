<script setup lang="ts">
import { categoryLook, type StudioCategory } from '../../composables/useStudioCategories'
/**
 * Home's card for a service that opens with a list (AI PDF, AI Slides): its name, a line
 * asking which kind, and the kinds themselves, each a link straight to its place on Create
 * (a category to its screen, a group to its list, Boshqa to the description). The owner's,
 * 2026-11-28: the service shown as a category, not as one item. Until the list is in,
 * `nodes` is null and the kinds are held as placeholders, so the card keeps its size.
 */
const props = defineProps<{ featureId: string; title: string; lead: string; nodes: StudioCategory[] | null }>()
const { path } = useLocale()
const create = (query = '') => path(`/app/create?feature=${encodeURIComponent(props.featureId)}${query}`)
function link(node: StudioCategory) {
  if (node.kind === 'group') return create(`&group=${encodeURIComponent(node.id)}`)
  if (node.kind === 'other') return create('&other=1')
  return create(`&category=${encodeURIComponent(node.id)}`)
}
</script>
<template>
  <section class="ai-category panel" :data-testid="`home-categories-${featureId}`">
    <NuxtLink :to="create()" class="ai-category-head"
      ><span class="tool-icon ai"><AppIcon name="sparkle" :size="22" /></span
      ><span class="ai-shortcut-copy"
        ><strong>{{ title }}</strong><span>{{ lead }}</span></span
      ><AppIcon class="tool-arrow" name="right" :size="18"
    /></NuxtLink>
    <nav v-if="nodes" class="ai-category-grid" :aria-label="title">
      <NuxtLink
        v-for="node in nodes"
        :key="node.id"
        :to="link(node)"
        class="ai-category-item"
        :data-testid="`home-category-${node.id}`"
        :data-kind="node.kind"
        ><span class="category-tile" :data-tone="categoryLook(node).tone"
          ><AppIcon :name="categoryLook(node).icon" :size="16" /></span
        ><span class="ai-category-label">{{ node.label }}</span></NuxtLink
      >
    </nav>
    <div v-else class="ai-category-grid" aria-hidden="true">
      <span v-for="index in 8" :key="index" class="ai-category-item placeholder" />
    </div>
  </section>
</template>
