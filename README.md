# Shopify Checkout Product Recommendations

A developer-oriented Shopify app that adds product recommendations to checkout. Built with React Router, Shopify App Bridge, Preact, and Shopify Checkout UI Extensions. The extension fetches real store products, excludes products already in the cart, and lets shoppers add eligible variants directly from checkout.

## Features

- Slider layout (three products at a time) or grid layout (up to four products).
- Merchant-configurable recommendation limit from 1 to 20.
- Excludes products already in the current cart, duplicates, and unavailable or missing first variants.
- Handles empty results without displaying fabricated products.
- Formats prices using the checkout locale and currency.
- Dependency-free tests for recommendation selection and navigation.

The sample app includes Shopify authentication and Prisma session storage. This branch does **not** include a cart-transform or VIP discount function.

## Get started

### Requirements

- Node.js 22.12 or later (see the engine range in [package.json](package.json)).
- npm, the [Shopify CLI](https://shopify.dev/docs/apps/build/cli-for-apps), and your own authorized Shopify development store.
- Access to the supported checkout UI extension target; check the [Shopify checkout extension documentation](https://shopify.dev/docs/api/checkout-ui-extensions) for plan and API-version requirements.

```sh
git clone --branch product-recommendation-checkout https://github.com/Shubham-Bhadeliya/Shopify-Apps.git
cd Shopify-Apps
npm ci
npm install -g @shopify/cli@latest
shopify app config link
npm run setup
shopify app dev
```

Link the app to your **own development app and store** first. The checked-in configuration originated from the developer's test app; do not deploy its config to another store. Keep secrets, tokens and session databases out of source control.

### Configure the extension

1. Install the linked app on your development store.
2. In the Shopify checkout editor, add the checkout UI extension.
3. Choose the slider or grid layout and the product limit.
4. Test with real products, including products already in the cart, unavailable first variants and an empty result.
5. Verify the Add action and price/currency display before deploying to any production checkout.

The extension queries the first 20 Storefront API products and uses each product's first variant. It is a simple non-personalized recommendation example, not an AI-driven recommendation system.

## Code and tests

| File | Purpose |
| --- | --- |
| [Checkout.jsx](extensions/checkout-ui/src/Checkout.jsx) | Checkout extension UI and cart actions |
| [recommendations.js](extensions/checkout-ui/src/recommendations.js) | Product selection, limits and slider/grid pagination |
| [shopify.extension.toml](extensions/checkout-ui/shopify.extension.toml) | Checkout targeting and merchant settings |
| [checkout-recommendations.test.mjs](tests/checkout-recommendations.test.mjs) | Regression tests |

```sh
npm test          # Node.js unit tests; no dependency installation required
npm run lint      # after npm ci
npm run build     # after npm ci and app configuration
```

GitHub Actions runs the recommendation unit tests on pushes and pull requests. Unit tests cover recommendation logic, not the actual Shopify-hosted checkout UI; development-store integration testing is still required.

## Contributing and security

This is a developer example, not a published Shopify App Store listing or a production-supported service. Focused fixes, reproducible issues and useful examples are welcome.

See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and [project changelog](docs/PROJECT_CHANGELOG.md).

## License and attribution

MIT licensed project modifications; original Shopify copyright and license terms are retained in [LICENSE](LICENSE). Based on the [Shopify React Router app template](https://github.com/Shopify/shopify-app-template-react-router). This is an independent project; Shopify marks belong to their respective owners.
