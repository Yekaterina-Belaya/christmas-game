import { useGameState } from './useGameState'

// composables/useAssets.ts
export type AssetCategory =
  | 'hat' // головной убор
  | 'hair' // волосы
  | 'costume' // костюм
  | 'hand' // что-то в руке
  | 'face' // выражение лица
  | 'bg' // задний фон
  | 'text' // текст

export interface Asset {
  id: number
  category: AssetCategory
  name: string
  price: number
  icon: string // эмодзи или путь к иконке
}

export interface CategoryMeta {
  key: AssetCategory
  label: string
  icon: string
}

export const CATEGORIES: CategoryMeta[] = [
  { key: 'hat', label: 'Головной убор', icon: '🎩' },
  { key: 'hair', label: 'Волосы', icon: '💇' },
  { key: 'costume', label: 'Костюм', icon: '👕' },
  { key: 'hand', label: 'В руке', icon: '✋' },
  { key: 'face', label: 'Выражение лица', icon: '😊' },
  { key: 'bg', label: 'Задний фон', icon: '🖼️' },
  { key: 'text', label: 'Текст', icon: '✍️' },
]

/**
 * Каталог ассетов. id идут по порядку категорий:
 * hat — 1..N, hair — N+1.., и т.д.
 */
const ASSETS: Asset[] = [
  // hat
  { id: 1, category: 'hat', name: 'Колпак', price: 50, icon: '🎅' },
  { id: 2, category: 'hat', name: 'Шапка-ушанка', price: 80, icon: '🧢' },
  { id: 3, category: 'hat', name: 'Корона', price: 120, icon: '👑' },
  { id: 4, category: 'hat', name: 'Венок', price: 60, icon: '🌿' },
  // hair
  { id: 5, category: 'hair', name: 'Кудри', price: 40, icon: '🦱' },
  { id: 6, category: 'hair', name: 'Коса', price: 55, icon: '🪢' },
  { id: 7, category: 'hair', name: 'Короткая', price: 30, icon: '💇' },
  // costume
  { id: 8, category: 'costume', name: 'Шуба', price: 100, icon: '🧥' },
  { id: 9, category: 'costume', name: 'Свитер', price: 70, icon: '👕' },
  { id: 10, category: 'costume', name: 'Костюм эльфа', price: 130, icon: '🧝' },
  // hand
  { id: 11, category: 'hand', name: 'Посох', price: 90, icon: '🪄' },
  { id: 12, category: 'hand', name: 'Подарок', price: 45, icon: '🎁' },
  { id: 13, category: 'hand', name: 'Фонарик', price: 35, icon: '🔦' },
  // face
  { id: 14, category: 'face', name: 'Улыбка', price: 20, icon: '😄' },
  { id: 15, category: 'face', name: 'Хитрый прищур', price: 25, icon: '😏' },
  { id: 16, category: 'face', name: 'Изумление', price: 25, icon: '😮' },
  // bg
  { id: 17, category: 'bg', name: 'Зимний лес', price: 150, icon: '🌲' },
  { id: 18, category: 'bg', name: 'Камин', price: 140, icon: '🔥' },
  { id: 19, category: 'bg', name: 'Снежная ночь', price: 160, icon: '🌌' },
  { id: 20, category: 'bg', name: 'Улица', price: 110, icon: '🏙️' },
  // text
  { id: 21, category: 'text', name: 'С Рождеством!', price: 60, icon: '🎄' },
  { id: 22, category: 'text', name: 'С Новым годом!', price: 60, icon: '🎆' },
  { id: 23, category: 'text', name: 'Волшебства!', price: 50, icon: '✨' },
]

const DEFAULT_UNLOCKED = [1, 5, 8, 11, 14, 17, 21] // стартовые бесплатные по одному из категории

export function useAssets() {
  const { coinsEarned } = useGameState()

  /** Купленные/доступные ассеты (id) */
  const ownedAssets = useState<number[]>('ownedAssets', () => [...DEFAULT_UNLOCKED])

  /** Сохранённые луки персонажей: { [characterId]: number[] } */
  const characterAssets = useState<Record<number, number[]>>('characterAssets', () => ({}))

  const allAssets = computed(() => ASSETS)

  function getByCategory(category: AssetCategory) {
    return ASSETS.filter((a) => a.category === category)
  }

  function isOwned(id: number) {
    return ownedAssets.value.includes(id)
  }

  function canAfford(asset: Asset) {
    return coinsEarned.value >= asset.price
  }

  function buy(asset: Asset): boolean {
    if (isOwned(asset.id)) return false
    if (!canAfford(asset)) return false
    coinsEarned.value -= asset.price
    ownedAssets.value = [...ownedAssets.value, asset.id]
    return true
  }

  function saveCharacterAssets(characterId: number, ids: number[]) {
    characterAssets.value = {
      ...characterAssets.value,
      [characterId]: [...ids],
    }
  }

  function getCharacterAssets(characterId: number): number[] {
    return characterAssets.value[characterId] ?? []
  }

  return {
    allAssets,
    categories: CATEGORIES,
    ownedAssets,
    characterAssets,
    getByCategory,
    isOwned,
    canAfford,
    buy,
    saveCharacterAssets,
    getCharacterAssets,
  }
}
