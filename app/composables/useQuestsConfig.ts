export interface QuestInfo {
  id: number
  title: string
  reward: number
  route: string
}

export const useQuestsConfig = () => {
  const quests: QuestInfo[] = [
    { id: 1, title: 'Печеньки в банке', reward: 150, route: '/quest-1' },
    { id: 2, title: 'Загадки', reward: 30, route: '/quest-2' },
    // сюда добавляются остальные квесты
  ]
  return { quests }
}
