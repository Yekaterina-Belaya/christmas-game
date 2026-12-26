<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    current: number
    total: number
    label?: string
  }>(),
  { label: '' },
)

const percent = computed(() => {
  if (props.total <= 0) return 0
  return Math.min(100, Math.round((props.current / props.total) * 100))
})
</script>

<template>
  <div class="progress">
    <div class="progress__bar">
      <div class="progress__fill" :style="{ width: `${percent}%` }" />
    </div>
    <div class="progress__text">
      <span v-if="label" class="progress__label">{{ label }}</span>
      <span class="progress__nums">{{ current }} / {{ total }}</span>
      <span class="progress__percent">{{ percent }}%</span>
    </div>
  </div>
</template>

<style scoped>
.progress {
  width: 100%;
  max-width: 480px;
}
.progress__bar {
  height: 18px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.35);
  overflow: hidden;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.15);
}
.progress__fill {
  height: 100%;
  background: linear-gradient(90deg, #b39048, #7dff9b);
  border-radius: 999px;
  transition: width 0.3s ease;
}
.progress__text {
  display: flex;
  justify-content: space-between;
  margin-top: 6px;
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
}
.progress__label {
  opacity: 0.85;
}
</style>
