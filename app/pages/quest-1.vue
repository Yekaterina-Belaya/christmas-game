<script setup lang="ts">
import MaskedWordInput from '~/components/UI/MaskedWordInput.vue'
import { useGameLayout } from '~/composables/useGameLayout'
import { useGameState } from '~/composables/useGameState'
import { RIDDLES } from '~/data/results'

const QUEST_ID = 1

/* ---------- Перенаправление ---------- */

const router = useRouter()
const { quests } = useQuestsConfig()

const nextRoute = computed(() => {
  const sorted = [...quests].sort((a, b) => a.id - b.id)
  const next = sorted.find((q) => q.id > QUEST_ID)
  return next?.route ?? '/'
})

/* ---------- Настройки ---------- */
const REQUIRED_CORRECT = 8
const TOTAL_QUESTIONS = 15

const { fulfillQuest } = useGameState()

/* ---------- Состояние ---------- */
const currentIndex = ref(0)
const currentRiddle = computed(() => RIDDLES[currentIndex.value])

const answerInput = ref('')
const correctCount = ref(0)
const answeredCount = ref(0)
const skipsUsed = ref(0)
const finished = ref(false)

const popupVisible = ref(false)
const popupVariant = ref<'success' | 'fail'>('success')
const popupTitle = ref('')
const popupSubtitle = ref('')

const maskRef = ref<InstanceType<typeof MaskedWordInput> | null>(null)

/* ---------- Нормализация и проверка ---------- */
function normalize(s: string) {
  return s
    .trim()
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[^\p{L}\p{N}]/gu, '')
}

function isCorrect(input: string, answer: string) {
  const n = normalize(input)
  if (!n) return false
  return normalize(answer) === n
}

/* ---------- Действия ---------- */
function submitAnswer(value: string) {
  if (finished.value) return
  if (!currentRiddle.value) return

  const clean = value.trim()
  if (!clean) return

  console.log(currentRiddle.value.answer)

  if (isCorrect(clean, currentRiddle.value.answer)) {
    correctCount.value++
  }
  answeredCount.value++
  nextQuestion()
}

function submitFromButton() {
  const value = maskRef.value?.currentValue ?? ''
  submitAnswer(value)
}

function skipQuestion() {
  if (finished.value) return
  skipsUsed.value++
  answeredCount.value++
  answerInput.value = ''
  nextQuestion()
}

function nextQuestion() {
  if (currentIndex.value + 1 >= RIDDLES.length) {
    finishGame()
    return
  }
  currentIndex.value++
}

function finishGame() {
  if (finished.value) return
  finished.value = true

  if (correctCount.value >= REQUIRED_CORRECT) {
    popupVariant.value = 'success'
    popupTitle.value = 'Успех!'
    popupSubtitle.value = `Правильных ответов: ${correctCount.value} из ${TOTAL_QUESTIONS}. Квест выполнен!`
    fulfillQuest(2, 30)
  } else {
    popupVariant.value = 'fail'
    popupTitle.value = 'Попробуйте ещё раз'
    popupSubtitle.value = `Правильных ответов: ${correctCount.value} из ${TOTAL_QUESTIONS}. Нужно минимум ${REQUIRED_CORRECT}.`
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

/* ---------- Хоткеи для клавиатуры ---------- */
function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' && !popupVisible.value) {
    submitFromButton()
  }
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))

/* ---------- UI-тексты ---------- */

useGameLayout({
  progressCurrent: answeredCount,
  progressTotal: ref(TOTAL_QUESTIONS),
  questTitle: 'Загадки',
  questHint:
    'Отгадайте минимум 10 загадок из 15. Введите буквы в пустые клетки. Не знаете ответ — нажмите «Пропустить».',
})
</script>

<template>
  <div class="quest-page">
    <div class="riddle">
      <div class="riddle__number">Загадка {{ currentIndex + 1 }} / {{ TOTAL_QUESTIONS }}</div>
      <p class="riddle__question">
        <span
          v-for="(line, i) in currentRiddle?.questionLines ?? []"
          :key="i"
          class="riddle__line"
          >{{ line }}</span
        >
      </p>
      <MaskedWordInput
        ref="maskRef"
        :word="currentRiddle?.answer || ''"
        autofocus
        @submit="submitAnswer"
      ></MaskedWordInput>
      <div class="riddle__actions">
        <button class="riddle__btn riddle__btn--skip" :disabled="finished" @click="skipQuestion">
          Пропустить
        </button>
        <button
          class="riddle__btn riddle__btn--submit"
          :disabled="finished"
          @click="submitFromButton"
        >
          Далее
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
.quest-page {
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

/* HEADER */
.quest-header {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 24px;
  padding: 24px 32px;
}
.quest-header__left {
  display: flex;
  justify-content: flex-start;
}
.quest-header__center {
  display: flex;
  justify-content: center;
}
.quest-header__right {
  display: flex;
  justify-content: flex-end;
}

/* CENTER */
.quest-center {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 32px;
}
.riddle {
  width: 100%;
  max-width: 640px;
  padding: 40px 48px;
  border-radius: 24px;
  background: rgba(245, 236, 215, 0.96);
  color: #2a2a2a;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);
}
.riddle__number {
  font-size: 15px;
  font-weight: 700;
  color: #8a6b2a;
  letter-spacing: 0.5px;
  margin-bottom: 16px;
  text-transform: uppercase;
}
.riddle__question {
  font-size: 28px;
  font-weight: 700;
  line-height: 1.35;
  margin: 0 0 28px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.riddle__input {
  width: 100%;
  box-sizing: border-box;
  padding: 16px 20px;
  font-size: 22px;
  border-radius: 14px;
  border: 2px solid #c9b88a;
  background: #fff;
  color: #2a2a2a;
  outline: none;
}
.riddle__input:focus {
  border-color: #b39048;
}
.riddle__actions {
  display: flex;
  gap: 14px;
  margin-top: 20px;
  justify-content: center;
}
.riddle__btn {
  padding: 14px 32px;
  font-size: 18px;
  font-weight: 700;
  border: none;
  border-radius: 14px;
  cursor: pointer;
  transition:
    transform 0.12s,
    background 0.15s;
}
.riddle__btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.riddle__btn--primary {
  background: #b39048;
  color: #fff;
}
.riddle__btn--primary:hover:not(:disabled) {
  background: #b39048;
  transform: translateY(-2px);
}
.riddle__btn--submit {
  background-color: #b39048;
  color: #fff;
}
.riddle__btn--skip {
  background: #e6d9b8;
  color: #6a5420;
}
.riddle__btn--skip:hover:not(:disabled) {
  background: #d8c69c;
  transform: translateY(-2px);
}

/* FOOTER */
.quest-footer {
  display: flex;
  justify-content: center;
  padding: 20px 32px 28px;
}
</style>
