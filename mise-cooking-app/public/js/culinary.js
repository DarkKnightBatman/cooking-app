/**
 * Pure culinary math, unit conversion, pantry matching, and grocery aggregation.
 */

const CULINARY_FRACTIONS = [
  { value: 0.125, label: '1/8' },
  { value: 0.25, label: '1/4' },
  { value: 1 / 3, label: '1/3' },
  { value: 0.375, label: '3/8' },
  { value: 0.5, label: '1/2' },
  { value: 0.625, label: '5/8' },
  { value: 2 / 3, label: '2/3' },
  { value: 0.75, label: '3/4' },
  { value: 0.875, label: '7/8' },
];

/**
 * Formats a positive quantity into kitchen-friendly mixed fractions or clean decimals.
 */
export function formatQuantity(amount, { preferDecimals = false } = {}) {
  if (amount == null || Number.isNaN(amount) || amount <= 0) return '';

  if (preferDecimals) {
    if (amount >= 100) return String(Math.round(amount));
    if (amount >= 10) return String(Math.round(amount * 10) / 10);
    return String(Math.round(amount * 100) / 100);
  }

  const whole = Math.floor(amount);
  const remainder = amount - whole;

  if (remainder < 0.04) {
    return String(whole || '');
  }
  if (remainder > 0.96) {
    return String(whole + 1);
  }

  let closest = null;
  let minDiff = Infinity;
  for (const frac of CULINARY_FRACTIONS) {
    const diff = Math.abs(remainder - frac.value);
    if (diff < minDiff) {
      minDiff = diff;
      closest = frac;
    }
  }

  if (closest && minDiff <= 0.045) {
    return whole > 0 ? `${whole} ${closest.label}` : closest.label;
  }

  const rounded = amount >= 10 ? Math.round(amount * 10) / 10 : Math.round(amount * 100) / 100;
  return String(rounded);
}

const US_TO_METRIC = {
  oz: { unit: 'g', factor: 28.35 },
  lb: { unit: 'g', factor: 453.6 },
  cup: { unit: 'ml', factor: 240 },
  cups: { unit: 'ml', factor: 240 },
  tbsp: { unit: 'ml', factor: 15 },
  tsp: { unit: 'ml', factor: 5 },
};

const METRIC_TO_US = {
  g: { unit: 'oz', factor: 1 / 28.35 },
  kg: { unit: 'lb', factor: 2.20462 },
  ml: { unit: 'cup', factor: 1 / 240 },
  l: { unit: 'cup', factor: 1000 / 240 },
};

/**
 * Scales an ingredient by `scale` and converts between 'us' and 'metric' when applicable.
 */
export function convertIngredient(ingredient, targetSystem = 'us', scale = 1) {
  const safeScale = scale > 0 ? scale : 1;

  if (targetSystem === 'metric' && ingredient.metricAmount != null) {
    const scaled = ingredient.metricAmount * safeScale;
    if (ingredient.metricUnit === 'g' && scaled >= 1000) {
      return {
        amount: scaled / 1000,
        unit: 'kg',
        formattedAmount: formatQuantity(scaled / 1000, { preferDecimals: true }),
      };
    }
    return {
      amount: scaled,
      unit: ingredient.metricUnit,
      formattedAmount: formatQuantity(scaled, { preferDecimals: true }),
    };
  }

  const baseAmount = ingredient.amount != null ? ingredient.amount * safeScale : null;
  const baseUnit = (ingredient.unit || '').trim();
  const normalizedUnit = baseUnit.toLowerCase();

  if (baseAmount == null) {
    return { amount: null, unit: baseUnit, formattedAmount: '' };
  }

  if (targetSystem === 'metric' && US_TO_METRIC[normalizedUnit]) {
    const conv = US_TO_METRIC[normalizedUnit];
    let converted = baseAmount * conv.factor;
    let outUnit = conv.unit;
    if (outUnit === 'g' && converted >= 1000) {
      converted /= 1000;
      outUnit = 'kg';
    } else if (outUnit === 'ml' && converted >= 1000) {
      converted /= 1000;
      outUnit = 'L';
    }
    return {
      amount: converted,
      unit: outUnit,
      formattedAmount: formatQuantity(converted, { preferDecimals: true }),
    };
  }

  if (targetSystem === 'us' && METRIC_TO_US[normalizedUnit]) {
    const conv = METRIC_TO_US[normalizedUnit];
    let converted = baseAmount * conv.factor;
    let outUnit = conv.unit;
    if (outUnit === 'oz' && converted >= 16) {
      converted /= 16;
      outUnit = 'lb';
    } else if (outUnit === 'cup' && converted < 0.25) {
      converted *= 16;
      outUnit = 'tbsp';
    }
    return {
      amount: converted,
      unit: outUnit,
      formattedAmount: formatQuantity(converted, { preferDecimals: false }),
    };
  }

  return {
    amount: baseAmount,
    unit: baseUnit,
    formattedAmount: formatQuantity(baseAmount, { preferDecimals: targetSystem === 'metric' }),
  };
}

/**
 * Converts Fahrenheit temperatures in instruction text to Celsius (rounded to nearest 5°C) when targetSystem === 'metric'.
 */
export function convertInstructionTemperatures(text, targetSystem = 'us') {
  if (!text) return '';
  if (targetSystem === 'metric') {
    return text.replace(/(\d{2,3})\s*°\s*F\b/gi, (_, fStr) => {
      const f = Number(fStr);
      const c = Math.round(((f - 32) * 5) / 9 / 5) * 5;
      return `${c}°C`;
    });
  }
  return text.replace(/(\d{2,3})\s*°\s*C\b/gi, (_, cStr) => {
    const c = Number(cStr);
    const f = Math.round(((c * 9) / 5 + 32) / 5) * 5;
    return `${f}°F`;
  });
}

export function normalizeIngredientKey(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/\(.*?\)/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Evaluates how many recipe ingredients match the user's pantry.
 */
export function computePantryMatch(recipe, pantryItems) {
  const pantryNormalized = (pantryItems || []).map(normalizeIngredientKey).filter(Boolean);
  const ingredients = recipe.ingredients || [];

  const matched = [];
  const missing = [];

  for (const ing of ingredients) {
    const key = normalizeIngredientKey(ing.pantryKey || ing.name);
    const isMatched = pantryNormalized.some(
      (p) => key === p || key.includes(p) || p.includes(key)
    );
    if (isMatched) {
      matched.push(ing);
    } else {
      missing.push(ing);
    }
  }

  const totalCount = ingredients.length;
  const matchedCount = matched.length;
  const percentage = totalCount > 0 ? Math.round((matchedCount / totalCount) * 100) : 0;

  return { matchedCount, totalCount, percentage, matched, missing };
}

export const AISLE_ORDER = [
  'Produce',
  'Protein',
  'Dairy & Eggs',
  'Bakery & Grains',
  'Pantry & Spices',
  'Other',
];

/**
 * Aggregates grocery items across multiple recipes, merging matching name+unit pairs.
 */
export function aggregateGroceryList(items) {
  const mergedMap = new Map();

  for (const item of items || []) {
    const keyName = normalizeIngredientKey(item.name);
    const unitKey = (item.unit || '').toLowerCase().trim();
    const mapKey = `${keyName}__${unitKey}`;

    if (mergedMap.has(mapKey)) {
      const existing = mergedMap.get(mapKey);
      if (existing.amount != null && item.amount != null) {
        existing.amount += item.amount;
      }
      if (item.recipeTitle && !existing.sources.includes(item.recipeTitle)) {
        existing.sources.push(item.recipeTitle);
      }
      existing.checked = existing.checked && Boolean(item.checked);
    } else {
      mergedMap.set(mapKey, {
        id: item.id || mapKey,
        name: item.name,
        amount: item.amount ?? null,
        unit: item.unit || '',
        aisle: AISLE_ORDER.includes(item.aisle) ? item.aisle : 'Other',
        checked: Boolean(item.checked),
        sources: item.recipeTitle ? [item.recipeTitle] : [],
      });
    }
  }

  return Array.from(mergedMap.values()).sort((a, b) => {
    const aisleDiff = AISLE_ORDER.indexOf(a.aisle) - AISLE_ORDER.indexOf(b.aisle);
    if (aisleDiff !== 0) return aisleDiff;
    return a.name.localeCompare(b.name);
  });
}

/**
 * Formats seconds as MM:SS or HH:MM:SS.
 */
export function formatTimer(totalSeconds) {
  const clamped = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const hours = Math.floor(clamped / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const seconds = clamped % 60;

  const pad = (n) => String(n).padStart(2, '0');
  if (hours > 0) {
    return `${hours}:${pad(minutes)}:${pad(seconds)}`;
  }
  return `${pad(minutes)}:${pad(seconds)}`;
}
