<!-- components/story/AssetSlider.vue -->
<script setup lang="ts">
import type { Asset } from '~/composables/useAssets'

const props = withDefaults(
  defineProps<{
    assets: Asset[]
    ownedIds: number[]
    selectedId?: number | null
    pageSize?: number
    baseUrl?: string
  }>(),
  {
    pageSize: 3,
    selectedId: null,
    baseUrl: '/',
  },
)

const emit = defineEmits<{
  'update:selectedId': [id: number | null]
}>()

const page = ref(0)

const totalPages = computed(() => Math.max(1, Math.ceil(props.assets.length / props.pageSize)))

const visibleAssets = computed(() => {
  const start = page.value * props.pageSize
  return props.assets.slice(start, start + props.pageSize)
})

watch(
  () => props.assets,
  () => {
    page.value = 0
  },
)

function prev() {
  if (page.value > 0) page.value--
}
function next() {
  if (page.value < totalPages.value - 1) page.value++
}

function isOwned(id: number) {
  return props.ownedIds.includes(id)
}

function select(asset: Asset) {
  if (!isOwned(asset.id)) return
  emit('update:selectedId', asset.id === props.selectedId ? null : asset.id)
}

function assetUrl(path: string) {
  const clean = path.replace(/^\.\//, '')
  return `${props.baseUrl}${clean}`
}
</script>

<template>
  <div class="slider">
    <button class="slider__arrow" :disabled="page === 0" @click="prev">▲</button>

    <div class="slider__list">
      <button
        v-for="asset in visibleAssets"
        :key="asset.id"
        class="slider__item"
        :class="{
          'slider__item--locked': !isOwned(asset.id),
          'slider__item--selected': selectedId === asset.id,
        }"
        :disabled="!isOwned(asset.id)"
        :title="isOwned(asset.id) ? asset.name : 'Не разблокировано'"
        @click="select(asset)"
      >
        <img class="slider__icon" :src="assetUrl(asset.icon)" :alt="asset.name" />
        <span v-if="!isOwned(asset.id)" class="slider__lock">🔒</span>
      </button>
    </div>

    <button class="slider__arrow" :disabled="page >= totalPages - 1" @click="next">▼</button>

    <div class="slider__pages">{{ page + 1 }} / {{ totalPages }}</div>
  </div>
</template>

<style scoped>
.slider {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.slider__arrow {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.9);
  color: #1b3a5c;
  font-size: 18px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
}
.slider__arrow:disabled {
  opacity: 0.4;
  cursor: default;
}
.slider__arrow:hover:not(:disabled) {
  background: #fff;
}

.slider__list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.slider__item {
  position: relative;
  width: 72px;
  height: 72px;
  border-radius: 14px;
  border: 3px solid transparent;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.15);
  transition:
    transform 0.12s,
    border-color 0.15s;
  padding: 6px;
  overflow: hidden;
}
.slider__item:hover:not(:disabled) {
  transform: translateY(-2px);
}
.slider__item--selected {
  border-color: #3ba55d;
  background: #eaf9ef;
}
.slider__item--locked {
  filter: grayscale(1) brightness(0.8);
  cursor: not-allowed;
  opacity: 0.7;
}

.slider__icon {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  pointer-events: none;
}

.slider__lock {
  position: absolute;
  top: 4px;
  right: 4px;
  font-size: 14px;
}

.slider__pages {
  font-size: 13px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.85);
}
</style>
