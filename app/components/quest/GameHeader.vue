<script setup lang="ts">
  const emit = defineEmits<{
    back: []
  }>()
</script>

<template>
  <header class="game-header">
    <!-- Верхняя строка: назад -->
    <div class="game-header__top">
      <button class="game-header__back" @click="emit('back')">← На главную</button>
    </div>

    <!-- Нижняя строка: карта / центр / название -->
    <div class="game-header__bottom">
      <div class="game-header__left">
        <slot name="left" />
      </div>
      <div class="game-header__center">
        <slot name="center" />
      </div>
      <div class="game-header__right">
        <slot name="right" />
      </div>
    </div>
  </header>
</template>

<style scoped>
  .game-header {
    position: relative;
    z-index: 10;
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 20px 32px 16px;
    flex-shrink: 0;
  }

  .game-header__top {
    display: flex;
    justify-content: flex-start;
  }

  .game-header__back {
    padding: 12px 24px;
    border-radius: 14px;
    border: none;
    background: rgba(255, 255, 255, 0.92);
    color: #1b3a5c;
    font-size: 18px;
    font-weight: 800;
    cursor: pointer;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
    transition:
      transform 0.12s,
      background 0.15s;
  }
  .game-header__back:hover {
    background: #fff;
    transform: translateY(-2px);
  }

  .game-header__bottom {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 24px;
  }
  .game-header__left {
    display: flex;
    justify-content: flex-start;
  }
  .game-header__center {
    display: flex;
    justify-content: center;
  }
  .game-header__right {
    display: flex;
    justify-content: flex-end;
  }
</style>
