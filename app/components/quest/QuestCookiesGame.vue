<script setup lang="ts">
interface Item {
  id: number
  type: 'cookie' | 'mint' | 'brush' | 'mouse' | 'pepper' | 'icicle'
  x: number // 0..1 (доля ширины поля)
  y: number // 0..1 (доля высоты, 0 = верх)
}

const emit = defineEmits<{
  finish: [{ success: boolean; cookies: number }]
  cookiesChange: [value: number]
}>()

const baseURL = useRuntimeConfig().app.baseURL
function assetUrl(path: string) {
  const clean = path.replace(/^\.\//, '').replace(/^\/+/, '')
  return `${baseURL}${clean}`
}

const GAME_DURATION_MS = 5 * 60 * 1000
const TARGET_COOKIES = 100
const BASE_BANK_SPEED = 0.35 // долей ширины в секунду
const FALL_SPEED = 0.12 // долей высоты в секунду (~1.5-2 сек на падение)
const SPAWN_INTERVAL_MS = 650 // ~1.5 печеньки/сек

const BANK_MIN_X = 0.08
const BANK_MAX_X = 0.92
const CATCH_ZONE_Y = 0.86 // от этой y предмет ловится, если попал в банку

/* ---------- Реактивное состояние ---------- */
const fieldRef = ref<HTMLElement | null>(null)

const bankX = ref(0.5) // центр банки (0..1)
const bankSpeedMul = ref(1) // множитель скорости (мята/перец)
const bankFrozenUntil = ref(0) // timestamp (Date.now()), до которого банка стоит
const doubleUntil = ref(0) // timestamp (Date.now()) двойного счёта (кисточка)
const cookies = ref(0)
const items = ref<Item[]>([])
const timeLeftMs = ref(GAME_DURATION_MS)
const isRunning = ref(false)
const cursorSide = ref(0) // -1 влево, +1 вправо, 0 = центр

/** Реактивное «сейчас» для корректного пересчёта isFrozen / isDouble */
const nowTick = ref(Date.now())

let itemId = 0
let lastSpawnAt = 0
let lastFrameAt = 0
let rafId = 0
let endTimeout: ReturnType<typeof setTimeout> | null = null
let loopStarted = false

/* ---------- Стартовая модалка ---------- */
const showIntro = ref(true)

function startFromIntro() {
  showIntro.value = false
  startGame()
}

/* ---------- Спавн ---------- */
const ITEM_WEIGHTS: Array<[Item['type'], number]> = [
  ['cookie', 78],
  ['mint', 6],
  ['brush', 5],
  ['mouse', 4],
  ['pepper', 4],
  ['icicle', 3],
]
const TOTAL_WEIGHT = ITEM_WEIGHTS.reduce((s, [, w]) => s + w, 0)

function pickItemType(): Item['type'] {
  let r = Math.random() * TOTAL_WEIGHT
  for (const [type, w] of ITEM_WEIGHTS) {
    if ((r -= w) <= 0) return type
  }
  return 'cookie'
}

function spawnItem() {
  items.value.push({
    id: ++itemId,
    type: pickItemType(),
    x: 0.06 + Math.random() * 0.88,
    y: -0.05,
  })
}

/* ---------- Игровой цикл ---------- */
function gameLoop(now: number) {
  if (!isRunning.value) return

  // Единая шкала времени для бафов/дебафов — Date.now()
  const nowMs = Date.now()
  nowTick.value = nowMs

  // dt считаем по performance.now() (raf), это стабильно для анимации
  const dt = Math.min((now - lastFrameAt) / 1000, 0.05)
  lastFrameAt = now

  // Таймер
  timeLeftMs.value = Math.max(0, timeLeftMs.value - dt * 1000)
  if (timeLeftMs.value <= 0) {
    endGame()
    return
  }

  // Движение банки (сравнение с bankFrozenUntil в шкале Date.now())
  if (nowMs > bankFrozenUntil.value && cursorSide.value !== 0) {
    bankX.value += cursorSide.value * BASE_BANK_SPEED * bankSpeedMul.value * dt
    bankX.value = Math.max(BANK_MIN_X, Math.min(BANK_MAX_X, bankX.value))
  }

  // Спавн
  if (now - lastSpawnAt > SPAWN_INTERVAL_MS) {
    lastSpawnAt = now
    spawnItem()
  }

  // Падение + коллизии
  const nextItems: Item[] = []
  for (const item of items.value) {
    item.y += FALL_SPEED * dt

    // Проверка поимки банкой
    if (
      item.y >= CATCH_ZONE_Y &&
      item.y <= CATCH_ZONE_Y + 0.12 &&
      Math.abs(item.x - bankX.value) < 0.07
    ) {
      handleCatch(item)
      continue
    }

    // Пролетело мимо
    if (item.y < 1.1) nextItems.push(item)
  }
  items.value = nextItems

  rafId = requestAnimationFrame(gameLoop)
}

function handleCatch(item: Item) {
  const nowMs = Date.now()

  switch (item.type) {
    case 'cookie': {
      const gained = nowMs < doubleUntil.value ? 2 : 1
      cookies.value += gained
      break
    }
    case 'mint':
      bankSpeedMul.value = 0.6
      break
    case 'brush':
      doubleUntil.value = nowMs + 8000 // 8 секунд двойного счёта
      break
    case 'mouse':
      cookies.value = Math.max(0, cookies.value - 10)
      break
    case 'pepper':
      bankSpeedMul.value = 1.8
      break
    case 'icicle':
      bankFrozenUntil.value = nowMs + 2000 // 2 секунды фриз
      break
  }
}

/* ---------- Управление курсором ---------- */
function onFieldPointerMove(e: PointerEvent) {
  const el = fieldRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const relX = (e.clientX - rect.left) / rect.width
  const bankRelX = bankX.value
  // Мёртвая зона — чтобы банка не дёргалась
  const diff = relX - bankRelX
  if (Math.abs(diff) < 0.06) cursorSide.value = 0
  else cursorSide.value = diff < 0 ? -1 : 1
}

function onFieldPointerLeave() {
  cursorSide.value = 0
}

/* ---------- Запуск / остановка ---------- */
function startGame() {
  showIntro.value = false

  cookies.value = 0
  items.value = []
  bankX.value = 0.5
  bankSpeedMul.value = 1
  bankFrozenUntil.value = 0
  doubleUntil.value = 0
  timeLeftMs.value = GAME_DURATION_MS

  nowTick.value = Date.now()
  isRunning.value = true

  const nowPerf = performance.now()
  lastSpawnAt = nowPerf
  lastFrameAt = nowPerf

  if (loopStarted) cancelAnimationFrame(rafId)
  loopStarted = true
  rafId = requestAnimationFrame(gameLoop)

  if (endTimeout) clearTimeout(endTimeout)
  // страховка на случай, если raf затупит
  endTimeout = setTimeout(() => {
    if (isRunning.value) endGame()
  }, GAME_DURATION_MS + 1500)
}

function endGame() {
  if (!isRunning.value) return
  isRunning.value = false
  cancelAnimationFrame(rafId)
  if (endTimeout) clearTimeout(endTimeout)
  cursorSide.value = 0
  bankFrozenUntil.value = 0
  doubleUntil.value = 0
  bankSpeedMul.value = 1
  nowTick.value = Date.now()
  emit('finish', {
    success: cookies.value >= TARGET_COOKIES,
    cookies: cookies.value,
  })
}

function stopGame() {
  isRunning.value = false
  cancelAnimationFrame(rafId)
  if (endTimeout) clearTimeout(endTimeout)
  bankFrozenUntil.value = 0
  doubleUntil.value = 0
  bankSpeedMul.value = 1
  nowTick.value = Date.now()
}

defineExpose({ startGame, stopGame })

onBeforeUnmount(() => {
  stopGame()
})

/* ---------- Отображение ---------- */
const timeLeftStr = computed(() => {
  const s = Math.ceil(timeLeftMs.value / 1000)
  const m = Math.floor(s / 60)
  const sec = s % 60
  return `${m}:${String(sec).padStart(2, '0')}`
})

const isFrozen = computed(() => nowTick.value < bankFrozenUntil.value)
const isDouble = computed(() => nowTick.value < doubleUntil.value)

const ITEM_EMOJI: Record<Item['type'], string> = {
  cookie: 'images/cookie-quest/cookie.png',
  mint: 'images/cookie-quest/mint.png',
  brush: 'images/cookie-quest/brush.png',
  mouse: 'images/cookie-quest/mouse.png',
  pepper: 'images/cookie-quest/pepper.png',
  icicle: 'images/cookie-quest/icicle.png',
}

watch(cookies, (v) => emit('cookiesChange', v))
</script>

<template>
  <div
    ref="fieldRef"
    class="field"
    @pointermove="onFieldPointerMove"
    @pointerleave="onFieldPointerLeave"
  >
    <Transition name="intro">
      <div v-if="showIntro" class="intro" @click.self="startFromIntro">
        <div class="intro__card">
          <h2 class="intro__title">
            <div class="icon"><img class="icon__img" :src="assetUrl(ITEM_EMOJI.cookie)" /></div>
            Собери печеньки в банку!
          </h2>

          <p class="intro__text">
            Управляйте банкой, двигая курсором влево-вправо. Сверху падают печеньки, а также бафы и
            дебафы. За <b>5 минут</b> нужно собрать минимум <b>{{ TARGET_COOKIES }} печенек</b>.
          </p>

          <div class="intro__lists">
            <div class="intro__col">
              <h3 class="intro__subtitle intro__subtitle--good">Бафы</h3>
              <ul class="intro__list">
                <li>
                  <div class="icon"><img :src="assetUrl(ITEM_EMOJI.mint)" class="icon__img" /></div>
                  <b>Мята</b> — замедляет банку, легче собирать.
                </li>
                <li>
                  <div class="icon">
                    <img :src="assetUrl(ITEM_EMOJI.brush)" class="icon__img" />
                  </div>
                  <b>Кисточка</b> — на 8 секунд печеньки считаются ×2.
                </li>
              </ul>
            </div>

            <div class="intro__col">
              <h3 class="intro__subtitle intro__subtitle--bad">Дебафы</h3>
              <ul class="intro__list">
                <li>
                  <div class="icon">
                    <img :src="assetUrl(ITEM_EMOJI.mouse)" class="icon__img" />
                  </div>

                  <b>Мышка</b> — съедает 10 печенек.
                </li>
                <li>
                  <div class="icon">
                    <img :src="assetUrl(ITEM_EMOJI.pepper)" class="icon__img" />
                  </div>
                  <b>Перец</b> — ускоряет банку.
                </li>
                <li>
                  <div class="icon">
                    <img :src="assetUrl(ITEM_EMOJI.cookie)" class="icon__img" />
                  </div>
                  <b>Сосулька</b> — замораживает банку на 2 секунды.
                </li>
              </ul>
            </div>
          </div>

          <button class="intro__btn" @click="startGame">Начать</button>
        </div>
      </div>
    </Transition>

    <!-- HUD -->
    <div class="hud">
      <div class="hud__item">
        🍪 <b>{{ cookies }}</b> / {{ TARGET_COOKIES }}
      </div>
      <div class="hud__item">⏱ {{ timeLeftStr }}</div>
      <div v-if="isDouble" class="hud__buff">×2!</div>
      <div v-if="isFrozen" class="hud__debuff">❄️ Заморожена</div>
    </div>

    <!-- Предметы -->
    <div
      v-for="item in items"
      :key="item.id"
      class="item"
      :class="`item--${item.type}`"
      :style="{
        left: `${item.x * 100}%`,
        top: `${item.y * 100}%`,
      }"
    >
      <div class="icon"><img :src="assetUrl(ITEM_EMOJI[item.type])" alt="" /></div>
    </div>

    <!-- Банка -->
    <div
      class="bank"
      :class="{ 'bank--frozen': isFrozen, 'bank--double': isDouble }"
      :style="{ left: `${bankX * 100}%` }"
    >
      <svg
        viewBox="0 0 200 240"
        class="bank-icon"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Банка"
      >
        <!-- Крышка -->
        <rect x="60" y="10" width="80" height="24" rx="8" fill="#b8860b" />
        <rect x="54" y="28" width="92" height="12" rx="6" fill="#d4a017" />

        <!-- Горлышко -->
        <rect x="68" y="40" width="64" height="18" rx="6" fill="#dff3ff" />

        <!-- Стекло банки -->
        <path
          d="M58 56 Q46 70 46 96 L46 210 Q46 228 66 228 L134 228 Q154 228 154 210 L154 96 Q154 70 142 56 Z"
          fill="rgba(200,240,255,0.45)"
          stroke="#8fdcff"
          stroke-width="6"
        />

        <!-- Блики -->
        <path
          d="M64 80 Q64 100 64 120"
          fill="none"
          stroke="#ffffff"
          stroke-width="8"
          stroke-linecap="round"
          opacity="0.7"
        />
        <path
          d="M132 150 Q132 170 132 190"
          fill="none"
          stroke="#ffffff"
          stroke-width="5"
          stroke-linecap="round"
          opacity="0.35"
        />

        <!-- Дно -->
        <path
          d="M52 210 Q52 226 68 226 L132 226 Q148 226 148 210"
          fill="none"
          stroke="#5fbfe6"
          stroke-width="5"
          opacity="0.6"
        />
      </svg>
    </div>
  </div>
</template>

<style scoped>
.icon {
  width: 50px;
  height: 50px;

  &__img {
    height: auto;
    width: auto;
    max-width: 100%;
  }
}

.field {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  cursor: crosshair;
  user-select: none;
  touch-action: none;
}

.hud {
  position: absolute;
  top: 24px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 28px;
  align-items: center;
  padding: 12px 28px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.4);
  color: #fff;
  font-size: 22px;
  font-weight: 700;
  z-index: 10;
}
.hud__buff {
  color: #7dff9b;
  font-size: 26px;
  animation: pulse 0.8s infinite alternate;
}
.hud__debuff {
  color: #9fdcff;
}
@keyframes pulse {
  from {
    transform: scale(1);
  }
  to {
    transform: scale(1.15);
  }
}

.item {
  position: absolute;
  transform: translate(-50%, -50%);
  font-size: 46px;
  line-height: 1;
  pointer-events: none;
  filter: drop-shadow(0 3px 4px rgba(0, 0, 0, 0.35));
}
.item--mouse,
.item--pepper,
.item--icicle {
  filter: drop-shadow(0 0 10px rgba(255, 60, 60, 0.8));
}

.bank {
  position: absolute;
  bottom: 3%;
  transform: translateX(-50%);
  transition: left 0.06s linear;
  z-index: 5;
  text-align: center;
  height: 100px;
  width: 70px;
}

.bank-icon {
  width: 100%;
  height: 100%;
  display: block;
  transition: filter 0.2s ease;
}

.bank--frozen .bank-icon {
  filter: drop-shadow(0 0 18px #9fdcff) hue-rotate(160deg) brightness(1.1);
}
.bank--double .bank-icon {
  filter: drop-shadow(0 0 18px #7dff9b);
}

/* ---------- Стартовая модалка ---------- */
.intro {
  position: absolute;
  inset: 0;
  z-index: 50;
  background: rgba(10, 25, 45, 0.75);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.intro__card {
  width: min(1000px, 94%);
  max-height: 90%;
  overflow-y: auto;
  background: #f5ecd7;
  color: #2a2a2a;
  border-radius: 24px;
  padding: 36px 44px;
  text-align: center;
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.5);
  border: 4px solid #d8c9a3;
}

.intro__title {
  margin: 0 0 16px;
  font-size: 30px;
  font-weight: 900;
  color: #8a6b2a;
  display: flex;
  align-items: center;
  gap: 24px;
}

.intro__text {
  font-size: 18px;
  line-height: 1.45;
  margin: 0 0 24px;
  text-align: left;
}

.intro__lists {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  text-align: left;
  margin-bottom: 28px;
}

.intro__subtitle {
  font-size: 18px;
  font-weight: 800;
  margin: 0 0 10px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.intro__subtitle--good {
  color: #2f8f4d;
}
.intro__subtitle--bad {
  color: #c33b3b;
}

.intro__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 16px;
  line-height: 1.35;

  & > li {
    display: flex;
    align-items: center;
    gap: 8px;
  }
}

.intro__btn {
  padding: 16px 54px;
  border-radius: 16px;
  border: none;
  background: #b39048;
  color: #fff;
  font-size: 24px;
  font-weight: 900;
  cursor: pointer;
  box-shadow:
    0 8px 20px rgba(0, 0, 0, 0.25),
    0 5px 0 #8a6b2a;
  transition:
    transform 0.12s,
    filter 0.15s;
}
.intro__btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.05);
}
.intro__btn:active {
  transform: translateY(2px);
}

.intro-enter-active,
.intro-leave-active {
  transition: opacity 0.25s ease;
}
.intro-enter-from,
.intro-leave-to {
  opacity: 0;
}

@media (max-width: 640px) {
  .intro__lists {
    grid-template-columns: 1fr;
  }
  .intro__card {
    padding: 24px 20px;
  }
  .intro__title {
    font-size: 24px;
  }
}
</style>
