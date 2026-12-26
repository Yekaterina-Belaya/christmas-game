<!-- components/CharacterPanel.vue -->
<script setup lang="ts">
import type { BuffType } from './UI/BuffIcon.vue'

interface Character {
  id: number
  name: string
  avatar: string
  buffs: Partial<Record<BuffType, number>>
}

const props = withDefaults(
  defineProps<{
    activeId?: number
  }>(),
  { activeId: 1 },
)

const emit = defineEmits<{
  select: [id: number]
}>()

const characters: Character[] = [
  { id: 1, name: 'Снеговик', avatar: '⛄', buffs: { hat: 1, snowflake: 2, clover: 1 } },
  { id: 2, name: 'Эльф', avatar: '🧝', buffs: { ball: 1, cookie: 3 } },
  { id: 3, name: 'Олень', avatar: '🦌', buffs: {} },
]

const hoveredId = ref<number | null>(null)
</script>

<template>
  <div class="chars">
    <div
      v-for="ch in characters"
      :key="ch.id"
      class="chars__item"
      @mouseenter="hoveredId = ch.id"
      @mouseleave="hoveredId = null"
    >
      <button
        class="chars__btn"
        :class="{ 'chars__btn--active': props.activeId === ch.id }"
        @click="emit('select', ch.id)"
      >
        {{ ch.avatar }}
      </button>

      <Transition name="tip">
        <div v-if="hoveredId === ch.id" class="chars__tooltip">
          <div class="chars__name">{{ ch.name }}</div>
          <div v-if="Object.keys(ch.buffs).length === 0" class="chars__empty">Запасы пусты!</div>
          <div v-else class="chars__buffs">
            <BuffIcon
              v-for="(count, type) in ch.buffs"
              :key="type"
              :type="type as BuffType"
              :count="count as number"
            />
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.chars {
  display: flex;
  gap: 20px;
  align-items: flex-end;
}
.chars__item {
  position: relative;
}
.chars__btn {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  border: 4px solid rgba(255, 255, 255, 0.6);
  background: #fff;
  font-size: 38px;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
  transition: transform 0.15s;
}
.chars__btn:hover {
  transform: translateY(-4px);
}
.chars__btn--active {
  border-color: #b39048;
}

.chars__tooltip {
  position: absolute;
  bottom: calc(100% + 12px);
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 16px;
  border-radius: 14px;
  background: rgba(0, 0, 0, 0.88);
  color: #fff;
  white-space: nowrap;
  z-index: 40;
}
.chars__name {
  font-weight: 800;
  margin-bottom: 6px;
  text-align: center;
}
.chars__empty {
  font-size: 14px;
  opacity: 0.85;
}
.chars__buffs {
  display: flex;
  gap: 10px;
}
.tip-enter-active,
.tip-leave-active {
  transition: opacity 0.15s;
}
.tip-enter-from,
.tip-leave-to {
  opacity: 0;
}
</style>
