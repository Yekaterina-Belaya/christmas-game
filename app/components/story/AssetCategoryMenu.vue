<script setup lang="ts">
import type { AssetCategory, CategoryMeta } from '~/composables/useAssets'

const props = withDefaults(
  defineProps<{
    categories: CategoryMeta[]
    modelValue: AssetCategory
    orientation?: 'horizontal' | 'vertical'
  }>(),
  { orientation: 'horizontal' },
)

const emit = defineEmits<{
  'update:modelValue': [value: AssetCategory]
}>()

function select(key: AssetCategory) {
  emit('update:modelValue', key)
}
</script>

<template>
  <nav class="cat-menu" :class="`cat-menu--${props.orientation}`">
    <button
      v-for="cat in props.categories"
      :key="cat.key"
      class="cat-menu__item"
      :class="{ 'cat-menu__item--active': props.modelValue === cat.key }"
      :title="cat.label"
      @click="select(cat.key)"
    >
      <span class="cat-menu__icon">{{ cat.icon }}</span>
      <span v-if="props.orientation === 'vertical'" class="cat-menu__label">
        {{ cat.label }}
      </span>
    </button>
  </nav>
</template>

<style scoped>
.cat-menu {
  display: flex;
  gap: 10px;
}
.cat-menu--horizontal {
  flex-direction: row;
  overflow-x: auto;
  padding-bottom: 6px;
}
.cat-menu--vertical {
  flex-direction: column;
  overflow-y: auto;
  padding-right: 6px;
}

.cat-menu__item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 12px;
  border: 2px solid transparent;
  background: rgba(255, 255, 255, 0.85);
  color: #1b3a5c;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition:
    background 0.15s,
    border-color 0.15s,
    transform 0.12s;
}
.cat-menu__item:hover {
  background: #fff;
  transform: translateY(-1px);
}
.cat-menu__item--active {
  border-color: #b39048;
  background: #eaf9ef;
}
.cat-menu__icon {
  font-size: 22px;
}
.cat-menu__label {
  font-size: 14px;
}

.cat-menu--vertical .cat-menu__item {
  justify-content: flex-start;
  width: 100%;
}
</style>
