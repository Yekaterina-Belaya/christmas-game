<!-- app/layouts/game.vue -->
<script setup lang="ts">
export interface GameLayoutContext {
  progressCurrent: Ref<number>
  progressTotal: Ref<number>
  questTitle: Ref<string>
  questHint: Ref<string>
}

const ctx = inject<GameLayoutContext | null>('gameLayout', null)
const router = useRouter()

const progressCurrent = computed(() => ctx?.progressCurrent.value ?? 0)
const progressTotal = computed(() => ctx?.progressTotal.value ?? 0)
const questTitle = computed(() => ctx?.questTitle.value ?? 'Квест')
const questHint = computed(() => ctx?.questHint.value ?? '')

const activeCharacter = ref(1)

function goHome() {
  router.push('/')
}
</script>

<template>
  <div class="game-layout">
    <GameHeader @back="goHome">
      <template #left>
        <GameMap />
      </template>

      <template #center>
        <ProgressBar :current="progressCurrent" :total="progressTotal" label="Вопросы" />
      </template>

      <template #right>
        <QuestTitle :title="questTitle" :hint="questHint" />
      </template>
    </GameHeader>

    <main class="game-layout__content">
      <slot />
    </main>

    <footer class="game-layout__footer">
      <CharacterPanel
        :active-id="activeCharacter"
        @select="(id: number) => (activeCharacter = id)"
      />
    </footer>
  </div>
</template>

<style scoped>
.game-layout {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #1b3a5c 0%, #2d5f8a 100%);
  color: #fff;
}
.game-layout__content {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 32px;
  overflow: hidden;
}
.game-layout__footer {
  display: flex;
  justify-content: center;
  padding: 20px 32px 28px;
  flex-shrink: 0;
}
</style>
