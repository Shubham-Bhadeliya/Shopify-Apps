import { test } from "node:test";
import assert from "node:assert/strict";
import { cartTransformRun } from "../extensions/cart-transformer/src/cart_transform_run.ts";

function cartLine(id, amount, quantity = 1) {
  return { id, quantity, cost: { amountPerQuantity: { amount } } };
}

function input(lines, hasAnyTag) {
  return { cart: {
    lines,
    ...(hasAnyTag === undefined ? {} : { buyerIdentity: { customer: { hasAnyTag } } }),
  } };
}

function update(id, amount) {
  return { lineUpdate: { cartLineId: id, price: { adjustment: { fixedPricePerUnit: { amount } } } } };
}

test("regular customers receive no cart changes", () => {
  assert.deepEqual(cartTransformRun(input([cartLine("line-1", "100.00")], false)), { operations: [] });
});

test("guest checkouts receive no cart changes", () => {
  const lines = [cartLine("line-1", "100.00")];
  assert.deepEqual(cartTransformRun(input(lines)), { operations: [] });
  assert.deepEqual(cartTransformRun({ cart: { lines, buyerIdentity: { customer: null } } }), { operations: [] });
});

test("VIP customers receive half-price per unit", () => {
  assert.deepEqual(cartTransformRun(input([cartLine("line-1", "100.00", 3)], true)), {
    operations: [update("line-1", "50.00")],
  });
});

test("each eligible cart line is updated independently", () => {
  assert.deepEqual(cartTransformRun(input([cartLine("a", "28.00"), cartLine("b", "12.50", 2)], true)), {
    operations: [update("a", "14.00"), update("b", "6.25")],
  });
});

test("VIP customers with an empty cart receive no operations", () => {
  assert.deepEqual(cartTransformRun(input([], true)), { operations: [] });
});

test("zero-price lines remain zero", () => {
  assert.deepEqual(cartTransformRun(input([cartLine("free", "0.00")], true)), {
    operations: [update("free", "0.00")],
  });
});

test("price adjustments are serialized with two decimal places", () => {
  assert.deepEqual(cartTransformRun(input([cartLine("line", "19.98")], true)), {
    operations: [update("line", "9.99")],
  });
});
