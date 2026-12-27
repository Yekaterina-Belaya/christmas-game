<!-- app/pages/history.vue -->
<script setup lang="ts">
import AssetSlider from '~/components/story/AssetSlider.vue'
import ShopModal from '~/components/story/ShopModal.vue'
import { useAssets } from '~/composables/useAssets'
import { useGameState } from '~/composables/useGameState'
import { useQuestsConfig } from '~/composables/useQuestsConfig'

const router = useRouter()
const { fulfilledQuests, coinsEarned } = useGameState()
const { quests } = useQuestsConfig()
const {
  ownedAssets,
  getOutfitsByCharacter,
  getBackgrounds,
  getStickers,
  saveCharacterAssets,
  getCharacterAssets,
} = useAssets()

const baseURL = useRuntimeConfig().app.baseURL
function assetUrl(path: string) {
  return `${baseURL}${path}`
}

/* ---------- Персонажи ---------- */
const characters = [
  {
    id: 1,
    name: 'Игрок 1',
    avatar: 'images/history/characters/avatars/1.png',
  },
  {
    id: 2,
    name: 'Игрок 2',
    avatar: 'images/history/characters/avatars/2.png',
  },
  {
    id: 3,
    name: 'Игрок 3',
    avatar: 'images/history/characters/avatars/3.png',
  },
]

const activeCharacterId = ref(1)

/* ---------- Выбор ассетов ---------- */
const selectedOutfitByCharacter = reactive<Record<number, number | null>>({
  1: null,
  2: null,
  3: null,
})
const selectedBackgroundId = ref<number | null>(null)
const selectedStickerId = ref<number | null>(null)

/* При загрузке/переключении персонажа — подтягиваем сохранённый наряд */
watch(
  activeCharacterId,
  (id) => {
    const saved = getCharacterAssets(id)
    const outfits = getOutfitsByCharacter(id)
    const savedOutfit = outfits.find((a) => saved.includes(a.id))
    selectedOutfitByCharacter[id] = savedOutfit?.id ?? outfits[0]?.id ?? null
  },
  { immediate: true },
)

/* Дефолтные фон и стикер при старте */
onMounted(() => {
  const bg = getBackgrounds()[0]
  if (bg) selectedBackgroundId.value = bg.id
  const st = getStickers()[0]
  if (st) selectedStickerId.value = st.id
})

/* Текущий список нарядов для слайдера */
const currentOutfits = computed(() => getOutfitsByCharacter(activeCharacterId.value))

/* Выбранный наряд текущего персонажа (для v-model слайдера) */
const currentOutfitId = computed({
  get: () => selectedOutfitByCharacter[activeCharacterId.value] ?? null,
  set: (v) => {
    selectedOutfitByCharacter[activeCharacterId.value] = v
  },
})

/* Текущий наряд как Asset (чтобы показать картинку превью) */
const currentOutfit = computed(() => {
  const id = selectedOutfitByCharacter[activeCharacterId.value]
  return currentOutfits.value.find((a) => a.id === id) ?? currentOutfits.value[0] ?? null
})

/* Текущий фон / стикер как Asset */
const currentBackground = computed(() => {
  return (
    getBackgrounds().find((a) => a.id === selectedBackgroundId.value) ?? getBackgrounds()[0] ?? null
  )
})
const currentSticker = computed(() => {
  return getStickers().find((a) => a.id === selectedStickerId.value) ?? getStickers()[0] ?? null
})

/* ---------- Нижние переключатели фона и стикера ---------- */
function nextBackground() {
  const list = getBackgrounds().filter((a) => ownedAssets.value.includes(a.id))
  if (!list.length) return
  const idx = list.findIndex((a) => a.id === selectedBackgroundId.value)
  selectedBackgroundId.value = list[(idx + 1) % list.length]!.id
}

function nextSticker() {
  const list = getStickers().filter((a) => ownedAssets.value.includes(a.id))
  if (!list.length) return
  const idx = list.findIndex((a) => a.id === selectedStickerId.value)
  selectedStickerId.value = list[(idx + 1) % list.length]!.id
}

/* ---------- Сохранение ---------- */
const savedToast = ref(false)
function saveCharacter() {
  const outfitId = selectedOutfitByCharacter[activeCharacterId.value]
  const ids: number[] = []
  if (outfitId) ids.push(outfitId)
  if (selectedBackgroundId.value) ids.push(selectedBackgroundId.value)
  if (selectedStickerId.value) ids.push(selectedStickerId.value)

  saveCharacterAssets(activeCharacterId.value, ids)
  savedToast.value = true
  setTimeout(() => (savedToast.value = false), 1500)
}

/* ---------- Магазин ---------- */
const shopVisible = ref(false)

/* ---------- Финальное фото ---------- */
const finalPhotoVisible = ref(false)
const allQuestsDone = computed(
  () => quests.length > 0 && quests.every((q) => fulfilledQuests.value.includes(q.id)),
)

/* ---------- Назад ---------- */
function goBack() {
  router.push('/')
}
</script>

<template>
  <div class="history">
    <!-- ВЕРХ -->
    <header class="history__header">
      <button class="history__back" @click="goBack">← Назад</button>
      <button class="history__shop-btn" @click="shopVisible = true">🛒 Магазин</button>
    </header>

    <!-- КРАТКАЯ ИНФОРМАЦИЯ -->
    <section class="history__info">
      <div class="history__info-left">
        <h2>Краткая информация</h2>
        <p>
          Выполнено квестов: <b>{{ fulfilledQuests.length }} / {{ quests.length }}</b>
        </p>
        <p>
          Процент прохождения:
          <b>{{ Math.round((fulfilledQuests.length / Math.max(1, quests.length)) * 100) }}%</b>
        </p>
        <p>
          Монет заработано: <b>🪙 {{ coinsEarned }}</b>
        </p>
      </div>
      <div class="history__info-right">
        <button
          class="history__final-btn"
          :disabled="!allQuestsDone"
          @click="finalPhotoVisible = true"
        >
          📸 Финальное фото
        </button>
      </div>
    </section>

    <!-- КАСТОМИЗАЦИЯ ПЕРСОНАЖА -->
    <section class="history__custom">
      <h2 class="history__custom-title">Кастомизация персонажа</h2>

      <!-- Панель персонажей -->
      <div class="history__chars">
        <button
          v-for="ch in characters"
          :key="ch.id"
          class="history__char-btn"
          :class="{ 'history__char-btn--active': activeCharacterId === ch.id }"
          @click="activeCharacterId = ch.id"
        >
          <img :src="assetUrl(ch.avatar)" :alt="ch.name" />
        </button>
      </div>

      <!-- Основная область -->
      <div class="history__custom-body">
        <!-- Слева: персонаж в полный рост + сохранить -->
        <div class="history__preview">
          <!-- Фон -->
          <img
            v-if="currentBackground"
            class="history__preview-bg"
            :src="assetUrl(currentBackground.image)"
            alt=""
          />
          <!-- Наряд -->
          <img
            v-if="currentOutfit"
            class="history__preview-char"
            :src="assetUrl(currentOutfit.image)"
            :alt="currentOutfit.name"
          />
          <!-- Стикер -->
          <img
            v-if="currentSticker"
            class="history__preview-sticker"
            :src="assetUrl(currentSticker.image)"
            alt=""
          />

          <button class="history__save-btn" @click="saveCharacter">💾 Сохранить</button>
        </div>

        <!-- Справа: вертикальный слайдер нарядов -->
        <div class="history__outfits">
          <div class="history__outfits-title">Наряд</div>
          <AssetSlider
            v-model:selected-id="currentOutfitId"
            :assets="currentOutfits"
            :owned-ids="ownedAssets"
          />
        </div>
      </div>

      <!-- Нижние кнопки Фон / Стикер -->
      <div class="history__bottom-controls">
        <button class="history__ctrl-btn" @click="nextBackground">
          🖼 Фон: {{ currentBackground?.name ?? '—' }}
        </button>
        <button class="history__ctrl-btn" @click="nextSticker">
          ⭐ Стикер: {{ currentSticker?.name ?? '—' }}
        </button>
      </div>
    </section>

    <!-- ТОСТ "Сохранено" -->
    <Transition name="toast">
      <div v-if="savedToast" class="history__toast">Сохранено!</div>
    </Transition>

    <!-- МОДАЛКИ -->
    <ShopModal :visible="shopVisible" @close="shopVisible = false" />

    <!-- Финальное фото -->
    <Transition name="modal">
      <div v-if="finalPhotoVisible" class="final-overlay" @click.self="finalPhotoVisible = false">
        <div class="final">
          <button class="final__close" @click="finalPhotoVisible = false">✕</button>

          <div class="final__body">
            <!-- Три картинки персонажей -->
            <div class="final__chars">
              <div v-for="ch in characters" :key="ch.id" class="final__char">
                <img :src="assetUrl(ch.avatar)" :alt="ch.name" />
              </div>
            </div>
          </div>

          <!-- Отправить на почту -->
          <div class="final__mail">
            <label class="final__mail-label">Отправить на почту</label>
            <div class="final__mail-row">
              <input class="final__mail-input" type="email" placeholder="example@mail.ru" />
              <button class="final__mail-btn" title="Отправить">✉️</button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.history {
  min-height: 100vh;
  background: linear-gradient(180deg, #c9b88a 0%, #af9d6b 100%);
  color: #fff;
  padding: 24px 36px 48px;
  box-sizing: border-box;
}

/* HEADER */
.history__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 28px;
}
.history__back,
.history__shop-btn {
  padding: 12px 24px;
  border-radius: 14px;
  border: none;
  font-size: 18px;
  font-weight: 800;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.92);
  color: #8a6b2a;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
  transition: transform 0.12s;
}
.history__back:hover,
.history__shop-btn:hover {
  transform: translateY(-2px);
  background: #fff;
}

/* INFO */
.history__info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 24px 32px;
  margin-bottom: 28px;
}
.history__info-left h2 {
  margin: 0 0 12px;
  font-size: 22px;
}
.history__info-left p {
  margin: 6px 0;
  font-size: 17px;
}
.history__info-right {
  flex-shrink: 0;
}
.history__final-btn {
  padding: 18px 36px;
  border-radius: 16px;
  border: none;
  background: linear-gradient(180deg, #ffb347, #f39c12);
  color: #fff;
  font-size: 22px;
  font-weight: 900;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
  transition:
    transform 0.12s,
    filter 0.15s;
}
.history__final-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  filter: brightness(1.05);
}
.history__final-btn:disabled {
  background: #6b7a86;
  cursor: not-allowed;
  opacity: 0.7;
}

/* CUSTOM */
.history__custom {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 24px 32px;
}
.history__custom-title {
  margin: 0 0 20px;
  font-size: 22px;
}

.history__chars {
  display: flex;
  gap: 16px;
  justify-content: center;
  margin-bottom: 24px;
}
.history__char-btn {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: #fff;
  border: 4px solid transparent;
  cursor: pointer;
  overflow: hidden;
  padding: 0;
  transition:
    transform 0.12s,
    border-color 0.15s;
}
.history__char-btn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.history__char-btn:hover {
  transform: translateY(-3px);
}
.history__char-btn--active {
  border-color: #b39048;
}

.history__custom-body {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 24px;
  align-items: start;
}

.history__preview {
  position: relative;
  min-height: 420px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.history__preview-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}
.history__preview-char {
  position: relative;
  z-index: 1;
  max-width: 70%;
  max-height: 80%;
  object-fit: contain;
}
.history__preview-sticker {
  position: absolute;
  right: 16px;
  top: 16px;
  z-index: 2;
  width: 90px;
  height: 90px;
  object-fit: contain;
}
.history__save-btn {
  position: absolute;
  left: 16px;
  bottom: 16px;
  z-index: 3;
  padding: 12px 20px;
  border-radius: 12px;
  border: none;
  background: #b39048;
  color: #fff;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
}

.history__outfits {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.history__outfits-title {
  font-size: 16px;
  font-weight: 800;
  color: #fff;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.history__bottom-controls {
  display: flex;
  gap: 16px;
  justify-content: center;
  margin-top: 24px;
}
.history__ctrl-btn {
  padding: 14px 24px;
  border-radius: 14px;
  border: none;
  background: rgba(255, 255, 255, 0.92);
  color: #8a6b2a;
  font-size: 17px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
  transition:
    transform 0.12s,
    background 0.15s;
}
.history__ctrl-btn:hover {
  transform: translateY(-2px);
  background: #fff;
}

/* TOAST */
.history__toast {
  position: fixed;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  padding: 14px 28px;
  border-radius: 12px;
  background: #b39048;
  color: #fff;
  font-size: 18px;
  font-weight: 800;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  z-index: 500;
}
.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 0.2s,
    transform 0.2s;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 10px);
}

/* FINAL PHOTO MODAL */
.final-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.final {
  position: relative;
  width: min(1000px, 92vw);
  max-height: 92vh;
  overflow-y: auto;
  background: #f5ecd7;
  border-radius: 24px;
  padding: 36px 40px;
  color: #2a2a2a;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
}
.final__close {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: rgba(0, 0, 0, 0.08);
  font-size: 18px;
  cursor: pointer;
}
.final__body {
  display: flex;
  gap: 24px;
  margin-bottom: 24px;
}
.final__chars {
  flex: 1;
  display: flex;
  gap: 16px;
  justify-content: center;
  align-items: center;
}
.final__char {
  width: 180px;
  height: 220px;
  background: rgba(0, 0, 0, 0.06);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.final__char img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.final__mail {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.final__mail-label {
  font-size: 17px;
  font-weight: 700;
}
.final__mail-row {
  display: flex;
  gap: 10px;
  width: 100%;
  max-width: 460px;
}
.final__mail-input {
  flex: 1;
  padding: 12px 16px;
  border-radius: 12px;
  border: 2px solid #c9b88a;
  font-size: 16px;
  outline: none;
}
.final__mail-input:focus {
  border-color: #b39048;
}
.final__mail-btn {
  width: 50px;
  border-radius: 12px;
  border: none;
  background: #b39048;
  color: #fff;
  font-size: 22px;
  cursor: pointer;
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
