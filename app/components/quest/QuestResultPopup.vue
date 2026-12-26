<script setup lang="ts">
const props = defineProps<{
  visible: boolean
  variant: 'success' | 'fail'
  title: string
  subtitle?: string
}>()

const emit = defineEmits<{
  (e: 'close' | 'retry'): void
}>()

const isSuccess = computed(() => props.variant === 'success')
</script>

<template>
  <Transition name="popup">
    <div v-if="visible" class="popup-overlay" @click.self="emit('close')">
      <div class="popup" :class="isSuccess ? 'popup--success' : 'popup--fail'">
        <button class="popup__close" @click="emit('close')" aria-label="Закрыть">✕</button>

        <div class="popup__icon">{{ isSuccess ? '🎉' : '😞' }}</div>
        <h2 class="popup__title">{{ title }}</h2>
        <p v-if="subtitle" class="popup__subtitle">{{ subtitle }}</p>

        <div class="popup__actions">
          <button v-if="!isSuccess" class="popup__btn popup__btn--primary" @click="emit('retry')">
            Переиграть
          </button>
          <button v-else class="popup__btn popup__btn--primary" @click="emit('close')">
            Продолжить
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.popup-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.popup {
  position: relative;
  min-width: 420px;
  max-width: 560px;
  padding: 40px 48px 36px;
  border-radius: 24px;
  text-align: center;
  background: #f5ecd7; /* бежевый */
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);
  border: 4px solid transparent;
}

.popup--success {
  border-color: #b39048; /* зелёный */
  color: #b39048;
}

.popup--fail {
  border-color: #d64545; /* красный */
  color: #8a2323;
}

.popup__close {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.08);
  font-size: 18px;
  cursor: pointer;
  color: inherit;
}
.popup__close:hover {
  background: rgba(0, 0, 0, 0.16);
}

.popup__icon {
  font-size: 56px;
  margin-bottom: 12px;
}
.popup__title {
  font-size: 32px;
  font-weight: 800;
  margin: 0 0 10px;
}
.popup__subtitle {
  font-size: 18px;
  opacity: 0.8;
  margin: 0 0 24px;
}

.popup__actions {
  display: flex;
  justify-content: center;
  gap: 12px;
}

.popup__btn {
  padding: 14px 32px;
  border-radius: 14px;
  border: none;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
}
.popup__btn--primary {
  background: #fff;
  color: inherit;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
.popup__btn--primary:hover {
  background: #faf6ec;
}

.popup-enter-active,
.popup-leave-active {
  transition: opacity 0.2s ease;
}
.popup-enter-from,
.popup-leave-to {
  opacity: 0;
}
</style>
