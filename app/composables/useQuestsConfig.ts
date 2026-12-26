export interface QuestInfo {
  id: number
  title: string
  reward: number
  route: string
}

export const useQuestsConfig = () => {
  const quests: QuestInfo[] = [
    { id: 1, title: 'Загадки', reward: 30, route: '/quest-1' },
    { id: 2, title: 'Печеньки в банке', reward: 150, route: '/quest-2' },
    { id: 3, title: 'Викторина', reward: 30, route: '/quest-3' },
    { id: 4, title: 'Геогессер', reward: 30, route: '/quest-4' },
  ]
  return { quests }
}
