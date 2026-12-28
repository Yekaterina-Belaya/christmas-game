export type AssetCategory = 'outfit' | 'background' | 'sticker'

export interface Asset {
  id: number
  category: AssetCategory
  name: string
  /** Оставлено для совместимости, но покупка отключена */
  price: number
  /** Путь к большой картинке относительно public/ */
  image: string
  /** Путь к иконке категории относительно public/ */
  icon: string
  /** Для нарядов — id персонажа (1, 2, 3) */
  ownerId?: number
}

export interface CategoryMeta {
  key: AssetCategory
  label: string
  icon: string
}

export const CATEGORIES: CategoryMeta[] = [
  { key: 'outfit', label: 'Наряд', icon: './images/history/categories/default.png' },
  { key: 'background', label: 'Фон', icon: './images/history/categories/gift.png' },
  { key: 'sticker', label: 'Стикер', icon: './images/history/categories/silver.png' },
]

/* ---------- Иконки из history/categories ---------- */
const ICON = {
  default: './images/history/categories/default.png',
  fire: './images/history/categories/fire.png',
  gift: './images/history/categories/gift.png',
  nutsknacker: './images/history/categories/nutsknacker.png',
  russian: './images/history/categories/russian.png',
  silver: './images/history/categories/silver.png',
}

/* ---------- Наряды по персонажам ---------- */
const OUTFITS_BY_CHARACTER: Record<number, Asset[]> = {
  1: [
    {
      id: 1,
      category: 'outfit',
      ownerId: 1,
      name: 'По умолчанию',
      price: 0,
      image: './images/history/characters/1/default.png',
      icon: ICON.default,
    },
    {
      id: 2,
      category: 'outfit',
      ownerId: 1,
      name: 'Русский стиль',
      price: 0,
      image: './images/history/characters/1/russian_style.png',
      icon: ICON.russian,
    },
    {
      id: 3,
      category: 'outfit',
      ownerId: 1,
      name: 'Огонь',
      price: 0,
      image: './images/history/characters/1/fire.png',
      icon: ICON.fire,
    },
    {
      id: 4,
      category: 'outfit',
      ownerId: 1,
      name: 'Синий/серебро',
      price: 0,
      image: './images/history/characters/1/blue_silver.png',
      icon: ICON.silver,
    },
    {
      id: 5,
      category: 'outfit',
      ownerId: 1,
      name: 'Новый год',
      price: 0,
      image: './images/history/characters/1/new_year.png',
      icon: ICON.gift,
    },
    {
      id: 6,
      category: 'outfit',
      ownerId: 1,
      name: 'Щелкунчик',
      price: 0,
      image: './images/history/characters/1/nutsknacker.png',
      icon: ICON.nutsknacker,
    },
  ],
  2: [
    {
      id: 7,
      category: 'outfit',
      ownerId: 2,
      name: 'По умолчанию',
      price: 0,
      image: './images/history/characters/2/default.png',
      icon: ICON.default,
    },
    {
      id: 8,
      category: 'outfit',
      ownerId: 2,
      name: 'Русский стиль',
      price: 0,
      image: './images/history/characters/2/russian_style.png',
      icon: ICON.russian,
    },
    {
      id: 9,
      category: 'outfit',
      ownerId: 2,
      name: 'Огонь',
      price: 0,
      image: './images/history/characters/2/fire.png',
      icon: ICON.fire,
    },
    {
      id: 10,
      category: 'outfit',
      ownerId: 2,
      name: 'Синий/серебро',
      price: 0,
      image: './images/history/characters/2/blue_silver.png',
      icon: ICON.silver,
    },
    {
      id: 11,
      category: 'outfit',
      ownerId: 2,
      name: 'Новый год',
      price: 0,
      image: './images/history/characters/2/new_year.png',
      icon: ICON.gift,
    },
    {
      id: 12,
      category: 'outfit',
      ownerId: 2,
      name: 'Щелкунчик',
      price: 0,
      image: './images/history/characters/2/nutsknacker.png',
      icon: ICON.nutsknacker,
    },
  ],
  3: [
    {
      id: 13,
      category: 'outfit',
      ownerId: 3,
      name: 'По умолчанию',
      price: 0,
      image: './images/history/characters/3/default.png',
      icon: ICON.default,
    },
    {
      id: 14,
      category: 'outfit',
      ownerId: 3,
      name: 'Русский стиль',
      price: 0,
      image: './images/history/characters/3/russian_style.png',
      icon: ICON.russian,
    },
    {
      id: 15,
      category: 'outfit',
      ownerId: 3,
      name: 'Огонь',
      price: 0,
      image: './images/history/characters/3/fire.png',
      icon: ICON.fire,
    },
    {
      id: 16,
      category: 'outfit',
      ownerId: 3,
      name: 'Синий/серебро',
      price: 0,
      image: './images/history/characters/3/blue_silver.png',
      icon: ICON.silver,
    },
    {
      id: 17,
      category: 'outfit',
      ownerId: 3,
      name: 'Новый год',
      price: 0,
      image: './images/history/characters/3/new_year.png',
      icon: ICON.gift,
    },
    {
      id: 18,
      category: 'outfit',
      ownerId: 3,
      name: 'Щелкунчик',
      price: 0,
      image: './images/history/characters/3/nutsknacker.png',
      icon: ICON.nutsknacker,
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
    image: './images/history/backgrounds/ded_moroz.png',
    icon: ICON.gift,
  },
  {
    id: 102,
    category: 'background',
    name: 'Москва',
    price: 0,
    image: './images/history/backgrounds/moscow.png',
    icon: ICON.gift,
  },
  {
    id: 103,
    category: 'background',
    name: 'Красная площадь',
    price: 0,
    image: './images/history/backgrounds/red_square.png',
    icon: ICON.gift,
  },
  {
    id: 104,
    category: 'background',
    name: 'Самара',
    price: 0,
    image: './images/history/backgrounds/samara.png',
    icon: ICON.gift,
  },
]

/* ---------- Стикеры ---------- */
const STICKERS: Asset[] = [
  {
    id: 201,
    category: 'sticker',
    name: 'Синий/серебро номер',
    price: 0,
    image: './images/history/stickers/blue_silver_number.png',
    icon: ICON.silver,
  },
  {
    id: 202,
    category: 'sticker',
    name: 'Синий/серебро',
    price: 0,
    image: './images/history/stickers/blue_silver.png',
    icon: ICON.silver,
  },
  {
    id: 203,
    category: 'sticker',
    name: 'Золото номер',
    price: 0,
    image: './images/history/stickers/gold_number.png',
    icon: ICON.gift,
  },
  {
    id: 204,
    category: 'sticker',
    name: 'Золото',
    price: 0,
    image: './images/history/stickers/gold.png',
    icon: ICON.gift,
  },
  {
    id: 205,
    category: 'sticker',
    name: 'Красный номер',
    price: 0,
    image: './images/history/stickers/red_number.png',
    icon: ICON.fire,
  },
  {
    id: 206,
    category: 'sticker',
    name: 'Красный',
    price: 0,
    image: './images/history/stickers/red.png',
    icon: ICON.fire,
  },
  {
    id: 207,
    category: 'sticker',
    name: 'Русский стиль',
    price: 0,
    image: './images/history/stickers/russian_style.png',
    icon: ICON.russian,
  },
]

const ASSETS: Asset[] = [...Object.values(OUTFITS_BY_CHARACTER).flat(), ...BACKGROUNDS, ...STICKERS]

export function useAssets() {
  // Все ассеты доступны сразу
  const ownedAssets = useState<number[]>('ownedAssets', () => ASSETS.map((a) => a.id))
  const characterAssets = useState<Record<number, number[]>>('characterAssets', () => ({}))

  const allAssets = computed(() => ASSETS)

  function getOutfitsByCharacter(characterId: number): Asset[] {
    return OUTFITS_BY_CHARACTER[characterId] ?? []
  }
  function getBackgrounds(): Asset[] {
    return BACKGROUNDS
  }
  function getStickers(): Asset[] {
    return STICKERS
  }
  function getByCategory(category: AssetCategory, characterId?: number): Asset[] {
    if (category === 'outfit') {
      return characterId
        ? getOutfitsByCharacter(characterId)
        : Object.values(OUTFITS_BY_CHARACTER).flat()
    }
    return category === 'background' ? getBackgrounds() : getStickers()
  }

  // Заглушки для совместимости (покупка отключена)
  function isOwned(_id: number) {
    return true
  }
  function canAfford(_asset: Asset) {
    return true
  }
  function buy(_asset: Asset): boolean {
    return false
  }

  function saveCharacterAssets(characterId: number, ids: number[]) {
    characterAssets.value = { ...characterAssets.value, [characterId]: [...ids] }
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
