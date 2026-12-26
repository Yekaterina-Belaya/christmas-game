import { getQuizCategory, quizQuestions } from '~/data/quiz'
import { getResultTier } from '~/data/results'
import { isCorrectAnswer, normalizeAnswer } from '~/utils/quiz'

export type GameStatus = 'idle' | 'playing' | 'finished'

export type ProgressDotState = 'correct' | 'wrong' | 'current' | 'upcoming'

export interface ProgressDot {
  id: string
  number: number
  state: ProgressDotState
}

/**
 * The single source of truth for the quiz.
 *
 * Every piece of mutable game state lives in its own `useState` call with a
 * namespaced, unique key. The values are plain strings, numbers, arrays and
 * records so they stay JSON-serializable through Nuxt's payload. Derived
 * values such as progress and the current category are computed, never
 * duplicated as state.
 */
export function useChristmasGame() {
  const playerName = useState<string>('christmas-game:player-name', () => '')
  const status = useState<GameStatus>('christmas-game:status', () => 'idle')
  const currentQuestionIndex = useState<number>('christmas-game:current-question-index', () => 0)
  const answers = useState<Record<string, string>>('christmas-game:answers', () => ({}))
  const lockedQuestionIds = useState<string[]>('christmas-game:locked-question-ids', () => [])
  const score = useState<number>('christmas-game:score', () => 0)
  const streak = useState<number>('christmas-game:streak', () => 0)
  const bestStreak = useState<number>('christmas-game:best-streak', () => 0)

  const totalQuestions = quizQuestions.length

  const currentQuestion = computed(
    () => quizQuestions[currentQuestionIndex.value] ?? quizQuestions[0]!,
  )
  const currentQuestionNumber = computed(() => currentQuestionIndex.value + 1)
  const currentCategory = computed(() => getQuizCategory(currentQuestion.value.categoryId))
  const isLastQuestion = computed(() => currentQuestionIndex.value === totalQuestions - 1)

  const currentAnswer = computed<string>({
    get: () => answers.value[currentQuestion.value.id] ?? '',
    set: (value) => {
      answers.value = { ...answers.value, [currentQuestion.value.id]: value }
    },
  })

  const isCurrentQuestionLocked = computed(() =>
    lockedQuestionIds.value.includes(currentQuestion.value.id),
  )
  const currentQuestionCorrect = computed(
    () =>
      isCurrentQuestionLocked.value && isCorrectAnswer(currentQuestion.value, currentAnswer.value),
  )

  const answeredCount = computed(() => lockedQuestionIds.value.length)
  const progressPercent = computed(() => Math.round((answeredCount.value / totalQuestions) * 100))
  const canSubmit = computed(
    () => isCurrentQuestionLocked.value || normalizeAnswer(currentAnswer.value).length > 0,
  )
  const submitLabel = computed(() => {
    if (!isCurrentQuestionLocked.value) {
      return 'Lock in answer'
    }

    return isLastQuestion.value ? 'See my results' : 'Next question'
  })

  const progressDots = computed<ProgressDot[]>(() =>
    quizQuestions.map((question, index) => {
      const isLocked = lockedQuestionIds.value.includes(question.id)
      let state: ProgressDotState = 'upcoming'

      if (isLocked) {
        state = isCorrectAnswer(question, answers.value[question.id] ?? '') ? 'correct' : 'wrong'
      } else if (index === currentQuestionIndex.value) {
        state = 'current'
      }

      return { id: question.id, number: index + 1, state }
    }),
  )

  const displayName = computed(() => playerName.value.trim() || 'Mystery guest')
  const resultTier = computed(() => getResultTier(score.value))
  const correctCountLabel = computed(() => `${score.value} of ${totalQuestions} correct`)

  function startGame() {
    playerName.value = ''
    answers.value = {}
    lockedQuestionIds.value = []
    currentQuestionIndex.value = 0
    score.value = 0
    streak.value = 0
    bestStreak.value = 0
    status.value = 'playing'
  }

  function resetGame() {
    startGame()
    status.value = 'idle'
  }

  function selectOption(optionId: string) {
    if (!isCurrentQuestionLocked.value && currentQuestion.value.kind === 'choice') {
      currentAnswer.value = optionId
    }
  }

  function checkCurrentAnswer() {
    if (isCurrentQuestionLocked.value) {
      return
    }

    const answer = currentAnswer.value.trim()
    if (!normalizeAnswer(answer)) {
      return
    }

    const question = currentQuestion.value
    answers.value = { ...answers.value, [question.id]: answer }
    lockedQuestionIds.value = [...lockedQuestionIds.value, question.id]

    if (isCorrectAnswer(question, answer)) {
      score.value += 1
      streak.value += 1
      bestStreak.value = Math.max(bestStreak.value, streak.value)
    } else {
      streak.value = 0
    }
  }

  function goToNextQuestion() {
    if (!isCurrentQuestionLocked.value || isLastQuestion.value) {
      return
    }

    currentQuestionIndex.value += 1
  }

  function finishGame() {
    if (answeredCount.value === totalQuestions) {
      status.value = 'finished'
    }
  }

  return {
    // State
    playerName,
    status,
    currentQuestionIndex,
    answers,
    lockedQuestionIds,
    score,
    streak,
    bestStreak,

    // Derived state
    totalQuestions,
    currentQuestion,
    currentQuestionNumber,
    currentCategory,
    isLastQuestion,
    currentAnswer,
    isCurrentQuestionLocked,
    currentQuestionCorrect,
    answeredCount,
    progressPercent,
    canSubmit,
    submitLabel,
    progressDots,
    displayName,
    resultTier,
    correctCountLabel,

    // Actions
    startGame,
    resetGame,
    selectOption,
    checkCurrentAnswer,
    goToNextQuestion,
    finishGame,
  }
}
