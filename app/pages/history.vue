<!-- app/pages/history.vue -->
<script setup lang="ts">
import emailjs from '@emailjs/browser'
import { toJpeg } from 'html-to-image'

import AssetSlider from '~/components/story/AssetSlider.vue'
import { useAssets } from '~/composables/useAssets'
import { useGameState } from '~/composables/useGameState'
import { useQuestsConfig } from '~/composables/useQuestsConfig'

/* ---------- EmailJS конфиг (замените на свои значения) ---------- */
const EMAILJS_SERVICE_ID = 'service_sgzu8t7'
const EMAILJS_TEMPLATE_ID = 'template_rtejs0w' // ← ваш Template ID
const EMAILJS_PUBLIC_KEY = 'mc7o82ioNve3hNyiu' // ← ваш Public Key
const PHOTO_VAR_NAME = 'photo' // имя переменной в HTML-шаблоне письма

const router = useRouter()
const { fulfilledQuests } = useGameState()
const { quests } = useQuestsConfig()
const { ownedAssets, getOutfitsByCharacter, getBackgrounds, getStickers, getCharacterAssets } =
  useAssets()

const baseURL = useRuntimeConfig().app.baseURL
function assetUrl(path: string) {
  const clean = path.replace(/^\.\//, '')
  return `${baseURL}${clean}`
}

/* ---------- Персонажи ---------- */
const characters = [
  { id: 1, name: 'Игрок 1', avatar: 'images/history/characters/avatars/1.png' },
  { id: 2, name: 'Игрок 2', avatar: 'images/history/characters/avatars/2.png' },
  { id: 3, name: 'Игрок 3', avatar: 'images/history/characters/avatars/3.png' },
]

const activeCharacterId = ref(1)

/* ---------- Выбранные ассеты ---------- */
const selectedOutfitByCharacter = reactive<Record<number, number | null>>({
  1: null,
  2: null,
  3: null,
})
const selectedBackgroundId = ref<number | null>(null)
const selectedStickerId = ref<number | null>(null)

/* Подтягиваем сохранённый наряд персонажа */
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

/* Дефолтные фон и стикер */
onMounted(() => {
  const bg = getBackgrounds()[0]
  if (bg) selectedBackgroundId.value = bg.id
  const st = getStickers()[0]
  if (st) selectedStickerId.value = st.id
})

/* Текущие списки */
const currentOutfits = computed(() => getOutfitsByCharacter(activeCharacterId.value))

const currentOutfitId = computed({
  get: () => selectedOutfitByCharacter[activeCharacterId.value] ?? null,
  set: (v) => {
    selectedOutfitByCharacter[activeCharacterId.value] = v
  },
})

const currentBackground = computed(() => {
  const list = getBackgrounds()
  return list.find((a) => a.id === selectedBackgroundId.value) ?? list[0] ?? null
})

const currentSticker = computed(() => {
  const list = getStickers()
  return list.find((a) => a.id === selectedStickerId.value) ?? list[0] ?? null
})

/* Наряд каждого персонажа для превью-тройки */
function outfitOfCharacter(id: number) {
  const outfits = getOutfitsByCharacter(id)
  const selectedId = selectedOutfitByCharacter[id]
  return outfits.find((a) => a.id === selectedId) ?? outfits[0] ?? null
}

/* ---------- Переключение фона / стикера ---------- */
function nextBackground() {
  const list = getBackgrounds()
  if (!list.length) return
  const idx = list.findIndex((a) => a.id === selectedBackgroundId.value)
  selectedBackgroundId.value = list[(idx + 1) % list.length]!.id
}

function nextSticker() {
  const list = getStickers()
  if (!list.length) return
  const idx = list.findIndex((a) => a.id === selectedStickerId.value)
  selectedStickerId.value = list[(idx + 1) % list.length]!.id
}

/* ---------- Финальное фото ---------- */
const finalPhotoVisible = ref(false)
const allQuestsDone = computed(
  () => quests.length > 0 && quests.every((q) => fulfilledQuests.value.includes(q.id)),
)

const previewFrameRef = ref<HTMLElement | null>(null)
const emailInput = ref('')
const sending = ref(false)
const sent = ref(false)
const sendError = ref('')

/** Снимок блока превью (без кнопок и слайдера) */
async function capturePreview(): Promise<string> {
  if (!previewFrameRef.value) return ''
  return await toJpeg(previewFrameRef.value, {
    quality: 0.5,
    pixelRatio: 1,
    cacheBust: true,
    backgroundColor: '#af9d6b',
    filter: (node) => {
      // Исключаем элементы с data-no-capture (на всякий случай)
      if (node instanceof HTMLElement && node.dataset.noCapture !== undefined) return false
      return true
    },
  })
}

/** Сжатие base64-JPEG до maxWidth, чтобы уложиться в лимит EmailJS */
function compressDataUrl(dataUrl: string, maxWidth = 400, quality = 0.5): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      const ratio = Math.min(1, maxWidth / img.width)
      const w = Math.round(img.width * ratio)
      const h = Math.round(img.height * ratio)

      const canvas = document.createElement('canvas')
      canvas.width = w
      canvas.height = h
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        reject(new Error('Не удалось получить canvas context'))
        return
      }
      ctx.drawImage(img, 0, 0, w, h)
      resolve(canvas.toDataURL('image/jpeg', quality))
    }
    img.onerror = () => reject(new Error('Не удалось загрузить изображение'))
    img.src = dataUrl
  })
}

async function sendPhotoByEmail() {
  if (sending.value) return
  sendError.value = ''
  sent.value = false

  const email = emailInput.value.trim()
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    sendError.value = 'Введите корректный email'
    return
  }

  sending.value = true
  try {
    const raw = await capturePreview()
    if (!raw) throw new Error('Не удалось сделать скриншот')

    // Сжимаем, чтобы уложиться в бесплатный лимит EmailJS (~50 КБ)
    const photo = await compressDataUrl(raw, 400, 0.5)

    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        to_email: email,
        reply_to: email,
        subject: 'Ваше финальное новогоднее фото',
        message: 'Ваше финальное фото во вложении (встроено в письмо).',
        [PHOTO_VAR_NAME]: photo, // в HTML-шаблоне: <img src="{{photo}}">
      },
      EMAILJS_PUBLIC_KEY,
    )

    sent.value = true
    emailInput.value = ''
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    console.error(err)
    sendError.value = err?.text || err?.message || 'Ошибка отправки. Попробуйте ещё раз.'
  } finally {
    sending.value = false
  }
}

function openFinalPhoto() {
  sent.value = false
  sendError.value = ''
  emailInput.value = ''
  finalPhotoVisible.value = true
}

function goBack() {
  router.push('/')
}
</script>

<template>
  <div class="history">
    <!-- ВЕРХ -->
    <header class="history__header">
      <button class="history__back" @click="goBack">← Назад</button>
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
      </div>
      <div class="history__info-right">
        <button class="history__final-btn" :disabled="!allQuestsDone" @click="openFinalPhoto">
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
        <!-- Слева: превью + отдельно кнопки под ним -->
        <div class="history__preview-col">
          <!-- Блок, который идёт на скриншот -->
          <div ref="previewFrameRef" class="history__preview">
            <img
              v-if="currentBackground"
              class="history__preview-bg"
              :src="assetUrl(currentBackground.image)"
              alt=""
              crossorigin="anonymous"
            />

            <div class="history__preview-row">
              <div
                v-for="ch in characters"
                :key="ch.id"
                class="history__preview-slot"
                :class="{ 'history__preview-slot--active': activeCharacterId === ch.id }"
              >
                <img
                  v-if="outfitOfCharacter(ch.id)"
                  class="history__preview-char"
                  :src="assetUrl(outfitOfCharacter(ch.id)!.image)"
                  :alt="ch.name"
                  crossorigin="anonymous"
                />
              </div>
            </div>

            <img
              v-if="currentSticker"
              class="history__preview-sticker"
              :src="assetUrl(currentSticker.image)"
              alt=""
              crossorigin="anonymous"
            />
          </div>

          <!-- Кнопки управления — ВНЕ скриншота -->
          <div class="history__controls">
            <button class="history__ctrl-btn" @click="nextBackground">Фон</button>
            <button class="history__ctrl-btn" @click="nextSticker">Стикер</button>
          </div>
        </div>

        <!-- Справа: вертикальный слайдер нарядов текущего персонажа -->
        <div class="history__outfits">
          <div class="history__outfits-title">Наряд</div>
          <AssetSlider
            v-model:selected-id="currentOutfitId"
            :assets="currentOutfits"
            :owned-ids="ownedAssets"
            :base-url="baseURL"
          />
        </div>
      </div>
    </section>

    <!-- Финальное фото -->
    <Transition name="modal">
      <div v-if="finalPhotoVisible" class="final-overlay" @click.self="finalPhotoVisible = false">
        <div class="final">
          <button class="final__close" @click="finalPhotoVisible = false">✕</button>

          <div class="final__body">
            <div class="final__chars">
              <div v-for="ch in characters" :key="ch.id" class="final__char">
                <img :src="assetUrl(ch.avatar)" :alt="ch.name" />
              </div>
            </div>
          </div>

          <div class="final__mail">
            <label class="final__mail-label">Отправить на почту</label>
            <div class="final__mail-row">
              <input
                v-model="emailInput"
                class="final__mail-input"
                type="email"
                placeholder="example@mail.ru"
                :disabled="sending"
              />
              <button
                class="final__mail-btn"
                title="Отправить"
                :disabled="sending"
                @click="sendPhotoByEmail"
              >
                {{ sending ? '⏳' : '✉️' }}
              </button>
            </div>
            <p v-if="sent" class="final__msg final__msg--ok">Письмо отправлено!</p>
            <p v-if="sendError" class="final__msg final__msg--err">{{ sendError }}</p>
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
.history__back {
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
.history__back:hover {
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

/* Превью */
.history__preview-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: stretch;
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

.history__preview-row {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 0;
  padding: 0 16px;
  max-width: 100%;
}
.history__preview-slot {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  padding: 8px 4px 14px;
  transition:
    filter 0.15s,
    transform 0.15s;
}
.history__preview-char {
  max-height: 400px;
  max-width: 160px;
  height: 400px;
  width: auto;
  object-fit: contain;
  display: block;
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.25));
  transition:
    filter 0.15s,
    transform 0.15s;
}
.history__preview-slot--active .history__preview-char {
  transform: translateY(-4px) scale(1.04);
  filter: drop-shadow(0 0 14px rgba(255, 215, 100, 0.9)) drop-shadow(0 6px 12px rgba(0, 0, 0, 0.25));
}

.history__preview-sticker {
  position: absolute;
  z-index: 2;
  width: auto;
  height: 155px;
  -o-object-fit: contain;
  object-fit: contain;
  bottom: -85px;
  left: 50%;
  transform: translate(-50%, -50%);
}

/* Кнопки под превью */
.history__controls {
  display: flex;
  gap: 16px;
  justify-content: center;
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
.final__mail-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.final__msg {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
}
.final__msg--ok {
  color: #2f8f4d;
}
.final__msg--err {
  color: #c33b3b;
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
