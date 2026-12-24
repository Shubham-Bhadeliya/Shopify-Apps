# Checkout recommendations extension

This checkout UI block queries the Storefront API for up to 20 products and uses their first variants. Products already in the cart, duplicates, missing variants and unavailable first variants are excluded. Empty results render no product cards.

Configure `layout_type` as `slider` (three at a time) or `grid` (up to four), and `products_limit` between 1 and 20. Use a supported, authorized development checkout to verify the UI, cart exclusions, navigation and Add action.

See the [project README](../../README.md) for setup, tests and limitations.
