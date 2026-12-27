<script setup lang="ts">
import { useGameState } from '~/composables/useGameState'
import { useQuestsConfig } from '~/composables/useQuestsConfig'

const router = useRouter()
const { fulfilledQuests } = useGameState()
const { quests } = useQuestsConfig()

/* ---------- Определение следующего квеста ---------- */
const sortedQuests = computed(() => [...quests].sort((a, b) => a.id - b.id))
const hasProgress = computed(() => fulfilledQuests.value.length > 0)
const nextQuest = computed(
  () => sortedQuests.value.find((q) => !fulfilledQuests.value.includes(q.id)) ?? null,
)
const allCompleted = computed(() => sortedQuests.value.length > 0 && nextQuest.value === null)
const mainButtonLabel = computed(() => {
  if (allCompleted.value) return 'Все квесты пройдены'
  return hasProgress.value ? 'Продолжить ➔' : 'Начать ➔'
})
const mainButtonDisabled = computed(() => allCompleted.value)

function onMainClick() {
  if (mainButtonDisabled.value) return
  const target = nextQuest.value ?? sortedQuests.value[0]
  if (!target) return
  router.push(target.route)
}

function onHistoryClick() {
  router.push('/history')
}

function onAdminClick() {
  router.push('/admin')
}
</script>

<template>
  <div class="home">
    <div class="home__bg" />

    <HomeHeader @history="onHistoryClick" />

    <main class="home__center">
      <button class="home__main-btn" :disabled="mainButtonDisabled" @click="onMainClick">
        {{ mainButtonLabel }}
      </button>
    </main>

    <footer class="home__bottom">
      <button class="home__admin-link" @click="onAdminClick">Режим админа</button>
    </footer>
  </div>
</template>

<style scoped>
.home {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  color: #fff;
}
.home__bg {
  position: absolute;
  inset: 0;
  background: url('/images/home-bg-2.png') center / cover no-repeat;
  background-color: #33230f;
  filter: brightness(0.75);
  transform: scale(1.03);
  z-index: 0;
}
.home__center {
  position: relative;
  z-index: 1;
  flex: 1;
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  padding: 28px 36px;
}
.home__main-btn {
  padding: 16px 48px;
  border-radius: 16px;
  border: none;
  background-color: #b39048;
  color: #fff;
  font-size: 28px;
  font-weight: 900;
  letter-spacing: 1px;
  cursor: pointer;
  box-shadow:
    0 12px 30px rgba(0, 0, 0, 0.4),
    0 6px 0 #8a6b2a;
  transition:
    transform 0.12s,
    box-shadow 0.12s,
    filter 0.15s;
}
.home__main-btn:hover:not(:disabled) {
  transform: translateY(-3px);
  filter: brightness(1.06);
}
.home__main-btn:disabled {
  background: #6b7a86;
  box-shadow:
    0 8px 20px rgba(0, 0, 0, 0.3),
    0 4px 0 #4a5560;
  cursor: not-allowed;
  font-size: 32px;
  padding: 28px 70px;
}
.home__bottom {
  position: relative;
  z-index: 1;
  padding: 24px 36px;
  flex-shrink: 0;
}
.home__admin-link {
  padding: 4px 2px;
  border: none;
  background: transparent;
  color: rgba(255, 255, 255, 0.75);
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 4px;
}
.home__admin-link:hover {
  color: #fff;
}
</style>
