// Pure selection and pagination logic shared by the checkout extension and unit tests.
const DEFAULT_LIMIT = 20;

export function normalizeProductsLimit(value) {
  if (value == null || (typeof value === "string" && !value.trim())) return DEFAULT_LIMIT;
  const limit = Number(value);
  if (!Number.isFinite(limit)) return DEFAULT_LIMIT;
  return Math.min(DEFAULT_LIMIT, Math.max(1, Math.trunc(limit)));
}

export function getRecommendedProducts(products, cartLines, configuredLimit) {
  const cartIds = new Set(
    (cartLines ?? []).map((line) => line?.merchandise?.product?.id).filter(Boolean)
  );
  const seen = new Set();
  return (products ?? []).filter((product) => {
    const variant = product?.variants?.nodes?.[0];
    if (!product?.id || cartIds.has(product.id) || seen.has(product.id) ||
        !variant?.id || variant.availableForSale === false) return false;
    seen.add(product.id);
    return true;
  }).slice(0, normalizeProductsLimit(configuredLimit));
}

export function getLayoutPage(products, layout, requestedIndex = 0) {
  const isSlider = layout !== "grid";
  const pageSize = isSlider ? 3 : 4;
  const maxIndex = isSlider ? Math.max(0, products.length - pageSize) : 0;
  const index = Number.isFinite(requestedIndex)
    ? Math.min(maxIndex, Math.max(0, Math.trunc(requestedIndex)))
    : 0;
  return {
    isSlider,
    index,
    canPrevious: isSlider && index > 0,
    canNext: isSlider && index < maxIndex,
    visibleProducts: products.slice(index, index + pageSize),
  };
}
