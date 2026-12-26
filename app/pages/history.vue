<!-- app/pages/history.vue -->
<script setup lang="ts">
import { useAssets, type AssetCategory } from '~/composables/useAssets'
import { useGameState } from '~/composables/useGameState'
import { useQuestsConfig } from '~/composables/useQuestsConfig'

const router = useRouter()
const { fulfilledQuests, coinsEarned } = useGameState()
const { quests } = useQuestsConfig()
const { categories, getByCategory, ownedAssets, saveCharacterAssets, getCharacterAssets } =
  useAssets()

/* ---------- Персонажи (те же три, что везде) ---------- */
const characters = [
  { id: 1, name: 'Снеговик', avatar: '⛄' },
  { id: 2, name: 'Эльф', avatar: '🧝' },
  { id: 3, name: 'Олень', avatar: '🦌' },
]

const activeCharacterId = ref(1)
const activeCategory = ref<AssetCategory>('hat')

/* ---------- Выбранные ассеты текущего персонажа ---------- */
const selectedByCategory = reactive<Record<AssetCategory, number | null>>({
  hat: null,
  hair: null,
  costume: null,
  hand: null,
  face: null,
  bg: null,
  text: null,
})

/* При переключении персонажа — подгружаем его сохранённый лук */
watch(
  activeCharacterId,
  (id) => {
    const saved = getCharacterAssets(id)
    for (const cat of categories) {
      const asset = getByCategory(cat.key).find((a) => saved.includes(a.id))
      selectedByCategory[cat.key] = asset?.id ?? null
    }
  },
  { immediate: true },
)

/* При смене категории — показываем выбранный ассет из категории */
const currentCategoryAssets = computed(() => getByCategory(activeCategory.value))
const currentSelectedId = computed({
  get: () => selectedByCategory[activeCategory.value],
  set: (v) => {
    selectedByCategory[activeCategory.value] = v
  },
})

/* ---------- Сохранение ---------- */
const savedToast = ref(false)
function saveCharacter() {
  const ids = categories
    .map((c) => selectedByCategory[c.key])
    .filter((id): id is number => id !== null)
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
    <GameHeader @back="goBack">
      <template #right>
        <button class="history__shop-btn" @click="shopVisible = true">🛒 Магазин</button>
      </template>
    </GameHeader>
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
          {{ ch.avatar }}
        </button>
      </div>

      <!-- Основная область -->
      <div class="history__custom-body">
        <!-- Слева: персонаж в полный рост + сохранить -->
        <div class="history__preview">
          <div class="history__preview-char">
            {{ characters.find((c) => c.id === activeCharacterId)?.avatar }}
          </div>
          <button class="history__save-btn" @click="saveCharacter">💾 Сохранить</button>
        </div>

        <!-- По центру: вертикальное меню категорий -->
        <div class="history__cat-menu">
          <AssetCategoryMenu
            v-model="activeCategory"
            :categories="categories"
            orientation="vertical"
          />
        </div>

        <!-- Справа: вертикальный слайдер ассетов -->
        <AssetSlider
          v-model:selected-id="currentSelectedId"
          :assets="currentCategoryAssets"
          :owned-ids="ownedAssets"
        />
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
                {{ ch.avatar }}
              </div>
            </div>

            <!-- Справа: выбор фона -->
            <div class="final__bg-select">
              <AssetCategoryMenu
                :categories="[categories.find((c) => c.key === 'bg')!]"
                model-value="bg"
                orientation="vertical"
                @update:model-value="() => {}"
              />
              <div class="final__bg-list">
                <button
                  v-for="a in getByCategory('bg')"
                  :key="a.id"
                  class="final__bg-item"
                  :disabled="!ownedAssets.includes(a.id)"
                  :class="{ 'final__bg-item--locked': !ownedAssets.includes(a.id) }"
                >
                  {{ a.icon }}
                </button>
              </div>
            </div>
          </div>

          <!-- Снизу: выбор текста -->
          <div class="final__text-select">
            <button
              v-for="a in getByCategory('text')"
              :key="a.id"
              class="final__text-item"
              :disabled="!ownedAssets.includes(a.id)"
              :class="{ 'final__text-item--locked': !ownedAssets.includes(a.id) }"
            >
              {{ a.icon }} {{ a.name }}
            </button>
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
  background: linear-gradient(180deg, #1b3a5c 0%, #2d5f8a 100%);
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
  color: #1b3a5c;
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
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: 4px solid rgba(255, 255, 255, 0.5);
  background: #fff;
  font-size: 32px;
  cursor: pointer;
  transition:
    transform 0.12s,
    border-color 0.15s;
}
.history__char-btn:hover {
  transform: translateY(-3px);
}
.history__char-btn--active {
  border-color: #b39048;
}

.history__custom-body {
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 24px;
  align-items: start;
}

.history__preview {
  position: relative;
  min-height: 420px;
  border-radius: 16px;
  background: rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 180px;
}
.history__preview-char {
  line-height: 1;
}
.history__save-btn {
  position: absolute;
  left: 16px;
  bottom: 16px;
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
.history__save-btn:hover {
  background: #b39048;
}

.history__cat-menu {
  max-height: 420px;
  overflow-y: auto;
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
  font-size: 160px;
  line-height: 1;
  background: rgba(0, 0, 0, 0.06);
  border-radius: 16px;
  padding: 16px;
}
.final__bg-select {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}
.final__bg-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 260px;
  overflow-y: auto;
}
.final__bg-item {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  border: 2px solid transparent;
  background: #fff;
  font-size: 28px;
  cursor: pointer;
}
.final__bg-item--locked {
  filter: grayscale(1);
  opacity: 0.5;
  cursor: not-allowed;
}

.final__text-select {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 24px;
}
.final__text-item {
  padding: 10px 18px;
  border-radius: 12px;
  border: none;
  background: #fff;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
}
.final__text-item--locked {
  filter: grayscale(1);
  opacity: 0.5;
  cursor: not-allowed;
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
.final__mail-btn:hover {
  background: #b39048;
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
