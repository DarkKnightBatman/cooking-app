import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  formatQuantity,
  convertIngredient,
  convertInstructionTemperatures,
  computePantryMatch,
  aggregateGroceryList,
  formatTimer,
} from '../public/js/culinary.js';
import { CURATED_RECIPES } from '../public/js/recipes.js';
import { handleRequest } from '../server.js';

function invokeHandler(method, url) {
  return new Promise((resolve) => {
    const res = {
      statusCode: null,
      headers: {},
      body: null,
      writeHead(code, headers = {}) {
        this.statusCode = code;
        this.headers = headers;
      },
      end(chunk) {
        this.body = chunk ? Buffer.from(chunk).toString('utf8') : '';
        resolve(this);
      },
    };
    handleRequest({ method, url }, res);
  });
}

describe('formatQuantity', () => {
  it('formats common kitchen fractions cleanly', () => {
    assert.equal(formatQuantity(0.5), '1/2');
    assert.equal(formatQuantity(0.25), '1/4');
    assert.equal(formatQuantity(1 / 3), '1/3');
    assert.equal(formatQuantity(1.5), '1 1/2');
    assert.equal(formatQuantity(2.75), '2 3/4');
  });

  it('formats metric decimals cleanly', () => {
    assert.equal(formatQuantity(340.4, { preferDecimals: true }), '340');
    assert.equal(formatQuantity(22.5, { preferDecimals: true }), '22.5');
  });
});

describe('convertIngredient & convertInstructionTemperatures', () => {
  it('scales and converts US ingredients to Metric', () => {
    const ing = { name: 'Salmon', amount: 12, unit: 'oz', metricAmount: 340, metricUnit: 'g' };
    const doubledMetric = convertIngredient(ing, 'metric', 2);
    assert.equal(doubledMetric.unit, 'g');
    assert.equal(doubledMetric.formattedAmount, '680');

    const quadrupledMetric = convertIngredient(ing, 'metric', 4);
    assert.equal(quadrupledMetric.unit, 'kg');
    assert.equal(quadrupledMetric.formattedAmount, '1.36');
  });

  it('scales US units with culinary fractions', () => {
    const ing = { name: 'Olive oil', amount: 0.25, unit: 'cup' };
    const tripled = convertIngredient(ing, 'us', 3);
    assert.equal(tripled.unit, 'cup');
    assert.equal(tripled.formattedAmount, '3/4');
  });

  it('converts Fahrenheit temperatures in instructions to Celsius in metric mode', () => {
    const text = 'Preheat oven to 425°F and bake.';
    assert.equal(convertInstructionTemperatures(text, 'metric'), 'Preheat oven to 220°C and bake.');
    assert.equal(convertInstructionTemperatures(text, 'us'), text);
  });
});

describe('computePantryMatch', () => {
  it('counts matched and missing ingredients accurately', () => {
    const pasta = CURATED_RECIPES[0];
    const result = computePantryMatch(pasta, ['Olive oil', 'Garlic', 'Spaghetti', 'Kosher salt']);
    assert.equal(result.matchedCount, 4);
    assert.equal(result.totalCount, pasta.ingredients.length);
    assert.equal(result.missing.length, pasta.ingredients.length - 4);
  });
});

describe('aggregateGroceryList', () => {
  it('merges duplicate ingredients and sorts by aisle', () => {
    const merged = aggregateGroceryList([
      { name: 'Garlic cloves', amount: 3, unit: 'cloves', aisle: 'Produce', recipeTitle: 'Pasta' },
      { name: 'Garlic cloves', amount: 4, unit: 'cloves', aisle: 'Produce', recipeTitle: 'Shakshuka' },
      { name: 'Unsalted butter', amount: 2, unit: 'tbsp', aisle: 'Dairy & Eggs', recipeTitle: 'Salmon' },
    ]);
    assert.equal(merged.length, 2);
    assert.equal(merged[0].aisle, 'Produce');
    assert.equal(merged[0].amount, 7);
    assert.deepEqual(merged[0].sources, ['Pasta', 'Shakshuka']);
  });
});

describe('formatTimer', () => {
  it('formats minutes and hours cleanly', () => {
    assert.equal(formatTimer(65), '01:05');
    assert.equal(formatTimer(3661), '1:01:01');
    assert.equal(formatTimer(0), '00:00');
  });
});

describe('HTTP static server', () => {
  it('serves index.html, styles.css, and culinary.js with 200 status and blocks traversal', async () => {
    const [htmlRes, cssRes, jsRes, traversalRes, missingRes] = await Promise.all([
      invokeHandler('GET', '/'),
      invokeHandler('GET', '/styles.css'),
      invokeHandler('GET', '/js/culinary.js'),
      invokeHandler('GET', '/../package.json'),
      invokeHandler('GET', '/does-not-exist.png'),
    ]);

    assert.equal(htmlRes.statusCode, 200);
    assert.match(htmlRes.headers['Content-Type'], /text\/html/);
    assert.match(htmlRes.body, /<title>Mise — Kitchen Journal &amp; Recipe Studio<\/title>/);

    assert.equal(cssRes.statusCode, 200);
    assert.match(cssRes.headers['Content-Type'], /text\/css/);

    assert.equal(jsRes.statusCode, 200);
    assert.match(jsRes.headers['Content-Type'], /application\/javascript/);

    assert.equal(traversalRes.statusCode, 403);
    assert.equal(missingRes.statusCode, 404);
  });
});
