<!-- app/pages/quest-4.vue -->
<script setup lang="ts">
import { useGameLayout } from '~/composables/useGameLayout'
import { useGameState } from '~/composables/useGameState'
import type { GeoAnswer } from '~/data/quiz'
import { GEO_QUESTIONS } from '~/data/results'

const QUEST_ID = 4
const REWARD_PER_CORRECT = 10
const ANSWER_HIGHLIGHT_MS = 900

const { fulfillQuest } = useGameState()
const router = useRouter()
const { quests } = useQuestsConfig()

const nextRoute = computed(() => {
  const sorted = [...quests].sort((a, b) => a.id - b.id)
  const next = sorted.find((q) => q.id > QUEST_ID)
  return next?.route ?? '/'
})

/* ---------- Состояние ---------- */
const currentIndex = ref(0)
const currentQuestion = computed(() => GEO_QUESTIONS[currentIndex.value] ?? null)

const correctCount = ref(0)
const answeredCount = ref(0)
const finished = ref(false)

const highlightedAnswer = ref<number | null>(null)
const highlightedIsCorrect = ref(false)
const inputLocked = ref(false)

const popupVisible = ref(false)
const popupVariant = ref<'success' | 'fail'>('success')
const popupTitle = ref('')
const popupSubtitle = ref('')

/* ---------- Ответ ---------- */
function answer(choice: GeoAnswer, index: number) {
  if (finished.value || inputLocked.value || !currentQuestion.value) return

  inputLocked.value = true
  highlightedAnswer.value = index
  highlightedIsCorrect.value = choice.isCorrect

  answeredCount.value++
  if (choice.isCorrect) correctCount.value++

  setTimeout(() => {
    highlightedAnswer.value = null
    inputLocked.value = false
    nextQuestion()
  }, ANSWER_HIGHLIGHT_MS)
}

function nextQuestion() {
  if (currentIndex.value + 1 >= GEO_QUESTIONS.length) {
    finishGame()
    return
  }
  currentIndex.value++
}

/* ---------- Финал ---------- */
function finishGame() {
  if (finished.value) return
  finished.value = true

  if (correctCount.value >= 1) {
    popupVariant.value = 'success'
    popupTitle.value = 'Успех!'
    popupSubtitle.value = `Угадано стран: ${correctCount.value} из ${GEO_QUESTIONS.length}. Квест выполнен!`
    fulfillQuest(QUEST_ID, correctCount.value * REWARD_PER_CORRECT)
  } else {
    popupVariant.value = 'fail'
    popupTitle.value = 'Попробуйте ещё раз'
    popupSubtitle.value = 'Нужно угадать хотя бы одну страну.'
  }

  popupVisible.value = true
}

function restartGame() {
  currentIndex.value = 0
  correctCount.value = 0
  answeredCount.value = 0
  highlightedAnswer.value = null
  inputLocked.value = false
  finished.value = false
}

function handlePopupClose() {
  popupVisible.value = false
  if (popupVariant.value === 'success') {
    router.push(nextRoute.value)
    return
  }
  restartGame()
}

function handlePopupRetry() {
  popupVisible.value = false
  restartGame()
}

/* ---------- Контракт с layout ---------- */
useGameLayout({
  progressCurrent: answeredCount,
  progressTotal: ref(GEO_QUESTIONS.length),
  questTitle: 'Геогессер',
  questHint:
    'Рассмотрите панораму и угадайте страну или город. Достаточно угадать хотя бы одну локацию — за каждую угаданную начисляется по 10 монет.',
})
</script>

<template>
  <div class="quest__page">
    <div class="geo">
      <div class="geo__task">Угадайте страну</div>

      <div class="geo__frame">
        <iframe
          v-if="currentQuestion"
          :key="currentQuestion.id"
          :src="currentQuestion.embedUrl"
          class="geo__iframe"
          allowfullscreen
          allow="
            accelerometer;
            autoplay;
            clipboard-write;
            encrypted-media;
            gyroscope;
            picture-in-picture;
          "
          referrerpolicy="no-referrer-when-downgrade"
        />
      </div>

      <div class="geo__counter">Локация {{ currentIndex + 1 }} / {{ GEO_QUESTIONS.length }}</div>

      <div class="geo__answers">
        <button
          v-for="(ans, i) in currentQuestion?.answers ?? []"
          :key="i"
          class="geo__answer"
          :class="{
            'geo__answer--correct': highlightedAnswer === i && highlightedIsCorrect,
            'geo__answer--wrong': highlightedAnswer === i && !highlightedIsCorrect,
          }"
          :disabled="finished || inputLocked"
          @click="answer(ans, i)"
        >
          <span class="geo__answer-letter">{{ String.fromCharCode(65 + i) }}</span>
          <span class="geo__answer-text">{{ ans.text }}</span>
        </button>
      </div>

      <QuestResultPopup
        :visible="popupVisible"
        :variant="popupVariant"
        :title="popupTitle"
        :subtitle="popupSubtitle"
        @close="handlePopupClose"
        @retry="handlePopupRetry"
      />
    </div>
  </div>
</template>

<style scoped>
.quest__page {
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.geo {
  width: 100%;
  max-width: 1100px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.geo__task {
  text-align: center;
  font-size: 28px;
  font-weight: 900;
  color: #b39048;
}

.geo__frame {
  width: 100%;
  height: 52vh;
  min-height: 320px;
  border-radius: 20px;
  overflow: hidden;
  background: #0f1f33;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
  border: 4px solid rgba(245, 236, 215, 0.9);
}

.geo__iframe {
  width: 100%;
  height: 100%;
  border: none;
  display: block;
}

.geo__counter {
  text-align: center;
  font-size: 15px;
  font-weight: 700;
  color: #6a5420;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.geo__answers {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.geo__answer {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 20px;
  border-radius: 14px;
  border: 2px solid #d8c9a3;
  background: #fbfaf3;
  color: #2a2a2a;
  font-size: 18px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  transition:
    transform 0.12s,
    border-color 0.15s,
    background 0.15s;
}
.geo__answer:hover:not(:disabled) {
  border-color: #b39048;
  background: #f5ecd7;
  transform: translateY(-2px);
}
.geo__answer:disabled {
  cursor: not-allowed;
}

.geo__answer-letter {
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #d8c9a3;
  color: #6a5420;
  font-size: 16px;
  font-weight: 800;
}

.geo__answer-text {
  flex: 1;
}

.geo__answer--correct {
  border-color: #5fb348;
  background: #eaf9ef;
}
.geo__answer--correct .geo__answer-letter {
  background: #5fb348;
  color: #fff;
}

.geo__answer--wrong {
  border-color: #d64545;
  background: #fdeaea;
}
.geo__answer--wrong .geo__answer-letter {
  background: #d64545;
  color: #fff;
}
</style>
