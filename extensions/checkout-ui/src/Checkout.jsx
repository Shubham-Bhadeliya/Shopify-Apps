import '@shopify/ui-extensions/preact';
import { render } from "preact";
import { useEffect, useState } from "preact/hooks";

export default async () => {
  render(<Extension />, document.body);
};

function Extension() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingId, setAddingId] = useState(null);
  const [error, setError] = useState(null);

  // Slider state
  const [startIndex, setStartIndex] = useState(0);

  // Resolve locale + currency early so they are available everywhere
  const locale = shopify.localization?.language?.value ?? 'en';
  const defaultCurrency = shopify.localization?.currency?.value ?? 'USD';

  // Read config settings set by the merchant in the Shopify Admin
  const settings = shopify.settings?.value ?? {};
  const layoutType = settings.layout_type ?? 'slider';
  const productsLimit = Number(settings.products_limit ?? 20);

  // Fetch store products from the Storefront API on mount
  useEffect(() => {
    async function fetchProducts() {
      try {
        const { data, errors } = await shopify.query(`
          query GetProducts {
            products(first: 20) {
              nodes {
                id
                title
                images(first: 1) {
                  nodes { url }
                }
                variants(first: 1) {
                  nodes {
                    id
                    price { amount currencyCode }
                  }
                }
              }
            }
          }
        `);

        if (errors?.length) {
          console.error('Storefront API errors', errors);
          setError('Failed to load products');
        } else {
          setProducts(data?.products?.nodes ?? []);
        }
      } catch (err) {
        console.error('Error fetching products', err);
        setError('Error loading recommendations');
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  // Read current cart lines and filter out products already in the cart
  const cartLines = shopify.lines.value ?? [];
  const cartProductIds = new Set(
    cartLines.map((line) => line.merchandise?.product?.id).filter(Boolean)
  );

  const eligibleProducts = products.filter(
    (p) => !cartProductIds.has(p.id) && p.variants?.nodes?.[0]?.id
  );

  // Limit products based on CMS setting
  const limitedProducts = eligibleProducts.slice(0, productsLimit);

  // Fallback mock products for development/testing so the slider/grid works immediately
  const MOCK_PRODUCTS = [
    {
      id: 'mock-product-1',
      title: 'Demo Watch',
      images: {
        nodes: [{ url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80' }]
      },
      variants: {
        nodes: [{
          id: 'mock-variant-1',
          price: { amount: '29.99', currencyCode: defaultCurrency }
        }]
      }
    },
    {
      id: 'mock-product-2',
      title: 'Demo Sneakers',
      images: {
        nodes: [{ url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&q=80' }]
      },
      variants: {
        nodes: [{
          id: 'mock-variant-2',
          price: { amount: '79.99', currencyCode: defaultCurrency }
        }]
      }
    },
    {
      id: 'mock-product-3',
      title: 'Demo Backpack',
      images: {
        nodes: [{ url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&q=80' }]
      },
      variants: {
        nodes: [{
          id: 'mock-variant-3',
          price: { amount: '49.99', currencyCode: defaultCurrency }
        }]
      }
    },
    {
      id: 'mock-product-4',
      title: 'Demo Sunglasses',
      images: {
        nodes: [{ url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=200&q=80' }]
      },
      variants: {
        nodes: [{
          id: 'mock-variant-4',
          price: { amount: '19.99', currencyCode: defaultCurrency }
        }]
      }
    }
  ];

  const displayProducts = loading
    ? []
    : limitedProducts.length > 0 ? limitedProducts : MOCK_PRODUCTS;

  async function handleAdd(variantId) {
    if (variantId.startsWith('mock-variant-')) {
      setError('This is a demo product. Add real products in your Shopify Admin to test adding to cart.');
      return;
    }
    setAddingId(variantId);
    setError(null);
    try {
      const result = await shopify.applyCartLinesChange({
        type: 'addCartLine',
        merchandiseId: variantId,
        quantity: 1,
      });
      if (result.type === 'error') {
        setError(result.message ?? 'Could not add item to cart');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setAddingId(null);
    }
  }

  function formatPrice(amount, currencyCode) {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currencyCode ?? defaultCurrency,
    }).format(parseFloat(amount ?? '0'));
  }

  // ── Loading skeleton ──────────────────────────────────────────────────────
  if (loading) {
    return (
      <s-stack
        direction="column"
        gap="base"
        padding="base"
        background="base"
        borderRadius="base"
        border="base base"
        alignItems="center"
      >
        <s-heading level={3}>Recommended for you</s-heading>
        <s-spinner />
      </s-stack>
    );
  }

  // Determine which products are visible on the screen based on layoutType setting
  const isSlider = layoutType === 'slider';

  // Grid shows max 4 products (2 rows x 2 columns). Slider shows 3 products at a time.
  const visibleProducts = isSlider
    ? displayProducts.slice(startIndex, startIndex + 3)
    : displayProducts.slice(0, 4);

  // ── Render a single product card ──────────────────────────────────────────
  function renderProductCard(product) {
    const variant = product.variants.nodes[0];
    const imageUrl = product.images.nodes[0]?.url;
    const price = formatPrice(variant.price?.amount, variant.price?.currencyCode);

    return (
      <s-stack
        key={product.id}
        direction="column"
        gap="small"
        padding="small"
        background="subdued"
        borderRadius="base"
        border="base base"
        alignItems="center"
        justifyContent="space-between"
      >
        <s-stack direction="column" gap="none" alignItems="center">
          {imageUrl
            ? <s-product-thumbnail src={imageUrl} alt={product.title} size="base" />
            : <s-product-thumbnail size="base" />
          }
          <s-stack direction="column" gap="none" alignItems="center" paddingBlockStart="small">
            <s-text type="strong" size="small">{product.title}</s-text>
            <s-text size="small" color="subdued" paddingBlockStart="base">{price}</s-text>
          </s-stack>
        </s-stack>

        <s-button
          variant="secondary"
          inlineSize="fill"
          disabled={addingId !== null}
          loading={addingId === variant.id}
          onClick={() => handleAdd(variant.id)}
        >
          Add
        </s-button>
      </s-stack>
    );
  }

  // ── Upsell Layout ──────────────────────────────────────────────────────────
  return (
    <s-stack
      direction="column"
      gap="base"
      padding="base"
      background="base"
      borderRadius="base"
      border="base base"
    >
      <s-stack direction="column" gap="base" alignItems="center">
        <s-heading level={3}>Recommended for you</s-heading>
      </s-stack>

      {error && (
        <s-banner tone="critical" heading="Notice">
          {error}
        </s-banner>
      )}

      {isSlider ? (
        <s-stack direction="column" gap="base" alignItems="center">
          {/* Arrow buttons - using s-grid to force them into one row, centered */}
          <s-grid gridTemplateColumns="auto auto" gap="small" justifyContent="center">
            <s-button
              variant="secondary"
              disabled={startIndex === 0}
              onClick={() => setStartIndex(startIndex - 1)}
              accessibilityLabel="Previous slide"
            >
              <s-icon type="chevron-left" size="small" />
            </s-button>
            <s-button
              variant="secondary"
              disabled={startIndex >= displayProducts.length - 3}
              onClick={() => setStartIndex(startIndex + 1)}
              accessibilityLabel="Next slide"
            >
              <s-icon type="chevron-right" size="small" />
            </s-button>
          </s-grid>

          {/* Product cards */}
          <s-grid gridTemplateColumns="1fr 1fr 1fr" gap="base">
            {visibleProducts.map(renderProductCard)}
          </s-grid>
        </s-stack>
      ) : (
        /* ── Grid layout: 2 columns, max 4 products (2 rows x 2 columns) ── */
        <s-grid gridTemplateColumns="1fr 1fr" gap="base">
          {visibleProducts.map(renderProductCard)}
        </s-grid>
      )}
    </s-stack>
  );
}