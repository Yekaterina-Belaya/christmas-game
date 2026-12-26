<!-- app/pages/quest-2.vue -->
<script setup lang="ts">
import { useGameLayout } from '~/composables/useGameLayout'
import { useGameState } from '~/composables/useGameState'
import type { Question } from '~/data/quiz'
import { QUESTIONS_FIRST, QUESTIONS_SECOND, QUESTIONS_THIRD } from '~/data/results'

const { fulfillQuest } = useGameState()

/* ---------- Перенаправление ---------- */

const router = useRouter()
const { quests } = useQuestsConfig()

const nextRoute = computed(() => {
  const sorted = [...quests].sort((a, b) => a.id - b.id)
  const next = sorted.find((q) => q.id > QUEST_ID)
  return next?.route ?? '/'
})

/* ---------- Настройки ---------- */
const PASS_THRESHOLD = 0.6
const REWARD_COINS = 30
const QUEST_ID = 2
const ANSWER_HIGHLIGHT_MS = 900

/* ---------- Паузы ---------- */
interface PauseData {
  title: string
  text: string
}

const PAUSES: PauseData[] = [
  {
    title: 'Интересный факт',
    text:
      'Год Козы бывает каждые 12 лет, но Коза бывает разная:\n' +
      'Деревянная (зелёная/синяя) — например, 2015 год\n' +
      'Огненная (красная) — 2027 год\n' +
      'Земляная (жёлтая/коричневая) — 2039 год\n' +
      'Металлическая (белая) — 2051 год\n' +
      'Водяная (чёрная/синяя) — 2063 год',
  },
  {
    title: 'Интересный факт',
    text:
      'Сейчас мы привыкли праздновать Новый год в ночь с 31 декабря на 1 января, однако празднование наступления нового года в нашей стране переносилось, да ещё и несколько раз.\n' +
      'В княжеской Руси празднование проходило практически как сейчас Масленица — в марте.\n' +
      'Иван III, объединитель княжеств русских, имевший «неофициальный» статус первого царя на Руси (юридически царский титул был закреплён при правлении Ивана IV Грозного), перенёс празднование на сентябрь по византийской традиции.\n' +
      'После же при Петре Великом Россия получила статус империи, изменила летоисчисление (ранее было от сотворения мира, стало же от Рождества Христова) и стала праздновать Новый год, как и сейчас, 1 января.',
  },
]

/* ---------- Вопросы по блокам ---------- */
const BLOCKS: Question[][] = [QUESTIONS_FIRST, QUESTIONS_SECOND, QUESTIONS_THIRD]

/* ---------- Состояние ---------- */
const passed = ref(0) // 0..100 — общий прогресс
const currentBlock = ref(0) // 0..2
const currentQuestionIndex = ref(0) // внутри блока

const blockCorrect = ref(0)
const blockAnswered = ref(0)

/** Подсветка выбранного ответа: индекс варианта и его правильность */
const highlightedAnswer = ref<number | null>(null)
const highlightedIsCorrect = ref(false)
const inputLocked = ref(false) // блокирует повторные клики на время подсветки

const finished = ref(false)

const popupVisible = ref(false)
const popupVariant = ref<'success' | 'fail'>('success')
const popupTitle = ref('')
const popupSubtitle = ref('')

/* ---------- Производные ---------- */

const currentBlockQuestions = computed(() => BLOCKS[currentBlock.value] ?? [])
const currentQuestion = computed(
  () => currentBlockQuestions.value[currentQuestionIndex.value] ?? null,
)

const phase = computed<'block' | 'pause'>(() => {
  if (passed.value === 30) return 'pause'
  if (passed.value === 65) return 'pause'
  return 'block'
})

const currentPause = computed<PauseData | null>(() => {
  if (passed.value === 30) return PAUSES[0]!
  if (passed.value === 65) return PAUSES[1]!
  return null
})

const pauseClass = computed(() => {
  if (passed.value === 30) return 'pause--first'
  if (passed.value === 65) return 'pause--second'
  return ''
})

/* ---------- Ответ ---------- */
function answer(choice: { text: string; isCorrect: boolean }, index: number) {
  if (finished.value || inputLocked.value || !currentQuestion.value) return

  inputLocked.value = true
  highlightedAnswer.value = index
  highlightedIsCorrect.value = choice.isCorrect

  blockAnswered.value++
  if (choice.isCorrect) blockCorrect.value++

  setTimeout(() => {
    highlightedAnswer.value = null
    inputLocked.value = false
    nextQuestion()
  }, ANSWER_HIGHLIGHT_MS)
}

function nextQuestion() {
  if (currentQuestionIndex.value + 1 >= currentBlockQuestions.value.length) {
    finishBlock()
    return
  }
  currentQuestionIndex.value++
}

/* ---------- Завершение блока ---------- */
function finishBlock() {
  const total = currentBlockQuestions.value.length
  const ratio = total > 0 ? blockCorrect.value / total : 0
  const passedBlock = ratio >= PASS_THRESHOLD

  if (!passedBlock) {
    showFailPopup()
    return
  }

  if (currentBlock.value === 0) {
    passed.value = 30
  } else if (currentBlock.value === 1) {
    passed.value = 65
  } else {
    passed.value = 100
    finishQuest()
    return
  }

  currentBlock.value++
  currentQuestionIndex.value = 0
  blockCorrect.value = 0
  blockAnswered.value = 0
}

function continueFromPause() {
  if (passed.value === 30) {
    passed.value = 35
  } else if (passed.value === 65) {
    passed.value = 70
  }
}

/* ---------- Финал ---------- */
function finishQuest() {
  if (finished.value) return
  finished.value = true

  popupVariant.value = 'success'
  popupTitle.value = 'Успех!'
  popupSubtitle.value = 'Все три части пройдены! Квест выполнен.'
  popupVisible.value = true

  fulfillQuest(QUEST_ID, REWARD_COINS)
}

function showFailPopup() {
  finished.value = true
  popupVariant.value = 'fail'
  popupTitle.value = 'Попробуйте ещё раз'
  popupSubtitle.value = 'Нужно набрать минимум 60% правильных ответов, чтобы пройти этап.'
  popupVisible.value = true
}

/* ---------- Рестарт ---------- */

/** Рестарт текущего блока (без отката к первому) */
function restartCurrentBlock() {
  currentQuestionIndex.value = 0
  blockCorrect.value = 0
  blockAnswered.value = 0
  highlightedAnswer.value = null
  inputLocked.value = false
  finished.value = false
  // passed остаётся на текущем значении (0 / 35 / 70),
  // поэтому рендер остаётся в нужном блоке
}

function handlePopupClose() {
  popupVisible.value = false

  if (popupVariant.value === 'success') {
    // Успех — переходим к следующему квесту (или на главную)
    router.push(nextRoute.value)
    return
  }

  // Провал — рестарт текущего блока
  restartCurrentBlock()
}

function handlePopupRetry() {
  popupVisible.value = false
  // «Переиграть» показывается только при провале
  restartCurrentBlock()
}

/* ---------- Контракт с layout ---------- */
useGameLayout({
  progressCurrent: computed(() => Math.round(passed.value)),
  progressTotal: ref(100),
  questTitle: 'Новогодняя викторина',
  questHint:
    'Ответьте правильно минимум на 60% вопросов в каждом из трёх блоков. Между блоками — пауза с интересным фактом.',
})
</script>

<template>
  <div class="quest__page">
    <div class="quiz">
      <!-- ОБЩИЙ ПРОГРЕССБАР -->
      <div class="quiz__overall">
        <ProgressBar :current="Math.round(passed)" :total="100" label="Прогресс квеста" />
      </div>

      <!-- БЛОК С ВОПРОСОМ -->
      <div v-if="phase === 'block' && currentQuestion" class="quiz__card">
        <div class="quiz__progress">
          Вопрос {{ currentQuestionIndex + 1 }} / {{ currentBlockQuestions.length }}
        </div>

        <h2 class="quiz__question">{{ currentQuestion.question }}</h2>

        <div class="quiz__answers">
          <button
            v-for="(ans, i) in currentQuestion.answers"
            :key="i"
            class="quiz__answer"
            :class="{
              'quiz__answer--correct': highlightedAnswer === i && highlightedIsCorrect,
              'quiz__answer--wrong': highlightedAnswer === i && !highlightedIsCorrect,
            }"
            :disabled="finished || inputLocked"
            @click="answer(ans, i)"
          >
            <span class="quiz__answer-letter">{{ String.fromCharCode(65 + i) }}</span>
            <span class="quiz__answer-text">{{ ans.text }}</span>
          </button>
        </div>
      </div>

      <!-- ЭКРАН ПАУЗЫ -->
      <div v-else-if="phase === 'pause' && currentPause" class="pause" :class="pauseClass">
        <h2 class="pause__title">{{ currentPause.title }}</h2>
        <p class="pause__text">{{ currentPause.text }}</p>
        <button class="pause__continue" @click="continueFromPause">Продолжить</button>
      </div>

      <!-- ПОПАП -->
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

.quiz {
  width: 100%;
  max-width: 960px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

/* ---------- Общий прогрессбар ---------- */
.quiz__overall {
  display: flex;
  justify-content: center;
}
.quiz__overall :deep(.progress) {
  max-width: 720px;
}

/* ---------- Карточка вопроса ---------- */
.quiz__card {
  background: rgba(245, 236, 215, 0.97);
  color: #2a2a2a;
  border-radius: 24px;
  padding: 40px 48px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);
}

.quiz__progress {
  font-size: 15px;
  font-weight: 700;
  color: #8a6b2a;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin-bottom: 16px;
}

.quiz__question {
  font-size: 28px;
  font-weight: 800;
  line-height: 1.35;
  margin: 0 0 28px;
}

.quiz__answers {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.quiz__answer {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 20px;
  border-radius: 14px;
  border: 2px solid #d8c9a3;
  background: #fff;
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
.quiz__answer:hover:not(:disabled) {
  border-color: #b39048;
  background: #fbfaf3;
  transform: translateY(-2px);
}
.quiz__answer:disabled {
  cursor: not-allowed;
}

.quiz__answer-letter {
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #d8c9a3; /* бежевый — в цвет обводки блока */
  color: #6a5420;
  font-size: 16px;
  font-weight: 800;
}

.quiz__answer-text {
  flex: 1;
}

/* Подсветка выбранного ответа */
.quiz__answer--correct {
  border-color: #5fb348;
  background: #eaf9ef;
}
.quiz__answer--correct .quiz__answer-letter {
  background: #5fb348;
  color: #fff;
}

.quiz__answer--wrong {
  border-color: #d64545;
  background: #fdeaea;
}
.quiz__answer--wrong .quiz__answer-letter {
  background: #d64545;
  color: #fff;
}

/* ---------- Пауза ---------- */
.pause {
  background: rgba(245, 236, 215, 0.97);
  color: #2a2a2a;
  border-radius: 24px;
  padding: 48px 56px;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);
}

.pause__title {
  font-size: 26px;
  font-weight: 800;
  color: #8a6b2a;
  margin: 0 0 20px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.pause__text {
  font-size: 20px;
  line-height: 1.55;
  white-space: pre-line;
  margin: 0 0 32px;
  text-align: left;
}

.pause__continue {
  padding: 16px 40px;
  border-radius: 16px;
  border: none;
  background: linear-gradient(180deg, #b39048, #b39048);
  color: #fff;
  font-size: 22px;
  font-weight: 900;
  cursor: pointer;
  box-shadow:
    0 8px 20px rgba(0, 0, 0, 0.25),
    0 5px 0 #6b581f;
  transition:
    transform 0.12s,
    filter 0.15s;
}
.pause__continue:hover {
  transform: translateY(-2px);
  filter: brightness(1.05);
}
</style>
