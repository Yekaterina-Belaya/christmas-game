<!-- components/BuffIcon.vue -->
<script setup lang="ts">
export type BuffType = 'hat' | 'snowflake' | 'ball' | 'cookie' | 'key' | 'coin' | 'clover'

const props = defineProps<{
  type: BuffType
  count: number
}>()

const BUFF_META: Record<BuffType, { icon: string; name: string; desc: string }> = {
  hat: { icon: '🎩', name: 'Шляпа', desc: 'Разовая возможность переиграть часть квиза' },
  snowflake: { icon: '❄️', name: 'Снежинка', desc: 'Возможность заморозить время' },
  ball: { icon: '🔮', name: 'Волшебный шар', desc: 'Возможность посмотреть подсказку' },
  cookie: { icon: '🍪', name: 'Печенька', desc: 'Печенька' },
  key: { icon: '🔑', name: 'Ключ', desc: 'Ключ' },
  coin: { icon: '🪙', name: 'Монеты', desc: 'Монеты' },
  clover: { icon: '🍀', name: 'Клевер', desc: 'Удача: один неправильный ответ будет прощён' },
}

const meta = computed(() => BUFF_META[props.type])
const hovered = ref(false)
</script>

<template>
  <div class="buff" @mouseenter="hovered = true" @mouseleave="hovered = false">
    <div class="buff__icon">
      {{ meta.icon }}
      <span v-if="count > 0" class="buff__badge">{{ count }}</span>
    </div>
    <Transition name="tip">
      <div v-if="hovered" class="buff__tooltip">
        <b>{{ meta.name }}</b>
        <span>{{ meta.desc }}</span>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.buff {
  position: relative;
}
.buff__icon {
  position: relative;
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.85);
  font-size: 28px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
}
.buff__badge {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: 999px;
  background: #d64545;
  color: #fff;
  font-size: 12px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}
.buff__tooltip {
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%);
  width: 220px;
  padding: 10px 14px;
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.88);
  color: #fff;
  font-size: 13px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  z-index: 30;
}
.tip-enter-active,
.tip-leave-active {
  transition: opacity 0.15s;
}
.tip-enter-from,
.tip-leave-to {
  opacity: 0;
}
</style>
