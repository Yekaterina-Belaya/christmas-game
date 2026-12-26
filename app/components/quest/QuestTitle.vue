<!-- components/QuestTitle.vue -->
<script setup lang="ts">
defineProps<{
  title: string
  hint: string
}>()

const hovered = ref(false)
</script>

<template>
  <div class="quest-title" @mouseenter="hovered = true" @mouseleave="hovered = false">
    <span class="quest-title__text">{{ title }}</span>
    <span class="quest-title__q">?</span>

    <Transition name="tip">
      <div v-if="hovered" class="quest-title__tooltip">
        {{ hint }}
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.quest-title {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #fff;
  font-size: 22px;
  font-weight: 800;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
  cursor: help;
}
.quest-title__q {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  color: #1b3a5c;
  font-size: 14px;
  font-weight: 900;
  transform: translateY(-6px);
}
.quest-title__tooltip {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 280px;
  padding: 12px 16px;
  border-radius: 12px;
  background: rgba(0, 0, 0, 0.85);
  color: #fff;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.4;
  text-shadow: none;
  z-index: 20;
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
