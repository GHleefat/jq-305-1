import type { CharacterOption, SceneOption, ThemeOption } from '@/types';

export const characterOptions: CharacterOption[] = [
  {
    id: 'rabbit',
    name: '小兔子',
    emoji: '🐰',
    description: '活泼可爱，喜欢蹦蹦跳跳',
    color: 'from-pink-200 to-pink-300',
  },
  {
    id: 'bear',
    name: '小熊',
    emoji: '🐻',
    description: '憨厚温暖，最爱吃蜂蜜',
    color: 'from-amber-200 to-amber-300',
  },
];

export const sceneOptions: SceneOption[] = [
  {
    id: 'forest',
    name: '神秘森林',
    emoji: '🌲',
    description: '郁郁葱葱的大森林，藏着许多秘密',
    bgGradient: 'from-green-200 via-emerald-200 to-teal-200',
  },
  {
    id: 'seaside',
    name: '美丽海边',
    emoji: '🌊',
    description: '金色沙滩和蔚蓝大海，海风轻轻吹',
    bgGradient: 'from-sky-200 via-cyan-200 to-blue-200',
  },
];

export const themeOptions: ThemeOption[] = [
  {
    id: 'friendship',
    name: '友谊',
    emoji: '🤝',
    description: '关于好朋友之间温暖的故事',
    color: 'from-rose-200 to-pink-200',
  },
  {
    id: 'bravery',
    name: '勇敢',
    emoji: '💪',
    description: '面对困难时鼓起勇气的冒险故事',
    color: 'from-orange-200 to-yellow-200',
  },
];
