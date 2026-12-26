<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    /** Длительность фейковой загрузки в мс */
    duration?: number
    /** Текст под прогрессбаром */
    text?: string
    /** Куда перейти по завершении (если задано) */
    redirectTo?: string
  }>(),
  {
    duration: 3000,
    text: 'Загрузка...',
    redirectTo: '',
  },
)

const router = useRouter()

const progress = ref(0)
let rafId = 0
let startAt = 0

/* ---------- Фейковая загрузка: easeOutCubic, чтобы «тормозила» к концу ---------- */
function tick(now: number) {
  if (!startAt) startAt = now
  const elapsed = now - startAt
  const t = Math.min(1, elapsed / props.duration)

  // easeOutCubic: быстрый старт, плавное замедление к 100%
  const eased = 1 - Math.pow(1 - t, 3)
  progress.value = Math.round(eased * 100)

  if (t < 1) {
    rafId = requestAnimationFrame(tick)
  } else {
    progress.value = 100
    if (props.redirectTo) {
      router.push(props.redirectTo)
    }
  }
}

onMounted(() => {
  rafId = requestAnimationFrame(tick)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(rafId)
})
</script>

<template>
  <div class="loading-layout">
    <!-- Фоновая картинка: положите файл в /public/images/loading-bg.jpg -->
    <div class="loading-layout__bg" />

    <div class="loading-layout__content">
      <div class="loading-layout__title">{{ text }}</div>

      <div class="loading-layout__bar">
        <div class="loading-layout__fill" :style="{ width: `${progress}%` }" />
      </div>

      <div class="loading-layout__percent">{{ progress }}%</div>
    </div>
  </div>
</template>

<style scoped>
.loading-layout {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: #0f1f33; /* fallback, если картинка не загрузилась */
}

.loading-layout__bg {
  position: absolute;
  inset: 0;
  background-image: url('/images/loading-bg.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  /* лёгкое затемнение, чтобы текст читался */
  filter: brightness(0.7);
  transform: scale(1.03); /* убирает белую кромку при рендере */
}

.loading-layout__content {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 640px;
  padding: 0 32px;
  text-align: center;
  color: #fff;
}

.loading-layout__title {
  font-size: 28px;
  font-weight: 800;
  letter-spacing: 0.5px;
  margin-bottom: 24px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
}

.loading-layout__bar {
  height: 22px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.25);
  overflow: hidden;
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.35);
}

.loading-layout__fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #b39048, #7dff9b);
  transition: width 0.1s linear;
  box-shadow: 0 0 14px rgba(125, 255, 155, 0.6);
}

.loading-layout__percent {
  margin-top: 12px;
  font-size: 18px;
  font-weight: 700;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);
  opacity: 0.9;
}
</style>
