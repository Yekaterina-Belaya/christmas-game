<!-- components/ShopModal.vue -->
<script setup lang="ts">
import { useAssets, type Asset, type AssetCategory } from '~/composables/useAssets'
import { useGameState } from '~/composables/useGameState'
import AssetCard from './AssetCard.vue'
import AssetCategoryMenu from './AssetCategoryMenu.vue'

const props = defineProps<{ visible: boolean }>()
const emit = defineEmits<{ close: [] }>()

const { coinsEarned } = useGameState()
const { categories, getByCategory, isOwned, canAfford, buy } = useAssets()

const activeCategory = ref<AssetCategory>('hat')
const page = ref(0)
const PAGE_SIZE = 9

const categoryAssets = computed(() => getByCategory(activeCategory.value))
const totalPages = computed(() => Math.max(1, Math.ceil(categoryAssets.value.length / PAGE_SIZE)))
const pageAssets = computed(() => {
  const start = page.value * PAGE_SIZE
  return categoryAssets.value.slice(start, start + PAGE_SIZE)
})

watch(activeCategory, () => {
  page.value = 0
})

function prevPage() {
  if (page.value > 0) page.value--
}
function nextPage() {
  if (page.value < totalPages.value - 1) page.value++
}

function onBuy(asset: Asset) {
  buy(asset)
}
</script>

<template>
  <Transition name="modal">
    <div v-if="props.visible" class="shop-overlay" @click.self="emit('close')">
      <div class="shop">
        <button class="shop__close" @click="emit('close')">✕</button>

        <div class="shop__balance">
          Баланс: <b>🪙 {{ coinsEarned }}</b>
        </div>

        <AssetCategoryMenu
          v-model="activeCategory"
          :categories="categories"
          orientation="horizontal"
        />

        <div class="shop__grid">
          <AssetCard
            v-for="asset in pageAssets"
            :key="asset.id"
            :asset="asset"
            :owned="isOwned(asset.id)"
            :affordable="canAfford(asset)"
            @buy="onBuy"
          />
        </div>

        <div class="shop__pagination">
          <button class="shop__arrow" :disabled="page === 0" @click="prevPage">◀</button>
          <span class="shop__page">{{ page + 1 }} / {{ totalPages }}</span>
          <button class="shop__arrow" :disabled="page >= totalPages - 1" @click="nextPage">
            ▶
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.shop-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.shop {
  position: relative;
  width: min(1100px, 92vw);
  max-height: 90vh;
  overflow-y: auto;
  background: #f5ecd7;
  border-radius: 24px;
  padding: 32px 36px;
  color: #2a2a2a;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
}

.shop__close {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: rgba(0, 0, 0, 0.08);
  font-size: 18px;
  cursor: pointer;
}

.shop__balance {
  text-align: center;
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 20px;
}
.shop__balance b {
  color: #b8860b;
}

.shop__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin: 20px 0;
}

.shop__pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
}
.shop__arrow {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: none;
  background: #fff;
  font-size: 20px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.15);
}
.shop__arrow:disabled {
  opacity: 0.4;
  cursor: default;
}
.shop__page {
  font-size: 18px;
  font-weight: 700;
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
