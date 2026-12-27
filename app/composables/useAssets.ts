// composables/useAssets.ts
import { useGameState } from './useGameState'

export type AssetCategory = 'outfit' | 'background' | 'sticker'

export interface Asset {
  id: number
  category: AssetCategory
  name: string
  price: number
  /** Путь относительно public/ (например 'images/history/...') */
  image: string
  /** Дополнительно: к какому персонажу относится наряд (1, 2, 3), иначе undefined */
  ownerId?: number
}

export interface CategoryMeta {
  key: AssetCategory
  label: string
}

export const CATEGORIES: CategoryMeta[] = [
  { key: 'outfit', label: 'Наряд' },
  { key: 'background', label: 'Фон' },
  { key: 'sticker', label: 'Стикер' },
]

/* ---------- Наряды (ownerId = id персонажа) ---------- */
const OUTFITS_BY_CHARACTER: Record<number, Asset[]> = {
  1: [
    {
      id: 1,
      category: 'outfit',
      ownerId: 1,
      name: 'По умолчанию',
      price: 0,
      image: 'images/history/characters/1/default.png',
    },
    {
      id: 2,
      category: 'outfit',
      ownerId: 1,
      name: 'Русский стиль',
      price: 50,
      image: 'images/history/characters/1/russian_style.png',
    },
    {
      id: 3,
      category: 'outfit',
      ownerId: 1,
      name: 'Огонь',
      price: 70,
      image: 'images/history/characters/1/fire.png',
    },
    {
      id: 4,
      category: 'outfit',
      ownerId: 1,
      name: 'Синий/серебро',
      price: 80,
      image: 'images/history/characters/1/blue_silver.png',
    },
    {
      id: 5,
      category: 'outfit',
      ownerId: 1,
      name: 'Новый год',
      price: 60,
      image: 'images/history/characters/1/new_year.png',
    },
    {
      id: 6,
      category: 'outfit',
      ownerId: 1,
      name: 'Щелкунчик',
      price: 90,
      image: 'images/history/characters/1/nutsknacker.png',
    },
  ],
  2: [
    {
      id: 7,
      category: 'outfit',
      ownerId: 2,
      name: 'По умолчанию',
      price: 0,
      image: 'images/history/characters/2/default.png',
    },
    {
      id: 8,
      category: 'outfit',
      ownerId: 2,
      name: 'Русский стиль',
      price: 50,
      image: 'images/history/characters/2/russian_style.png',
    },
    {
      id: 9,
      category: 'outfit',
      ownerId: 2,
      name: 'Огонь',
      price: 70,
      image: 'images/history/characters/2/fire.png',
    },
    {
      id: 10,
      category: 'outfit',
      ownerId: 2,
      name: 'Синий/серебро',
      price: 80,
      image: 'images/history/characters/2/blue_silver.png',
    },
    {
      id: 11,
      category: 'outfit',
      ownerId: 2,
      name: 'Новый год',
      price: 60,
      image: 'images/history/characters/2/new_year.png',
    },
    {
      id: 12,
      category: 'outfit',
      ownerId: 2,
      name: 'Щелкунчик',
      price: 90,
      image: 'images/history/characters/2/nutsknacker.png',
    },
  ],
  3: [
    {
      id: 13,
      category: 'outfit',
      ownerId: 3,
      name: 'По умолчанию',
      price: 0,
      image: 'images/history/characters/3/default.png',
    },
    {
      id: 14,
      category: 'outfit',
      ownerId: 3,
      name: 'Русский стиль',
      price: 50,
      image: 'images/history/characters/3/russian_style.png',
    },
    {
      id: 15,
      category: 'outfit',
      ownerId: 3,
      name: 'Огонь',
      price: 70,
      image: 'images/history/characters/3/fire.png',
    },
    {
      id: 16,
      category: 'outfit',
      ownerId: 3,
      name: 'Синий/серебро',
      price: 80,
      image: 'images/history/characters/3/blue_silver.png',
    },
    {
      id: 17,
      category: 'outfit',
      ownerId: 3,
      name: 'Новый год',
      price: 60,
      image: 'images/history/characters/3/new_year.png',
    },
    {
      id: 18,
      category: 'outfit',
      ownerId: 3,
      name: 'Щелкунчик',
      price: 90,
      image: 'images/history/characters/3/nutsknacker.png',
    },
  ],
}

/* ---------- Фоны ---------- */
const BACKGROUNDS: Asset[] = [
  {
    id: 101,
    category: 'background',
    name: 'Дед Мороз',
    price: 0,
    image: 'images/history/backgrounds/ded_moroz.png',
  },
  {
    id: 102,
    category: 'background',
    name: 'Москва',
    price: 50,
    image: 'images/history/backgrounds/moscow.png',
  },
  {
    id: 103,
    category: 'background',
    name: 'Красная площадь',
    price: 60,
    image: 'images/history/backgrounds/red_square.png',
  },
  {
    id: 104,
    category: 'background',
    name: 'Самара',
    price: 70,
    image: 'images/history/backgrounds/samara.png',
  },
]

/* ---------- Стикеры ---------- */
const STICKERS: Asset[] = [
  {
    id: 201,
    category: 'sticker',
    name: 'Синий/серебро номер',
    price: 0,
    image: 'images/history/stickers/blue_silver_number.png',
  },
  {
    id: 202,
    category: 'sticker',
    name: 'Синий/серебро',
    price: 40,
    image: 'images/history/stickers/blue_silver.png',
  },
  {
    id: 203,
    category: 'sticker',
    name: 'Золото номер',
    price: 50,
    image: 'images/history/stickers/gold_number.png',
  },
  {
    id: 204,
    category: 'sticker',
    name: 'Золото',
    price: 40,
    image: 'images/history/stickers/gold.png',
  },
  {
    id: 205,
    category: 'sticker',
    name: 'Красный номер',
    price: 50,
    image: 'images/history/stickers/red_number.png',
  },
  {
    id: 206,
    category: 'sticker',
    name: 'Красный',
    price: 40,
    image: 'images/history/stickers/red.png',
  },
  {
    id: 207,
    category: 'sticker',
    name: 'Русский стиль',
    price: 60,
    image: 'images/history/stickers/russian_style.png',
  },
]

/** Все ассеты одним списком */
const ASSETS: Asset[] = [...Object.values(OUTFITS_BY_CHARACTER).flat(), ...BACKGROUNDS, ...STICKERS]

/** Дефолтные бесплатные ассеты (по одному из каждой категории/персонажа) */
const DEFAULT_UNLOCKED = [
  1,
  7,
  13, // outfit по умолчанию для каждого персонажа
  101, // фон по умолчанию
  201, // стикер по умолчанию
]

export function useAssets() {
  const { coinsEarned } = useGameState()

  const ownedAssets = useState<number[]>('ownedAssets', () => [...DEFAULT_UNLOCKED])
  const characterAssets = useState<Record<number, number[]>>('characterAssets', () => ({}))

  const allAssets = computed(() => ASSETS)

  /** Наряды конкретного персонажа */
  function getOutfitsByCharacter(characterId: number): Asset[] {
    return OUTFITS_BY_CHARACTER[characterId] ?? []
  }

  function getBackgrounds(): Asset[] {
    return BACKGROUNDS
  }

  function getStickers(): Asset[] {
    return STICKERS
  }

  /** Универсальный геттер по категории (для обратной совместимости) */
  function getByCategory(category: AssetCategory, characterId?: number): Asset[] {
    if (category === 'outfit') {
      return characterId
        ? getOutfitsByCharacter(characterId)
        : Object.values(OUTFITS_BY_CHARACTER).flat()
    }
    if (category === 'background') return getBackgrounds()
    return getStickers()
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
    getOutfitsByCharacter,
    getBackgrounds,
    getStickers,
    getByCategory,
    isOwned,
    canAfford,
    buy,
    saveCharacterAssets,
    getCharacterAssets,
  }
}
