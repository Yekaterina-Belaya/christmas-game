import type { GameLayoutContext } from '~/layouts/game.vue'

export function useGameLayout(params: {
  progressCurrent: Ref<number>
  progressTotal: Ref<number>
  questTitle: Ref<string> | string
  questHint: Ref<string> | string
}) {
  const ctx: GameLayoutContext = {
    progressCurrent: params.progressCurrent,
    progressTotal: params.progressTotal,
    questTitle: typeof params.questTitle === 'string' ? ref(params.questTitle) : params.questTitle,
    questHint: typeof params.questHint === 'string' ? ref(params.questHint) : params.questHint,
  }

  provide('gameLayout', ctx)
  return ctx
}
