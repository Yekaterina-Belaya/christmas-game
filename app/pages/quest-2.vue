<script setup lang="ts">
import QuestCookiesGame from '~/components/quest/QuestCookiesGame.vue'
import { useGameLayout } from '~/composables/useGameLayout'
import { useGameState } from '~/composables/useGameState'

definePageMeta({ layout: 'game' })
const QUEST_ID = 2

/* ---------- Перенаправление ---------- */

const router = useRouter()
const { quests } = useQuestsConfig()

const nextRoute = computed(() => {
  const sorted = [...quests].sort((a, b) => a.id - b.id)
  const next = sorted.find((q) => q.id > QUEST_ID)
  return next?.route ?? '/'
})

const { fulfillQuest } = useGameState()

const popupVisible = ref(false)
const popupVariant = ref<'success' | 'fail'>('fail')
const popupTitle = ref('')
const popupSubtitle = ref('')

const questCompleted = ref(false)

/* Прогресс для layout: текущие печеньки / цель */
const cookies = ref(0)
const TARGET = 100

/* Контракт с layout */
useGameLayout({
  progressCurrent: cookies,
  progressTotal: ref(TARGET),
  questTitle: 'Печеньки в банке',
  questHint:
    'Соберите минимум 30 печенек за 5 минут. Двигайте курсор влево-вправо, чтобы управлять банкой.',
})

function handleFinish(payload: { success: boolean; cookies: number }) {
  if (payload.success) {
    popupVariant.value = 'success'
    popupTitle.value = 'Успех!'
    popupSubtitle.value = `Собрано ${payload.cookies} печенек. Квест выполнен!`
    if (!questCompleted.value) {
      questCompleted.value = true
      fulfillQuest(1, 100)
    }
  } else {
    popupVariant.value = 'fail'
    popupTitle.value = 'Попробуйте ещё раз'
    popupSubtitle.value = `Собрано ${payload.cookies} из ${TARGET} печенек`
  }
  popupVisible.value = true
}

function handlePopupClose() {
  popupVisible.value = false

  if (popupVariant.value === 'success') {
    // Успех — переходим к следующему квесту (или на главную)
    router.push(nextRoute.value)
    return
  }

  // Провал — рестарт текущего блока
}

function handlePopupRetry() {
  popupVisible.value = false
  // «Переиграть» показывается только при провале
}

const gameRef = ref<InstanceType<typeof QuestCookiesGame> | null>(null)
</script>

<template>
  <div class="quest__frame">
    <QuestCookiesGame
      ref="gameRef"
      @finish="handleFinish"
      @cookies-change="(v: number) => (cookies = v)"
    />

    <QuestResultPopup
      :visible="popupVisible"
      :variant="popupVariant"
      :title="popupTitle"
      :subtitle="popupSubtitle"
      @close="handlePopupClose"
      @retry="handlePopupRetry"
    />
  </div>
</template>

<style scoped>
.quest__frame {
  height: 100vh;
  width: 100vw;
  background-image: url('/images/cookies-bg.jpg');
  background-repeat: no-repeat;
  background-size: cover;
}
</style>
