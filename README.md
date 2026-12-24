# Shopify Apps

Open-source example Shopify applications and extensions built with React Router, Shopify App Bridge, Preact and Shopify Functions. This repository is intended for developers experimenting with checkout customization on their own development stores.

## Implementations

| Extension | What it does | Source |
| --- | --- | --- |
| Checkout product recommendations | Queries products using the Storefront API, excludes products already in the cart, offers slider/grid layouts and adds selected variants to the cart. | [Checkout UI](extensions/checkout-ui/src/Checkout.jsx) |
| VIP cart transform | Checks for the `VIP` customer tag and returns a 50% fixed-price-per-unit adjustment for each cart line. Regular customers and guests receive no changes. | [Cart Transform](extensions/cart-transformer/src/cart_transform_run.ts) |

The React Router app includes Shopify authentication, Prisma-backed session storage and sample admin functionality derived from Shopify's app template.

## Getting started

### Requirements

- Node.js 22.12 or later (see the Node engine range in [package.json](package.json)).
- npm and the [Shopify CLI](https://shopify.dev/docs/apps/build/cli-for-apps).
- A Shopify developer account with access to a development store. Check the [checkout extension requirements](https://shopify.dev/docs/api/checkout-ui-extensions) and [cart transform requirements](https://shopify.dev/docs/api/functions/reference/cart-transform) for your plan and API version.

### Run locally

```sh
git clone https://github.com/Shubham-Bhadeliya/Shopify-Apps.git
cd Shopify-Apps
npm ci
npm install -g @shopify/cli@latest
shopify app config link
npm run setup
shopify app dev
```

Link the project to **your own test app and development store** before running the CLI. The repository configuration originated from the developer's test app. Do not deploy that configuration to another store or share app secrets. The CLI supplies development environment values; do not commit `.env`, access tokens, or session databases.

### Checkout recommendations

1. Install your linked app on a supported development store.
2. In the checkout editor, add the checkout UI extension.
3. Set the layout (slider or grid) and product limit.
4. Verify displayed items, cart exclusions and Add actions with real test products.

The existing checkout extension uses mock products as an empty-results fallback. Mock variants cannot be added; this behavior is intended for development previews and should be removed or explicitly gated before production use.

### VIP cart transform

Use the cart transform only on an authorized test store. The input query checks for the exact `VIP` customer tag.

- A customer without the tag, or a guest, receives no operations.
- A VIP customer receives an adjustment equal to 50% of each cart line's original per-unit amount, serialized with two decimal places.
- For example, 3 units at 100.00 per unit are adjusted to 50.00 per unit, not 50.00 for the whole line.

Validate function activation, currency rounding, discount interactions and store-specific restrictions before use in production. Shopify controls eligibility and function execution at checkout.

## Development checks

```sh
npm test                 # dependency-free cart transform unit tests (Node 22.12+)
npm run lint             # application lint, after npm ci
npm run build            # app build, after npm ci and configuration
npm run test --workspace=cart-transformer -- --run  # Shopify function integration fixtures
```

The unit tests cover regular and guest customers, VIP pricing, multiple lines, empty carts, free products and decimal serialization. The Shopify integration test additionally requires the CLI's function-building tools; it is not the same as the local unit test. A passing unit test does not certify checkout behavior or deployment readiness.

GitHub Actions runs the dependency-free unit tests for pushes and pull requests.

## Project status and contributions

This is a developer-oriented project, not a published Shopify App Store listing or a production-supported application. Feedback, reproducible bug reports and focused improvements are welcome. See [Contributing](CONTRIBUTING.md), [Security](SECURITY.md) and [Project changelog](docs/PROJECT_CHANGELOG.md).

## Attribution and license

Built on [Shopify's React Router app template](https://github.com/Shopify/shopify-app-template-react-router) with project-specific checkout and cart transform examples. Original Shopify copyright and license terms are retained in [LICENSE](LICENSE). Project modifications are available under the MIT license. Shopify and related marks belong to their respective owners; this is an independent project.
