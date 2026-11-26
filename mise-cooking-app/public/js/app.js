import {
  AISLE_ORDER,
  aggregateGroceryList,
  computePantryMatch,
  convertIngredient,
  convertInstructionTemperatures,
  formatQuantity,
  formatTimer,
} from './culinary.js';
import { CURATED_RECIPES, DEFAULT_PANTRY_STAPLES, renderDishIllustration } from './recipes.js';
import { loadState, saveSlice } from './storage.js';
import { playTimerChime } from './audio.js';

const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MEAL_SLOTS = ['Lunch', 'Dinner'];

const persisted = loadState();

const appState = {
  view: 'discover',
  search: '',
  category: 'All',
  sort: 'pantry',
  unitSystem: persisted.unitSystem,
  pantry: persisted.pantry,
  favorites: new Set(persisted.favorites),
  grocery: persisted.grocery,
  mealPlan: persisted.mealPlan,
  customRecipes: persisted.customRecipes,
  notes: persisted.notes,
  activeRecipeId: null,
  activeServings: 4,
  checkedIngredients: new Set(),
  cookMode: {
    open: false,
    recipeId: null,
    stepIndex: 0,
    showIngredients: false,
    wakeLock: null,
  },
  timers: [],
  lastFocusedElement: null,
};

let timerIntervalId = null;

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getAllRecipes() {
  return [...appState.customRecipes, ...CURATED_RECIPES];
}

function getRecipeById(id) {
  return getAllRecipes().find((r) => r.id === id) || null;
}

function showToast(message) {
  const region = document.getElementById('toast-region');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  region.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 2800);
}

function updateHeaderCounts() {
  document.getElementById('pantry-count-badge').textContent = String(appState.pantry.length);
  const uncheckedGrocery = appState.grocery.filter((item) => !item.checked).length;
  document.getElementById('grocery-count-badge').textContent = String(uncheckedGrocery);
  const plannedCount = Object.values(appState.mealPlan).filter(Boolean).length;
  document.getElementById('planner-count-badge').textContent = String(plannedCount);

  document.querySelectorAll('.unit-btn').forEach((btn) => {
    const active = btn.dataset.unit === appState.unitSystem;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function switchView(viewName) {
  appState.view = viewName;
  document.querySelectorAll('.nav-tab').forEach((tab) => {
    const active = tab.dataset.view === viewName;
    tab.classList.toggle('is-active', active);
    if (active) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  });

  document.querySelectorAll('.view-section').forEach((section) => {
    const active = section.id === `view-${viewName}`;
    section.hidden = !active;
    section.classList.toggle('is-active', active);
  });

  if (viewName === 'discover') renderDiscover();
  if (viewName === 'planner') renderPlanner();
  if (viewName === 'grocery') renderGrocery();
}

function renderHeroStats(recipesWithMatch) {
  const readyNow = recipesWithMatch.filter((item) => item.match.percentage >= 60).length;
  const totalFavorites = appState.favorites.size;
  document.getElementById('hero-stats').innerHTML = `
    <strong>Your Pantry Pulse</strong>
    <span>
      You have <b>${appState.pantry.length}</b> staples logged &mdash;
      <b>${readyNow}</b> of ${recipesWithMatch.length} dishes are at least 60% stocked${
        totalFavorites > 0 ? `, with ${totalFavorites} bookmarked.` : '.'
      }
    </span>
  `;
}

function renderFeaturedSpotlight(recipesWithMatch) {
  const container = document.getElementById('featured-spotlight');
  if (!container) return;
  const showSpotlight = !appState.search.trim() && appState.category === 'All';
  container.hidden = !showSpotlight;
  if (!showSpotlight || recipesWithMatch.length === 0) return;

  const sorted = [...recipesWithMatch].sort((a, b) => b.match.percentage - a.match.percentage);
  const { recipe, match, totalMinutes } = sorted[0];

  container.innerHTML = `
    <div class="spotlight-art">${renderDishIllustration(recipe.illustration)}</div>
    <div class="spotlight-body">
      <p class="eyebrow">Chef&rsquo;s Pick for Tonight &bull; ${escapeHtml(recipe.cuisine)}</p>
      <h3>${escapeHtml(recipe.title)}</h3>
      <p>${escapeHtml(recipe.subtitle)}</p>
      <p class="spotlight-meta">
        Ready in ${totalMinutes} min &bull; Serves ${recipe.servings} &bull; ${match.matchedCount} of ${match.totalCount} ingredients in your pantry
      </p>
      <div class="spotlight-actions">
        <button type="button" class="btn btn-primary" data-action="start-cook" data-recipe-id="${escapeHtml(recipe.id)}">
          Cook This Tonight
        </button>
        <button type="button" class="text-action-btn" data-action="open-recipe" data-recipe-id="${escapeHtml(recipe.id)}">
          Read full recipe &rarr;
        </button>
      </div>
    </div>
  `;
}

function renderDiscover() {
  const all = getAllRecipes().map((recipe) => ({
    recipe,
    match: computePantryMatch(recipe, appState.pantry),
    totalMinutes: recipe.prepMinutes + recipe.cookMinutes,
    isSaved: appState.favorites.has(recipe.id),
  }));

  renderHeroStats(all);
  renderFeaturedSpotlight(all);

  const query = appState.search.trim().toLowerCase();
  const filtered = all.filter(({ recipe, totalMinutes, isSaved }) => {
    if (appState.category === 'Saved' && !isSaved) return false;
    if (appState.category === 'Quick' && totalMinutes > 30) return false;
    if (
      appState.category !== 'All' &&
      appState.category !== 'Saved' &&
      appState.category !== 'Quick' &&
      recipe.category !== appState.category &&
      !(recipe.tags || []).includes(appState.category)
    ) {
      return false;
    }

    if (!query) return true;
    const haystack = [
      recipe.title,
      recipe.subtitle,
      recipe.cuisine,
      ...(recipe.tags || []),
      ...(recipe.ingredients || []).map((i) => i.name),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });

  filtered.sort((a, b) => {
    if (appState.sort === 'pantry') return b.match.percentage - a.match.percentage;
    if (appState.sort === 'time') return a.totalMinutes - b.totalMinutes;
    if (appState.sort === 'saved') return Number(b.isSaved) - Number(a.isSaved);
    return a.recipe.title.localeCompare(b.recipe.title);
  });

  const grid = document.getElementById('recipe-grid');
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>Nothing matches that just yet</h3>
        <p>Try clearing your search or filter, or jot down your own recipe using <strong>Write a Recipe</strong>.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map(({ recipe, match, totalMinutes, isSaved }) => {
      const pantryClass = match.percentage >= 65 ? 'card-pantry-line' : 'card-pantry-line is-partial';
      return `
        <article class="recipe-card">
          <div class="card-media">
            ${renderDishIllustration(recipe.illustration)}
            <button
              type="button"
              class="card-fav-btn ${isSaved ? 'is-saved' : ''}"
              data-action="toggle-fav"
              data-recipe-id="${escapeHtml(recipe.id)}"
              aria-pressed="${isSaved}"
              aria-label="${isSaved ? 'Remove bookmark' : 'Bookmark recipe'} for ${escapeHtml(recipe.title)}"
            >${isSaved ? '&#9829;' : '&#9825;'}</button>
          </div>
          <div class="card-body">
            <div class="card-kicker">
              <span>${escapeHtml(recipe.cuisine)}</span>
              <span>${totalMinutes} min</span>
            </div>
            <button type="button" class="card-title-btn" data-action="open-recipe" data-recipe-id="${escapeHtml(recipe.id)}">
              <h3 class="card-title">${escapeHtml(recipe.title)}</h3>
            </button>
            <p class="card-subtitle">${escapeHtml(recipe.subtitle)}</p>
            <p class="${pantryClass}">${match.matchedCount} of ${match.totalCount} ingredients on hand</p>
            <div class="card-footer">
              <button type="button" class="text-action-btn" data-action="open-recipe" data-recipe-id="${escapeHtml(recipe.id)}">
                Read Recipe
              </button>
              <button type="button" class="text-action-btn" data-action="start-cook" data-recipe-id="${escapeHtml(recipe.id)}">
                Start Cooking &rarr;
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function openModalElement(backdrop, focusSelector) {
  appState.lastFocusedElement = document.activeElement;
  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  const target = focusSelector ? backdrop.querySelector(focusSelector) : backdrop.querySelector('button, input, select');
  if (target) target.focus();
}

function closeModalElement(backdrop) {
  backdrop.hidden = true;
  document.body.style.overflow = '';
  if (appState.lastFocusedElement && typeof appState.lastFocusedElement.focus === 'function') {
    appState.lastFocusedElement.focus();
  }
}

function openRecipeModal(recipeId) {
  const recipe = getRecipeById(recipeId);
  if (!recipe) return;

  appState.activeRecipeId = recipeId;
  appState.activeServings = recipe.servings;
  appState.checkedIngredients = new Set();

  renderRecipeDetailModal();
  openModalElement(document.getElementById('recipe-modal'), '#close-recipe-modal-btn');
}

function renderRecipeDetailModal() {
  const recipe = getRecipeById(appState.activeRecipeId);
  if (!recipe) return;

  const scale = appState.activeServings / recipe.servings;
  const match = computePantryMatch(recipe, appState.pantry);
  const pantryMatchedSet = new Set(match.matched.map((m) => m.name));
  const isSaved = appState.favorites.has(recipe.id);

  const favBtn = document.getElementById('modal-favorite-btn');
  favBtn.textContent = isSaved ? 'Bookmarked' : 'Bookmark';
  favBtn.setAttribute('aria-pressed', String(isSaved));

  document.getElementById('modal-recipe-meta').innerHTML = `
    <span class="eyebrow" style="margin:0">${escapeHtml(recipe.cuisine)} &bull; ${recipe.prepMinutes + recipe.cookMinutes} min</span>
  `;

  const noteText = appState.notes[recipe.id] || '';

  const ingredientsHtml = recipe.ingredients
    .map((ing, idx) => {
      const conv = convertIngredient(ing, appState.unitSystem, scale);
      const checked = appState.checkedIngredients.has(idx);
      const inPantry = pantryMatchedSet.has(ing.name);
      const inputId = `detail-ing-${idx}`;
      return `
        <li class="ingredient-row ${checked ? 'is-checked' : ''}">
          <input type="checkbox" id="${inputId}" data-ing-index="${idx}" ${checked ? 'checked' : ''} />
          <label for="${inputId}">
            <span class="qty-mono">${escapeHtml(conv.formattedAmount)} ${escapeHtml(conv.unit)}</span>
            ${escapeHtml(ing.name)}
            ${inPantry ? '<span class="in-pantry-note">(on hand)</span>' : ''}
          </label>
        </li>
      `;
    })
    .join('');

  const stepsHtml = recipe.steps
    .map((step, idx) => {
      const text = convertInstructionTemperatures(step.text, appState.unitSystem);
      const stepNum = String(idx + 1).padStart(2, '0');
      return `
        <li class="step-card">
          <div class="step-header">
            <h4><span class="step-numeral">${stepNum}.</span>${escapeHtml(step.title)}</h4>
            ${
              step.timerMinutes
                ? `<button type="button" class="btn btn-quiet" data-action="add-timer" data-minutes="${step.timerMinutes}" data-label="${escapeHtml(step.title)}">Start ${step.timerMinutes}m Timer</button>`
                : ''
            }
          </div>
          <p>${escapeHtml(text)}</p>
        </li>
      `;
    })
    .join('');

  document.getElementById('recipe-detail-body').innerHTML = `
    <div class="detail-hero">
      <div>${renderDishIllustration(recipe.illustration)}</div>
      <div>
        <p class="eyebrow">${escapeHtml(recipe.category)} &bull; ${escapeHtml(recipe.difficulty)}</p>
        <h2 id="modal-recipe-title" class="detail-title">${escapeHtml(recipe.title)}</h2>
        <p>${escapeHtml(recipe.subtitle)}</p>
        <p class="detail-summary-line">
          Prep ${recipe.prepMinutes} min &bull; Cook ${recipe.cookMinutes} min &bull; ${match.matchedCount} of ${match.totalCount} ingredients in your pantry
        </p>
      </div>
    </div>

    <div class="detail-controls-bar">
      <div class="scaler-control" role="group" aria-label="Adjust servings">
        <button type="button" class="scaler-btn" id="decrease-servings-btn" aria-label="Decrease servings">&minus;</button>
        <span class="scaler-value" aria-live="polite">${appState.activeServings} servings</span>
        <button type="button" class="scaler-btn" id="increase-servings-btn" aria-label="Increase servings">+</button>
      </div>
      <button type="button" class="btn btn-quiet" id="add-missing-grocery-btn">
        Add Missing (${match.missing.length}) to List
      </button>
      <button type="button" class="btn btn-primary" id="modal-start-cook-btn">
        Cook Step-by-Step
      </button>
    </div>

    <div class="detail-columns">
      <div>
        <h3>Ingredients</h3>
        <ul class="ingredient-checklist">${ingredientsHtml}</ul>
        ${
          recipe.chefTip
            ? `<div class="chef-tip-box"><strong>Chef's Tip:</strong> ${escapeHtml(recipe.chefTip)}</div>`
            : ''
        }
        <div class="notes-box">
          <label for="recipe-personal-notes">My Kitchen Notes</label>
          <textarea id="recipe-personal-notes" rows="3" placeholder="Write tweaks for next time (e.g., extra chili crisp, bake 2 min less)...">${escapeHtml(noteText)}</textarea>
        </div>
      </div>
      <div>
        <h3>Method</h3>
        <ol class="steps-list">${stepsHtml}</ol>
      </div>
    </div>
  `;
}

function addIngredientsToGrocery(recipe, ingredients, scale = 1) {
  const incoming = ingredients.map((ing) => {
    const conv = convertIngredient(ing, appState.unitSystem, scale);
    return {
      name: ing.name,
      amount: conv.amount,
      unit: conv.unit,
      aisle: ing.aisle || 'Other',
      recipeTitle: recipe.title,
      checked: false,
    };
  });

  appState.grocery = aggregateGroceryList([...appState.grocery, ...incoming]);
  saveSlice('grocery', appState.grocery);
  updateHeaderCounts();
}

function renderPantryList() {
  const list = document.getElementById('pantry-list');
  if (appState.pantry.length === 0) {
    list.innerHTML = '<li>Your pantry is empty. Add staples above to match recipes.</li>';
    return;
  }
  list.innerHTML = appState.pantry
    .map(
      (item, idx) => `
      <li class="pantry-tag">
        <span>${escapeHtml(item)}</span>
        <button type="button" data-remove-pantry="${idx}" aria-label="Remove ${escapeHtml(item)} from pantry">&times;</button>
      </li>
    `
    )
    .join('');
}

function renderPlanner() {
  const recipes = getAllRecipes();
  const optionsHtml = recipes
    .map((r) => `<option value="${escapeHtml(r.id)}">${escapeHtml(r.title)} (${r.prepMinutes + r.cookMinutes}m)</option>`)
    .join('');

  document.getElementById('planner-grid').innerHTML = WEEK_DAYS.map((day) => {
    const slotsHtml = MEAL_SLOTS.map((slot) => {
      const key = `${day}_${slot}`;
      const selectedId = appState.mealPlan[key] || '';
      const selectId = `plan-${day}-${slot}`;
      return `
        <div class="meal-slot">
          <label for="${selectId}">${slot}</label>
          <select id="${selectId}" data-plan-key="${key}">
            <option value="">— Unplanned —</option>
            ${optionsHtml.replace(`value="${escapeHtml(selectedId)}"`, `value="${escapeHtml(selectedId)}" selected`)}
          </select>
        </div>
      `;
    }).join('');

    return `
      <article class="day-card">
        <h3>${day}</h3>
        ${slotsHtml}
      </article>
    `;
  }).join('');
}

function renderGrocery() {
  const container = document.getElementById('grocery-list-container');
  const sorted = aggregateGroceryList(appState.grocery);
  appState.grocery = sorted;

  if (sorted.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Your grocery list is clear</h3>
        <p>Add missing ingredients from any recipe or sync your Weekly Meal Plan.</p>
      </div>
    `;
    return;
  }

  const byAisle = new Map();
  for (const aisle of AISLE_ORDER) {
    byAisle.set(aisle, []);
  }
  for (const item of sorted) {
    const bucket = byAisle.get(item.aisle) || byAisle.get('Other');
    bucket.push(item);
  }

  container.innerHTML = Array.from(byAisle.entries())
    .filter(([, items]) => items.length > 0)
    .map(([aisle, items]) => {
      const itemsHtml = items
        .map((item) => {
          const qty = item.amount != null ? formatQuantity(item.amount, { preferDecimals: appState.unitSystem === 'metric' }) : '';
          const checkId = `grocery-check-${item.id.replace(/[^a-zA-Z0-9_-]/g, '_')}`;
          return `
            <li class="grocery-item ${item.checked ? 'is-checked' : ''}">
              <input type="checkbox" id="${checkId}" data-grocery-id="${escapeHtml(item.id)}" ${item.checked ? 'checked' : ''} />
              <label for="${checkId}" class="grocery-item-text">
                ${qty ? `<span class="qty-mono">${escapeHtml(qty)} ${escapeHtml(item.unit)}</span> ` : ''}
                ${escapeHtml(item.name)}
                ${item.sources?.length ? `<span class="grocery-sources">For: ${escapeHtml(item.sources.join(', '))}</span>` : ''}
              </label>
            </li>
          `;
        })
        .join('');

      return `
        <section class="aisle-card">
          <h3><span>${escapeHtml(aisle)}</span><span class="aisle-count">${items.length}</span></h3>
          <ul class="aisle-list">${itemsHtml}</ul>
        </section>
      `;
    })
    .join('');
}

/* COOK MODE */
function openCookMode(recipeId) {
  const recipe = getRecipeById(recipeId);
  if (!recipe) return;

  appState.cookMode.open = true;
  appState.cookMode.recipeId = recipeId;
  appState.cookMode.stepIndex = 0;
  appState.cookMode.showIngredients = false;
  if (appState.activeRecipeId !== recipeId) {
    appState.activeServings = recipe.servings;
  }

  renderCookMode();
  openModalElement(document.getElementById('cook-mode-overlay'), '#cook-next-btn');
}

function closeCookMode() {
  appState.cookMode.open = false;
  if (appState.cookMode.wakeLock) {
    appState.cookMode.wakeLock.release().catch(() => {});
    appState.cookMode.wakeLock = null;
  }
  const wakeBtn = document.getElementById('wake-lock-btn');
  wakeBtn.setAttribute('aria-pressed', 'false');
  wakeBtn.textContent = 'Keep Screen Awake';
  closeModalElement(document.getElementById('cook-mode-overlay'));
}

function renderCookMode() {
  const recipe = getRecipeById(appState.cookMode.recipeId);
  if (!recipe) return;

  const steps = recipe.steps || [];
  const idx = Math.min(Math.max(0, appState.cookMode.stepIndex), Math.max(0, steps.length - 1));
  appState.cookMode.stepIndex = idx;
  const step = steps[idx];
  const scale = appState.activeServings / recipe.servings;

  document.getElementById('cook-mode-dish-title').textContent = `${recipe.title} (${appState.activeServings} serv.)`;
  const progressPct = steps.length > 0 ? Math.round(((idx + 1) / steps.length) * 100) : 100;
  document.getElementById('cook-progress-fill').style.width = `${progressPct}%`;

  const ingDrawer = document.getElementById('cook-ingredients-drawer');
  ingDrawer.hidden = !appState.cookMode.showIngredients;
  document.getElementById('cook-ingredients-toggle').setAttribute('aria-expanded', String(appState.cookMode.showIngredients));
  document.getElementById('cook-ingredients-list').innerHTML = recipe.ingredients
    .map((ing) => {
      const conv = convertIngredient(ing, appState.unitSystem, scale);
      return `<li><span class="qty-mono">${escapeHtml(conv.formattedAmount)} ${escapeHtml(conv.unit)}</span> ${escapeHtml(ing.name)}</li>`;
    })
    .join('');

  const text = step ? convertInstructionTemperatures(step.text, appState.unitSystem) : '';
  document.getElementById('cook-stage').innerHTML = step
    ? `
      <p class="cook-step-kicker">STEP ${idx + 1} OF ${steps.length}</p>
      <h3 class="cook-step-heading">${escapeHtml(step.title)}</h3>
      <p class="cook-step-text">${escapeHtml(text)}</p>
      <div class="cook-stage-actions">
        ${
          step.timerMinutes
            ? `<button type="button" class="btn btn-primary btn-lg" data-action="add-timer" data-minutes="${step.timerMinutes}" data-label="${escapeHtml(step.title)}">Start ${step.timerMinutes}:00 Timer</button>`
            : ''
        }
      </div>
    `
    : '<p>No steps found.</p>';

  document.getElementById('cook-step-pills').innerHTML = steps
    .map(
      (s, i) => `
      <button
        type="button"
        role="tab"
        class="step-pill ${i === idx ? 'is-active' : ''}"
        data-cook-step="${i}"
        aria-selected="${i === idx}"
        aria-label="Step ${i + 1}: ${escapeHtml(s.title)}"
      >${i + 1}</button>
    `
    )
    .join('');

  const prevBtn = document.getElementById('cook-prev-btn');
  const nextBtn = document.getElementById('cook-next-btn');
  prevBtn.disabled = idx === 0;
  nextBtn.textContent = idx === steps.length - 1 ? 'Finish Cooking' : 'Next Step \u2192';
}

/* MULTI-TIMER ENGINE */
function ensureTimerTicker() {
  if (timerIntervalId) return;
  timerIntervalId = setInterval(() => {
    let changed = false;
    for (const timer of appState.timers) {
      if (timer.running && timer.remainingSeconds > 0) {
        timer.remainingSeconds -= 1;
        changed = true;
        if (timer.remainingSeconds === 0) {
          timer.running = false;
          timer.finished = true;
          playTimerChime();
          showToast(`Timer done: ${timer.label}`);
        }
      }
    }
    if (changed) renderTimers();
  }, 1000);
}

function addTimer(label, minutes) {
  const seconds = Math.max(1, Math.round(Number(minutes) * 60));
  appState.timers.push({
    id: `timer-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    label,
    remainingSeconds: seconds,
    running: true,
    finished: false,
  });
  ensureTimerTicker();
  renderTimers();
  showToast(`Started ${minutes} min timer for "${label}"`);
}

function renderTimers() {
  const dock = document.getElementById('timer-dock');
  if (appState.timers.length === 0) {
    dock.hidden = true;
    dock.innerHTML = '';
    return;
  }

  dock.hidden = false;
  dock.innerHTML = appState.timers
    .map(
      (t) => `
      <div class="timer-card ${t.finished ? 'is-finished' : ''}">
        <div>
          <span class="timer-label">${escapeHtml(t.label)}</span>
          <span class="timer-clock">${t.finished ? 'DONE!' : formatTimer(t.remainingSeconds)}</span>
        </div>
        <div class="timer-actions">
          <button type="button" class="timer-btn" data-timer-action="toggle" data-timer-id="${t.id}" aria-label="${t.running ? 'Pause' : 'Resume'} ${escapeHtml(t.label)} timer">
            ${t.running ? 'Pause' : 'Start'}
          </button>
          <button type="button" class="timer-btn" data-timer-action="plus1" data-timer-id="${t.id}" aria-label="Add 1 minute to ${escapeHtml(t.label)} timer">+1m</button>
          <button type="button" class="timer-btn" data-timer-action="dismiss" data-timer-id="${t.id}" aria-label="Dismiss ${escapeHtml(t.label)} timer">&times;</button>
        </div>
      </div>
    `
    )
    .join('');
}

/* EVENT BINDINGS */
function bindEvents() {
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.querySelectorAll('.unit-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.unitSystem = btn.dataset.unit;
      saveSlice('unitSystem', appState.unitSystem);
      updateHeaderCounts();
      if (!document.getElementById('recipe-modal').hidden) renderRecipeDetailModal();
      if (appState.cookMode.open) renderCookMode();
      if (appState.view === 'grocery') renderGrocery();
    });
  });

  document.getElementById('recipe-search').addEventListener('input', (e) => {
    appState.search = e.target.value;
    renderDiscover();
  });

  document.getElementById('recipe-sort').addEventListener('change', (e) => {
    appState.sort = e.target.value;
    renderDiscover();
  });

  document.getElementById('category-chips').addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    appState.category = chip.dataset.category;
    document.querySelectorAll('#category-chips .chip').forEach((c) => {
      const active = c === chip;
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-pressed', String(active));
    });
    renderDiscover();
  });

  document.getElementById('featured-spotlight').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const { action, recipeId } = btn.dataset;
    if (action === 'open-recipe') openRecipeModal(recipeId);
    else if (action === 'start-cook') openCookMode(recipeId);
  });

  document.getElementById('recipe-grid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const { action, recipeId } = btn.dataset;
    if (action === 'toggle-fav') {
      if (appState.favorites.has(recipeId)) appState.favorites.delete(recipeId);
      else appState.favorites.add(recipeId);
      saveSlice('favorites', [...appState.favorites]);
      renderDiscover();
    } else if (action === 'open-recipe') {
      openRecipeModal(recipeId);
    } else if (action === 'start-cook') {
      openCookMode(recipeId);
    }
  });

  /* Recipe Detail Modal */
  const recipeModal = document.getElementById('recipe-modal');
  document.getElementById('close-recipe-modal-btn').addEventListener('click', () => closeModalElement(recipeModal));
  recipeModal.addEventListener('click', (e) => {
    if (e.target === recipeModal) closeModalElement(recipeModal);
  });

  document.getElementById('modal-favorite-btn').addEventListener('click', () => {
    const id = appState.activeRecipeId;
    if (!id) return;
    if (appState.favorites.has(id)) appState.favorites.delete(id);
    else appState.favorites.add(id);
    saveSlice('favorites', [...appState.favorites]);
    renderRecipeDetailModal();
    if (appState.view === 'discover') renderDiscover();
  });

  document.getElementById('modal-print-btn').addEventListener('click', () => window.print());

  recipeModal.addEventListener('click', (e) => {
    if (e.target.id === 'decrease-servings-btn') {
      appState.activeServings = Math.max(1, appState.activeServings - 1);
      renderRecipeDetailModal();
    } else if (e.target.id === 'increase-servings-btn') {
      appState.activeServings = Math.min(24, appState.activeServings + 1);
      renderRecipeDetailModal();
    } else if (e.target.id === 'add-missing-grocery-btn') {
      const recipe = getRecipeById(appState.activeRecipeId);
      if (!recipe) return;
      const match = computePantryMatch(recipe, appState.pantry);
      const scale = appState.activeServings / recipe.servings;
      addIngredientsToGrocery(recipe, match.missing.length ? match.missing : recipe.ingredients, scale);
      showToast(`Added ${match.missing.length || recipe.ingredients.length} items to Grocery List`);
    } else if (e.target.id === 'modal-start-cook-btn') {
      const id = appState.activeRecipeId;
      closeModalElement(recipeModal);
      openCookMode(id);
    } else {
      const timerBtn = e.target.closest('[data-action="add-timer"]');
      if (timerBtn) {
        addTimer(timerBtn.dataset.label, Number(timerBtn.dataset.minutes));
      }
    }
  });

  recipeModal.addEventListener('change', (e) => {
    if (e.target.matches('[data-ing-index]')) {
      const idx = Number(e.target.dataset.ingIndex);
      if (e.target.checked) appState.checkedIngredients.add(idx);
      else appState.checkedIngredients.delete(idx);
      renderRecipeDetailModal();
    }
  });

  recipeModal.addEventListener('input', (e) => {
    if (e.target.id === 'recipe-personal-notes' && appState.activeRecipeId) {
      appState.notes[appState.activeRecipeId] = e.target.value;
      saveSlice('notes', appState.notes);
    }
  });

  /* Pantry Drawer */
  const pantryDrawer = document.getElementById('pantry-drawer');
  document.getElementById('open-pantry-btn').addEventListener('click', () => {
    renderPantryList();
    openModalElement(pantryDrawer, '#pantry-input');
  });
  document.getElementById('close-pantry-btn').addEventListener('click', () => closeModalElement(pantryDrawer));
  pantryDrawer.addEventListener('click', (e) => {
    if (e.target === pantryDrawer) closeModalElement(pantryDrawer);
    const removeIdx = e.target.dataset.removePantry;
    if (removeIdx !== undefined) {
      appState.pantry.splice(Number(removeIdx), 1);
      saveSlice('pantry', appState.pantry);
      renderPantryList();
      updateHeaderCounts();
      renderDiscover();
    }
  });

  document.getElementById('pantry-add-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('pantry-input');
    const val = input.value.trim();
    if (!val) return;
    if (!appState.pantry.some((item) => item.toLowerCase() === val.toLowerCase())) {
      appState.pantry.unshift(val);
      saveSlice('pantry', appState.pantry);
      renderPantryList();
      updateHeaderCounts();
      renderDiscover();
    }
    input.value = '';
    input.focus();
  });

  document.getElementById('reset-staples-btn').addEventListener('click', () => {
    const merged = [...new Set([...DEFAULT_PANTRY_STAPLES, ...appState.pantry])];
    appState.pantry = merged;
    saveSlice('pantry', appState.pantry);
    renderPantryList();
    updateHeaderCounts();
    renderDiscover();
    showToast('Restored kitchen staples');
  });

  /* Create Recipe Modal */
  const createModal = document.getElementById('create-recipe-modal');
  document.getElementById('open-create-recipe-btn').addEventListener('click', () => {
    openModalElement(createModal, '#new-recipe-title');
  });
  document.getElementById('close-create-recipe-btn').addEventListener('click', () => closeModalElement(createModal));
  document.getElementById('cancel-create-recipe-btn').addEventListener('click', () => closeModalElement(createModal));
  createModal.addEventListener('click', (e) => {
    if (e.target === createModal) closeModalElement(createModal);
  });

  document.getElementById('create-recipe-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('new-recipe-title').value.trim();
    const category = document.getElementById('new-recipe-category').value;
    const subtitle = document.getElementById('new-recipe-subtitle').value.trim();
    const prepMinutes = Number(document.getElementById('new-recipe-prep').value) || 0;
    const cookMinutes = Number(document.getElementById('new-recipe-cook').value) || 10;
    const servings = Number(document.getElementById('new-recipe-servings').value) || 2;

    const ingredients = document
      .getElementById('new-recipe-ingredients')
      .value.split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [qtyPart, namePart] = line.includes('|') ? line.split('|').map((s) => s.trim()) : ['', line];
        const match = qtyPart.match(/^([\d./]+)\s*(.*)$/);
        const amount = match ? Number(evalFraction(match[1])) : null;
        const unit = match ? match[2] : '';
        return {
          name: namePart || line,
          pantryKey: (namePart || line).toLowerCase(),
          amount: Number.isFinite(amount) && amount > 0 ? amount : null,
          unit,
          aisle: 'Other',
        };
      });

    const steps = document
      .getElementById('new-recipe-steps')
      .value.split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, i) => {
        const timerMatch = line.match(/\[(\d+)\s*min(?:ute)?s?\]\s*$/i);
        const timerMinutes = timerMatch ? Number(timerMatch[1]) : null;
        const cleanText = line.replace(/\[(\d+)\s*min(?:ute)?s?\]\s*$/i, '').trim();
        return {
          title: `Step ${i + 1}`,
          text: cleanText,
          ...(timerMinutes ? { timerMinutes } : {}),
        };
      });

    const newRecipe = {
      id: `custom-${Date.now()}`,
      title,
      subtitle,
      cuisine: 'Home Kitchen',
      category,
      difficulty: 'Custom',
      prepMinutes,
      cookMinutes,
      servings,
      tags: [category, 'Custom'],
      illustration: 'tomato-pasta',
      ingredients,
      steps,
    };

    appState.customRecipes.unshift(newRecipe);
    saveSlice('customRecipes', appState.customRecipes);
    e.target.reset();
    closeModalElement(createModal);
    switchView('discover');
    showToast(`Saved "${title}" to your recipe studio`);
  });

  /* Meal Planner */
  document.getElementById('planner-grid').addEventListener('change', (e) => {
    const select = e.target.closest('select[data-plan-key]');
    if (!select) return;
    appState.mealPlan[select.dataset.planKey] = select.value;
    saveSlice('mealPlan', appState.mealPlan);
    updateHeaderCounts();
  });

  document.getElementById('clear-plan-btn').addEventListener('click', () => {
    appState.mealPlan = {};
    saveSlice('mealPlan', appState.mealPlan);
    renderPlanner();
    updateHeaderCounts();
    showToast('Cleared weekly meal plan');
  });

  document.getElementById('sync-plan-grocery-btn').addEventListener('click', () => {
    const plannedIds = Object.values(appState.mealPlan).filter(Boolean);
    if (plannedIds.length === 0) {
      showToast('Assign at least one dish to your week first');
      return;
    }
    let addedMeals = 0;
    for (const id of plannedIds) {
      const recipe = getRecipeById(id);
      if (recipe) {
        const match = computePantryMatch(recipe, appState.pantry);
        addIngredientsToGrocery(recipe, match.missing.length ? match.missing : recipe.ingredients, 1);
        addedMeals += 1;
      }
    }
    showToast(`Synced ${addedMeals} planned meal(s) to Grocery List`);
    switchView('grocery');
  });

  /* Grocery List */
  document.getElementById('custom-grocery-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('custom-grocery-name');
    const aisle = document.getElementById('custom-grocery-aisle').value;
    const name = nameInput.value.trim();
    if (!name) return;
    appState.grocery = aggregateGroceryList([
      ...appState.grocery,
      { name, amount: null, unit: '', aisle, checked: false, recipeTitle: 'Manual' },
    ]);
    saveSlice('grocery', appState.grocery);
    nameInput.value = '';
    renderGrocery();
    updateHeaderCounts();
  });

  document.getElementById('grocery-list-container').addEventListener('change', (e) => {
    const id = e.target.dataset.groceryId;
    if (!id) return;
    const item = appState.grocery.find((g) => g.id === id);
    if (item) {
      item.checked = e.target.checked;
      saveSlice('grocery', appState.grocery);
      renderGrocery();
      updateHeaderCounts();
    }
  });

  document.getElementById('clear-checked-grocery-btn').addEventListener('click', () => {
    appState.grocery = appState.grocery.filter((g) => !g.checked);
    saveSlice('grocery', appState.grocery);
    renderGrocery();
    updateHeaderCounts();
  });

  document.getElementById('clear-all-grocery-btn').addEventListener('click', () => {
    appState.grocery = [];
    saveSlice('grocery', appState.grocery);
    renderGrocery();
    updateHeaderCounts();
  });

  document.getElementById('copy-grocery-btn').addEventListener('click', async () => {
    const text = appState.grocery
      .map((item) => {
        const qty = item.amount != null ? `${formatQuantity(item.amount)} ${item.unit} ` : '';
        return `${item.checked ? '[x]' : '[ ]'} ${qty}${item.name}`;
      })
      .join('\n');
    try {
      await navigator.clipboard.writeText(text || 'No grocery items');
      showToast('Copied grocery list to clipboard');
    } catch {
      showToast('Clipboard permission unavailable');
    }
  });

  /* Cook Mode */
  document.getElementById('exit-cook-mode-btn').addEventListener('click', closeCookMode);
  document.getElementById('cook-ingredients-toggle').addEventListener('click', () => {
    appState.cookMode.showIngredients = !appState.cookMode.showIngredients;
    renderCookMode();
  });

  document.getElementById('wake-lock-btn').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    if (!('wakeLock' in navigator)) {
      showToast('Screen Wake Lock is not supported in this browser');
      return;
    }
    try {
      if (appState.cookMode.wakeLock) {
        await appState.cookMode.wakeLock.release();
        appState.cookMode.wakeLock = null;
        btn.setAttribute('aria-pressed', 'false');
        btn.textContent = 'Keep Screen Awake';
      } else {
        appState.cookMode.wakeLock = await navigator.wakeLock.request('screen');
        btn.setAttribute('aria-pressed', 'true');
        btn.textContent = 'Screen Awake On';
      }
    } catch {
      showToast('Could not enable screen wake lock');
    }
  });

  document.getElementById('cook-prev-btn').addEventListener('click', () => {
    appState.cookMode.stepIndex = Math.max(0, appState.cookMode.stepIndex - 1);
    renderCookMode();
  });

  document.getElementById('cook-next-btn').addEventListener('click', () => {
    const recipe = getRecipeById(appState.cookMode.recipeId);
    if (!recipe) return;
    if (appState.cookMode.stepIndex >= recipe.steps.length - 1) {
      closeCookMode();
      showToast('Bon appétit! Dish complete.');
    } else {
      appState.cookMode.stepIndex += 1;
      renderCookMode();
    }
  });

  document.getElementById('cook-step-pills').addEventListener('click', (e) => {
    const pill = e.target.closest('[data-cook-step]');
    if (!pill) return;
    appState.cookMode.stepIndex = Number(pill.dataset.cookStep);
    renderCookMode();
  });

  document.getElementById('cook-stage').addEventListener('click', (e) => {
    const timerBtn = e.target.closest('[data-action="add-timer"]');
    if (timerBtn) {
      addTimer(timerBtn.dataset.label, Number(timerBtn.dataset.minutes));
    }
  });

  /* Timer Dock */
  document.getElementById('timer-dock').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-timer-action]');
    if (!btn) return;
    const { timerAction, timerId } = btn.dataset;
    const idx = appState.timers.findIndex((t) => t.id === timerId);
    if (idx === -1) return;

    if (timerAction === 'dismiss') {
      appState.timers.splice(idx, 1);
    } else if (timerAction === 'toggle') {
      const t = appState.timers[idx];
      if (t.finished) {
        t.remainingSeconds = 60;
        t.finished = false;
      }
      t.running = !t.running;
      ensureTimerTicker();
    } else if (timerAction === 'plus1') {
      const t = appState.timers[idx];
      t.remainingSeconds += 60;
      t.finished = false;
      t.running = true;
      ensureTimerTicker();
    }
    renderTimers();
  });

  /* Keyboard shortcuts */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (appState.cookMode.open) closeCookMode();
      else if (!recipeModal.hidden) closeModalElement(recipeModal);
      else if (!pantryDrawer.hidden) closeModalElement(pantryDrawer);
      else if (!createModal.hidden) closeModalElement(createModal);
    } else if (appState.cookMode.open) {
      if (e.key === 'ArrowRight') {
        document.getElementById('cook-next-btn').click();
      } else if (e.key === 'ArrowLeft') {
        document.getElementById('cook-prev-btn').click();
      }
    }
  });
}

function evalFraction(str) {
  if (!str.includes('/')) return Number(str);
  const [n, d] = str.split('/').map(Number);
  return d ? n / d : NaN;
}

function init() {
  bindEvents();
  updateHeaderCounts();
  renderDiscover();
}

init();
