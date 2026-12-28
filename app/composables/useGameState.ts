export const useGameState = () => {
  const fulfilledQuests = useState<number[]>('fulfilledQuests', () => [])

  const fulfillQuest = (questId: number) => {
    if (!fulfilledQuests.value.includes(questId)) {
      fulfilledQuests.value = [...fulfilledQuests.value, questId]
    }
  }

  return { fulfilledQuests, fulfillQuest }
}
