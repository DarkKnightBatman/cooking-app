import { DEFAULT_PANTRY_STAPLES } from './recipes.js';

const STORAGE_KEYS = {
  pantry: 'mise_pantry_v1',
  favorites: 'mise_favorites_v1',
  grocery: 'mise_grocery_v1',
  mealPlan: 'mise_meal_plan_v1',
  customRecipes: 'mise_custom_recipes_v1',
  notes: 'mise_recipe_notes_v1',
  unitSystem: 'mise_unit_system_v1',
};

function safeParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function loadState() {
  return {
    pantry: safeParse(localStorage.getItem(STORAGE_KEYS.pantry), [...DEFAULT_PANTRY_STAPLES]),
    favorites: safeParse(localStorage.getItem(STORAGE_KEYS.favorites), []),
    grocery: safeParse(localStorage.getItem(STORAGE_KEYS.grocery), []),
    mealPlan: safeParse(localStorage.getItem(STORAGE_KEYS.mealPlan), {}),
    customRecipes: safeParse(localStorage.getItem(STORAGE_KEYS.customRecipes), []),
    notes: safeParse(localStorage.getItem(STORAGE_KEYS.notes), {}),
    unitSystem: localStorage.getItem(STORAGE_KEYS.unitSystem) || 'us',
  };
}

export function saveSlice(key, value) {
  const storageKey = STORAGE_KEYS[key];
  if (!storageKey) return;
  try {
    if (typeof value === 'string') {
      localStorage.setItem(storageKey, value);
    } else {
      localStorage.setItem(storageKey, JSON.stringify(value));
    }
  } catch {
    // Ignore storage quota errors gracefully
  }
}
