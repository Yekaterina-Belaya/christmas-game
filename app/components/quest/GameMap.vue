<script setup lang="ts">
import { useGameState } from '~/composables/useGameState'
import { useQuestsConfig } from '~/composables/useQuestsConfig'

const { fulfilledQuests } = useGameState()
const { quests } = useQuestsConfig()

const open = ref(false)

function isDone(id: number) {
  return fulfilledQuests.value.includes(id)
}
</script>

<template>
  <div class="game-map">
    <button class="game-map__btn" aria-label="Карта квестов" @click="open = true">🗺️</button>

    <Transition name="fade">
      <div v-if="open" class="game-map__overlay" @click.self="open = false">
        <div class="game-map__modal">
          <button class="game-map__close" @click="open = false">✕</button>
          <h3 class="game-map__title">Карта квестов</h3>
          <ul class="game-map__list">
            <li
              v-for="q in quests"
              :key="q.id"
              class="game-map__item"
              :class="{ 'game-map__item--done': isDone(q.id) }"
            >
              <NuxtLink :to="q.route" class="game-map__link" @click="open = false">
                <span class="game-map__check">{{ isDone(q.id) ? '✅' : '⬜' }}</span>
                <span class="game-map__name">{{ q.title }}</span>
                <span class="game-map__reward">+{{ q.reward }} 🪙</span>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.game-map {
  position: relative;
}

.game-map__btn {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.9);
  font-size: 28px;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);
}
.game-map__btn:hover {
  background: #fff;
}

.game-map__overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 900;
}
.game-map__modal {
  position: relative;
  background: #f5ecd7;
  border-radius: 20px;
  padding: 36px 40px;
  min-width: 420px;
  max-width: 560px;
  color: #333;
}
.game-map__close {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: none;
  background: rgba(0, 0, 0, 0.08);
  cursor: pointer;
}
.game-map__title {
  margin: 0 0 18px;
  font-size: 24px;
  text-align: center;
}
.game-map__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.game-map__link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 12px;
  background: #fff;
  text-decoration: none;
  color: inherit;
  font-size: 18px;
}
.game-map__link:hover {
  background: #fff8e8;
}
.game-map__item--done .game-map__name {
  text-decoration: line-through;
  opacity: 0.6;
}
.game-map__name {
  flex: 1;
}
.game-map__reward {
  font-weight: 700;
  color: #b8860b;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
