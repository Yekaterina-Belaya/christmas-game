<!-- components/HomeHeader.vue -->
<script setup lang="ts">
const emit = defineEmits<{
  history: []
}>()
</script>

<template>
  <header class="home-header">
    <div class="home-header__left">
      <button class="home-header__history-btn" @click="emit('history')">📜 Моя история</button>
    </div>
  </header>
</template>

<style scoped>
.home-header {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 28px 36px;
  flex-shrink: 0;
}

.home-header__history-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  border-radius: 14px;
  border: none;
  background: rgb(213 193 153 / 92%);
  color: #3c250a;
  font-size: 20px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.3);
  transition:
    transform 0.15s,
    background 0.15s;
}
.home-header__history-btn:hover {
  background: #ead4bc;
  transform: translateY(-2px);
}
</style>
