# Contributing

Thanks for your interest in Shopify Apps.

## Before opening a change

- Use an authorized development store and follow the setup in [README.md](README.md).
- Search existing issues and pull requests to avoid duplicate work.
- For bugs, include the extension, branch/commit, API version, expected behavior, actual behavior and minimal reproduction steps. Never include merchant data or credentials.

## Development

1. Fork the repository or create a topic branch if you have write access.
2. Make a small, focused change, with appropriate tests.
3. Run `npm test`; when dependencies and the Shopify CLI are available, also run the relevant build, lint and Shopify Function integration tests documented in the README.
4. Open a pull request explaining the reason for the change, how to reproduce it, and the exact checks run. Disclose checks you could not run.

For changes to checkout behavior, include the development-store test scenarios. For pricing changes, cover guest and tagged customer cases, quantities, currencies and rounding where applicable.

Do not include secrets, session databases, production shop data, unrelated formatting changes or generated build output. By submitting a contribution, you agree to license the contribution under the project's MIT license and represent that you have the right to contribute it.
