import { Ionicons } from '@expo/vector-icons';

export interface CategoryDef {
  key: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export const CATEGORIES: CategoryDef[] = [
  { key: 'produce', label: 'Produce', icon: 'leaf-outline', color: '#34D399' },
  { key: 'dairy', label: 'Dairy', icon: 'water-outline', color: '#60A5FA' },
  { key: 'bakery', label: 'Bakery', icon: 'cafe-outline', color: '#FBBF24' },
  { key: 'meat', label: 'Meat & Fish', icon: 'restaurant-outline', color: '#FB7185' },
  { key: 'pantry', label: 'Pantry', icon: 'basket-outline', color: '#A78BFA' },
  { key: 'frozen', label: 'Frozen', icon: 'snow-outline', color: '#67E8F9' },
  { key: 'drinks', label: 'Drinks', icon: 'wine-outline', color: '#F472B6' },
  { key: 'household', label: 'Household', icon: 'home-outline', color: '#818CF8' },
  { key: 'personal', label: 'Personal Care', icon: 'sparkles-outline', color: '#E879F9' },
  { key: 'other', label: 'Other', icon: 'pricetag-outline', color: '#94A3B8' },
];

export function getCategory(key: string): CategoryDef {
  return CATEGORIES.find((c) => c.key === key) ?? CATEGORIES[CATEGORIES.length - 1];
}
