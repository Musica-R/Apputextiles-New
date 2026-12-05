export const WHOLESALE_MINIMUM_QUANTITY = 12;

export const WHOLESALE_TIERS = [
  { minimumQuantity: 12, label: "12–23 pieces", discountPercent: 10 },
  { minimumQuantity: 24, label: "24–49 pieces", discountPercent: 15 },
  { minimumQuantity: 50, label: "50+ pieces", discountPercent: 20 },
];

export const getWholesaleTier = (quantity) =>
  [...WHOLESALE_TIERS]
    .reverse()
    .find((tier) => quantity >= tier.minimumQuantity) || null;

export const getWholesaleBasePrice = (product) => {
  const offerPrice = Number(product?.offerPrice);
  if (Number.isFinite(offerPrice) && offerPrice > 0) return offerPrice;

  const price = Number(product?.price);
  return Number.isFinite(price) && price > 0 ? price : 0;
};

export const calculateWholesaleUnitPrice = (basePrice, quantity) => {
  const discount = getWholesaleTier(quantity)?.discountPercent || 0;
  return Math.round(basePrice * (1 - discount / 100) * 100) / 100;
};

export const calculateWholesaleTotal = (products, quantities) => {
  const totalQuantity = products.reduce(
    (total, product) => total + (Number(quantities[product.id]) || 0),
    0
  );

  return products.reduce((total, product) => {
    const quantity = Number(quantities[product.id]) || 0;
    return (
      total +
      calculateWholesaleUnitPrice(getWholesaleBasePrice(product), totalQuantity) *
        quantity
    );
  }, 0);
};
