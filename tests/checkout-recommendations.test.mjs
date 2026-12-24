import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeProductsLimit, getRecommendedProducts, getLayoutPage } from "../extensions/checkout-ui/src/recommendations.js";

const product = (id, availableForSale = true) => ({
  id,
  title: id,
  variants: { nodes: [{ id: "variant-" + id, availableForSale }] },
});
const ids = (products) => products.map(({ id }) => id);

test("normalizes missing or invalid product limits", () => {
  for (const value of [undefined, null, "", "bad", Infinity]) assert.equal(normalizeProductsLimit(value), 20);
});

test("clamps numeric and string limits to supported bounds", () => {
  assert.equal(normalizeProductsLimit("12"), 12);
  assert.equal(normalizeProductsLimit(0), 1);
  assert.equal(normalizeProductsLimit(99), 20);
  assert.equal(normalizeProductsLimit(3.8), 3);
});

test("filters products already present in the cart", () => {
  const lines = [{ merchandise: { product: { id: "a" } } }];
  assert.deepEqual(ids(getRecommendedProducts([product("a"), product("b")], lines, 20)), ["b"]);
});

test("filters unavailable, missing and duplicate variants/products", () => {
  const products = [null, product("a", false), { id: "b", variants: { nodes: [] } }, product("c"), product("c")];
  assert.deepEqual(ids(getRecommendedProducts(products, [], 20)), ["c"]);
});

test("applies the merchant limit after filtering", () => {
  assert.deepEqual(ids(getRecommendedProducts([product("a", false), product("b"), product("c")], [], 1)), ["b"]);
});

test("returns no fabricated recommendations for an empty result", () => {
  assert.deepEqual(getRecommendedProducts([], [], 20), []);
  assert.deepEqual(getRecommendedProducts([product("a", false)], [], 20), []);
});

test("slider shows three items and exposes navigation", () => {
  const page = getLayoutPage(["a", "b", "c", "d", "e"], "slider", 1);
  assert.deepEqual(page, { isSlider: true, index: 1, canPrevious: true, canNext: true, visibleProducts: ["b", "c", "d"] });
});

test("clamps slider after cart changes reduce recommendations", () => {
  const page = getLayoutPage(["a", "b"], "slider", 5);
  assert.deepEqual(page, { isSlider: true, index: 0, canPrevious: false, canNext: false, visibleProducts: ["a", "b"] });
});

test("grid displays at most four items without navigation", () => {
  const page = getLayoutPage(["a", "b", "c", "d", "e"], "grid", 4);
  assert.deepEqual(page, { isSlider: false, index: 0, canPrevious: false, canNext: false, visibleProducts: ["a", "b", "c", "d"] });
});

test("slider clamps to the last valid page and handles empty results", () => {
  assert.deepEqual(getLayoutPage(["a", "b", "c", "d"], "slider", 99).visibleProducts, ["b", "c", "d"]);
  assert.deepEqual(getLayoutPage([], "slider", -1).visibleProducts, []);
});
