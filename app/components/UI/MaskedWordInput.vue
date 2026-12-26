<script setup lang="ts">
interface Props {
  /** Загаданное слово (без пробелов/знаков — только буквы/цифры) */
  word: string
  /** Сколько букв открыть заранее (случайно) */
  prefilledCount?: number
  /** Заблокировать ввод (например, после ответа) */
  disabled?: boolean
  /** Автофокус при монтировании */
  autofocus?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  prefilledCount: 2,
  disabled: false,
  autofocus: false,
})

const emit = defineEmits<{
  /** Отправка ответа. value — слово с подставленными предзаполненными буквами */
  submit: [value: string]
  /** Изменение текущего ввода (для родителя, если нужно) */
  change: [value: string]
}>()

/* ---------- Внутреннее состояние ---------- */
/** Массив символов слова, разбитый по клеткам */
const letters = computed(() => Array.from(props.word.toUpperCase()))

/** Индексы клеток, которые предзаполнены */
const prefilledIndices = ref<Set<number>>(new Set())

/** Введённые пользователем символы по индексам пустых клеток */
const userValues = ref<Record<number, string>>({})

/** Индекс клетки, в которую сейчас пойдёт ввод (первая пустая) */
const activeIndex = ref<number | null>(null)

/** Фокус на скрытом инпуте */
const isFocused = ref(false)
const hiddenInputRef = ref<HTMLInputElement | null>(null)
const rootRef = ref<HTMLElement | null>(null)

/* ---------- Генерация предзаполненных букв ---------- */
function generatePrefilled() {
  const total = letters.value.length
  const count = Math.min(Math.max(0, props.prefilledCount), Math.max(0, total - 1))

  // Перемешиваем индексы и берём первые count
  const indices = letters.value.map((_, i) => i)
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = indices[i] as number
    indices[i] = indices[j] as number
    indices[j] = tmp
  }
  prefilledIndices.value = new Set(indices.slice(0, count))
}

/** Сброс всего ввода (при смене слова или извне) */
function reset() {
  generatePrefilled()
  userValues.value = {}
  activeIndex.value = findFirstEmpty()
  emitChange()
}

/* ---------- Поиск первой/следующей пустой клетки ---------- */
function findFirstEmpty(from = 0): number | null {
  for (let i = from; i < letters.value.length; i++) {
    if (!prefilledIndices.value.has(i) && !userValues.value[i]) return i
  }
  return null
}

function findLastFilled(from: number): number | null {
  for (let i = from; i >= 0; i--) {
    if (!prefilledIndices.value.has(i) && userValues.value[i]) return i
  }
  return null
}

/* ---------- Значение для отправки ---------- */
const currentValue = computed(() => {
  return letters.value
    .map((ch, i) => {
      if (prefilledIndices.value.has(i)) return ch
      return userValues.value[i] ?? ''
    })
    .join('')
})

const isComplete = computed(() => {
  return letters.value.every((_, i) => prefilledIndices.value.has(i) || !!userValues.value[i])
})

function emitChange() {
  emit('change', currentValue.value)
}

/* ---------- Ввод ---------- */
function focusInput() {
  if (props.disabled) return
  hiddenInputRef.value?.focus()
}

function onActivate() {
  if (props.disabled) return
  focusInput()
  if (activeIndex.value === null) activeIndex.value = findFirstEmpty()
}

function onFocus() {
  isFocused.value = true
  if (activeIndex.value === null) activeIndex.value = findFirstEmpty()
}

function onBlur() {
  isFocused.value = false
}

/** Обработка ввода символов (работает и с физической, и с экранной клавиатурой) */
function handleInput(e: Event) {
  if (props.disabled) return
  const input = e.target as HTMLInputElement
  const raw = input.value
  input.value = '' // очищаем, чтобы input всегда был пустым буфером

  if (!raw) return

  // Берём только буквы/цифры, по одному символу за раз
  const chars = Array.from(raw).filter((ch) => /[\p{L}\p{N}]/u.test(ch))
  for (const ch of chars) {
    insertChar(ch.toUpperCase())
  }
  emitChange()
}

function insertChar(ch: string) {
  // Находим текущую активную пустую клетку
  let target = activeIndex.value
  if (target === null) target = findFirstEmpty()
  if (target === null) return // всё заполнено

  userValues.value[target] = ch

  // Переходим к следующей пустой
  const next = findFirstEmpty(target + 1)
  activeIndex.value = next !== null ? next : (findLastFilled(target) ?? target)
}

function handleKeydown(e: KeyboardEvent) {
  if (props.disabled) return

  if (e.key === 'Backspace') {
    e.preventDefault()
    // Находим последнюю заполненную клетку до текущей активной (или саму активную, если она заполнена)
    const active = activeIndex.value
    let target: number | null = null

    if (active !== null && userValues.value[active]) {
      target = active
    } else if (active !== null) {
      target = findLastFilled(active - 1)
    } else {
      target = findLastFilled(letters.value.length - 1)
    }

    if (target !== null) {
      const next: Record<number, string> = {}
      for (const key of Object.keys(userValues.value)) {
        const idx = Number(key)
        if (idx !== target) next[idx] = userValues.value[idx]!
      }
      userValues.value = next
      activeIndex.value = target
    }
    emitChange()
    return
  }

  // if (e.key === 'Enter') {
  //   e.preventDefault()
  //   if (isComplete.value) {
  //     emit('submit', currentValue.value)
  //   }
  //   return
  // }

  // Стрелки — навигация по клеткам (полезно для пульта)
  if (e.key === 'ArrowLeft') {
    e.preventDefault()
    moveActive(-1)
    return
  }
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    moveActive(1)
    return
  }
}

function moveActive(dir: -1 | 1) {
  const total = letters.value.length
  const start = activeIndex.value ?? 0
  for (let step = 1; step <= total; step++) {
    const idx = start + dir * step
    if (idx < 0 || idx >= total) break
    if (!prefilledIndices.value.has(idx)) {
      activeIndex.value = idx
      return
    }
  }
}

/* ---------- Клик по клетке — поставить туда активную позицию ---------- */
function onCellClick(index: number) {
  if (props.disabled) return
  if (prefilledIndices.value.has(index)) return
  activeIndex.value = index
  focusInput()
}

/* ---------- Реакция на смену слова ---------- */
watch(
  () => props.word,
  () => {
    reset()
  },
  { immediate: true },
)

onMounted(() => {
  if (props.autofocus && !props.disabled) {
    nextTick(() => focusInput())
  }
})

defineExpose({ reset, focusInput, currentValue, isComplete })
</script>

<template>
  <div
    ref="rootRef"
    class="mask"
    :class="{
      'mask--focused': isFocused,
      'mask--disabled': disabled,
    }"
    @click="onActivate"
  >
    <div class="mask__cells">
      <div
        v-for="(ch, i) in letters"
        :key="i"
        class="mask__cell"
        :class="{
          'mask__cell--prefilled': prefilledIndices.has(i),
          'mask__cell--active': isFocused && activeIndex === i && !disabled,
          'mask__cell--filled': !prefilledIndices.has(i) && !!userValues[i],
        }"
        @click.stop="onCellClick(i)"
      >
        <span class="mask__letter">
          {{ prefilledIndices.has(i) ? ch : (userValues[i] ?? '') }}
        </span>
      </div>
    </div>

    <!-- Скрытый input: принимает ввод с клавиатуры (в т.ч. экранной) -->
    <input
      ref="hiddenInputRef"
      class="mask__hidden"
      type="text"
      inputmode="text"
      autocomplete="off"
      autocapitalize="characters"
      :disabled="disabled"
      @input="handleInput"
      @keydown="handleKeydown"
      @focus="onFocus"
      @blur="onBlur"
    />

    <div class="mask__hint">Вводите буквы — они встанут в пустые клетки.</div>
  </div>
</template>

<style scoped>
.mask {
  position: relative;
  display: inline-block;
  cursor: text;
  user-select: none;
  padding: 8px;
  border-radius: 16px;
  transition: background 0.15s;
}
.mask--focused {
  background: rgba(165, 138, 59, 0.1);
}
.mask--disabled {
  cursor: default;
  opacity: 0.85;
}

.mask__cells {
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap: wrap;
}

.mask__cell {
  width: 64px;
  height: 78px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: #fff;
  border: 3px solid #c9b88a;
  box-shadow: 0 4px 0 #b3a072;
  transition:
    border-color 0.15s,
    transform 0.1s,
    box-shadow 0.15s;
  position: relative;
}
.mask__cell--prefilled {
  background: #f3e6c4;
  border-color: #8a6b2a;
  box-shadow: 0 4px 0 #6e5520;
}
.mask__cell--filled {
  border-color: #b39048;
}
.mask__cell--active {
  border-color: #b39048;
  box-shadow:
    0 0 0 4px rgba(165, 130, 59, 0.3),
    0 4px 0 #b39048;
  transform: translateY(-2px);
}
.mask__cell--active::after {
  content: '';
  position: absolute;
  bottom: 12px;
  width: 26px;
  height: 3px;
  background: #b39048;
  border-radius: 2px;
  animation: blink 1s steps(2) infinite;
}
@keyframes blink {
  50% {
    opacity: 0;
  }
}

.mask__letter {
  font-size: 44px;
  font-weight: 800;
  color: #2a2a2a;
  line-height: 1;
  letter-spacing: 0;
}

/* Скрытый input — не display:none, иначе экранная клавиатура не откроется */
.mask__hidden {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 1px;
  height: 1px;
  opacity: 0;
  border: none;
  outline: none;
  padding: 0;
  background: transparent;
  font-size: 16px; /* чтобы iOS/Android не зумили */
  pointer-events: none;
}

.mask__hint {
  margin-top: 10px;
  text-align: center;
  font-size: 13px;
  color: #6a5420;
  opacity: 0.85;
}
</style>
