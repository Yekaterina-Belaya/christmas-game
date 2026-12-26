// composables/useGameState.ts
export const useGameState = () => {
  const fulfilledQuests = useState<number[]>('fulfilledQuests', () => [])
  const coinsEarned = useState<number>('coinsEarned', () => 0)

  const fulfillQuest = (questId: number, reward: number) => {
    if (!fulfilledQuests.value.includes(questId)) {
      fulfilledQuests.value = [...fulfilledQuests.value, questId]
      coinsEarned.value += reward
    }
  }

  return { fulfilledQuests, coinsEarned, fulfillQuest }
}
