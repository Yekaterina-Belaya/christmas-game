<script setup lang="ts">
import type { Asset } from '~/composables/useAssets'

const props = defineProps<{
  asset: Asset
  owned: boolean
  affordable: boolean
}>()

const emit = defineEmits<{
  buy: [asset: Asset]
}>()

const showError = ref(false)
function onBuy() {
  if (props.owned) return
  if (!props.affordable) {
    showError.value = true
    setTimeout(() => (showError.value = false), 1200)
    return
  }
  emit('buy', props.asset)
}
</script>

<template>
  <div class="asset-card" :class="{ 'asset-card--owned': owned }">
    <div class="asset-card__icon">{{ asset.icon }}</div>
    <div class="asset-card__name">{{ asset.name }}</div>

    <div class="asset-card__footer">
      <span
        v-if="!owned"
        class="asset-card__price"
        :class="{ 'asset-card__price--no': !affordable }"
      >
        🪙 {{ asset.price }}
      </span>
      <span v-else class="asset-card__owned-badge">✅ Куплено</span>

      <button
        v-if="!owned"
        class="asset-card__btn"
        :class="{ 'asset-card__btn--error': showError }"
        @click="onBuy"
      >
        {{ showError ? 'Не хватает' : 'Купить' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.asset-card {
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
  border: 3px solid transparent;
  transition:
    transform 0.12s,
    border-color 0.15s;
}
.asset-card:hover {
  transform: translateY(-2px);
}
.asset-card--owned {
  border-color: #b39048;
}

.asset-card__icon {
  font-size: 64px;
  text-align: center;
  margin-bottom: 10px;
  line-height: 1;
}
.asset-card__name {
  font-size: 16px;
  font-weight: 700;
  color: #2a2a2a;
  text-align: center;
  margin-bottom: 12px;
  min-height: 40px;
}
.asset-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: auto;
}
.asset-card__price {
  font-size: 18px;
  font-weight: 800;
  color: #b8860b;
}
.asset-card__price--no {
  color: #d64545;
}
.asset-card__owned-badge {
  font-size: 14px;
  font-weight: 700;
  color: #b39048;
}
.asset-card__btn {
  padding: 8px 16px;
  border-radius: 10px;
  border: none;
  background: #b39048;
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.15s;
}
.asset-card__btn:hover {
  background: #b39048;
}
.asset-card__btn--error {
  background: #d64545;
}
</style>
