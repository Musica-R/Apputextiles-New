import {
  calculateWholesaleUnitPrice,
  calculateWholesaleTotal,
  getWholesaleTier,
  WHOLESALE_MINIMUM_QUANTITY,
} from "./wholesale";

test("wholesale tiers apply at their quantity thresholds", () => {
  expect(getWholesaleTier(11)).toBeNull();
  expect(getWholesaleTier(12).discountPercent).toBe(10);
  expect(getWholesaleTier(23).discountPercent).toBe(10);
  expect(getWholesaleTier(24).discountPercent).toBe(15);
  expect(getWholesaleTier(50).discountPercent).toBe(20);
});

test("wholesale unit prices and mixed-style quote totals use the order tier", () => {
  expect(calculateWholesaleUnitPrice(600, 12)).toBe(540);
  expect(
    calculateWholesaleTotal(
      [{ id: 1, price: 600 }, { id: 2, price: 800 }],
      { 1: 8, 2: 4 }
    )
  ).toBe(7200);
  expect(WHOLESALE_MINIMUM_QUANTITY).toBe(12);
});
