<!-- app/pages/quest-4.vue -->
<script setup lang="ts">
import { useGameLayout } from '~/composables/useGameLayout'
import { useGameState } from '~/composables/useGameState'
import type { MovieAnswer } from '~/data/quiz'
import { MOVIE_QUESTIONS } from '~/data/results'

const QUEST_ID = 4
const REWARD_PER_CORRECT = 10
const ANSWER_HIGHLIGHT_MS = 900
const REQUIRED_CORRECT = 5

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
const currentQuestion = computed(() => MOVIE_QUESTIONS[currentIndex.value] ?? null)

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
function answer(choice: MovieAnswer, index: number) {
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
  if (currentIndex.value + 1 >= MOVIE_QUESTIONS.length) {
    finishGame()
    return
  }
  currentIndex.value++
}

/* ---------- Финал ---------- */
function finishGame() {
  if (finished.value) return
  finished.value = true

  if (correctCount.value >= REQUIRED_CORRECT) {
    popupVariant.value = 'success'
    popupTitle.value = 'Успех!'
    popupSubtitle.value = `Угадано фильмов: ${correctCount.value} из ${MOVIE_QUESTIONS.length}. Квест выполнен!`
    fulfillQuest(QUEST_ID, correctCount.value * REWARD_PER_CORRECT)
  } else {
    popupVariant.value = 'fail'
    popupTitle.value = 'Попробуйте ещё раз'
    popupSubtitle.value = 'Нужно угадать хотя бы один фильм.'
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

/* ---------- Путь к картинке с учётом baseURL ---------- */
const baseURL = useRuntimeConfig().app.baseURL
const imageUrl = computed(() => {
  const file = currentQuestion.value?.image ?? ''
  return `${baseURL}images/movies/${file}`
})

/* ---------- Контракт с layout ---------- */
useGameLayout({
  progressCurrent: answeredCount,
  progressTotal: ref(MOVIE_QUESTIONS.length),
  questTitle: 'Угадай фильм',
  questHint:
    'Посмотрите кадр и выберите название фильма. Достаточно угадать хотя бы один фильм — за каждую угаданную карточку начисляется по 10 монет.',
})
</script>

<template>
  <div class="quest__page">
    <div class="movie">
      <div class="movie__task">Угадай фильм</div>

      <div class="movie__frame">
        <img
          v-if="currentQuestion"
          :key="currentQuestion.id"
          :src="imageUrl"
          :alt="`Кадр из фильма ${currentQuestion.id}`"
          class="movie__image"
        />
      </div>

      <div class="movie__counter">Кадр {{ currentIndex + 1 }} / {{ MOVIE_QUESTIONS.length }}</div>

      <div class="movie__answers">
        <button
          v-for="(ans, i) in currentQuestion?.answers ?? []"
          :key="i"
          class="movie__answer"
          :class="{
            'movie__answer--correct': highlightedAnswer === i && highlightedIsCorrect,
            'movie__answer--wrong': highlightedAnswer === i && !highlightedIsCorrect,
          }"
          :disabled="finished || inputLocked"
          @click="answer(ans, i)"
        >
          <span class="movie__answer-letter">{{ String.fromCharCode(65 + i) }}</span>
          <span class="movie__answer-text">{{ ans.text }}</span>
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

.movie {
  width: 100%;
  max-width: 1100px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.movie__task {
  text-align: center;
  font-size: 28px;
  font-weight: 900;
  color: #b39048;
}

.movie__frame {
  width: 100%;
  height: 48vh;
  min-height: 300px;
  border-radius: 20px;
  overflow: hidden;
  background: #0f1f33;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
  border: 4px solid rgba(245, 236, 215, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
}

.movie__image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  background: #0f1f33;
}

.movie__counter {
  text-align: center;
  font-size: 15px;
  font-weight: 700;
  color: #6a5420;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.movie__answers {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.movie__answer {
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
.movie__answer:hover:not(:disabled) {
  border-color: #b39048;
  background: #f5ecd7;
  transform: translateY(-2px);
}
.movie__answer:disabled {
  cursor: not-allowed;
}

.movie__answer-letter {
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

.movie__answer-text {
  flex: 1;
}

.movie__answer--correct {
  border-color: #5fb348;
  background: #eaf9ef;
}
.movie__answer--correct .movie__answer-letter {
  background: #5fb348;
  color: #fff;
}

.movie__answer--wrong {
  border-color: #d64545;
  background: #fdeaea;
}
.movie__answer--wrong .movie__answer-letter {
  background: #d64545;
  color: #fff;
}
</style>
