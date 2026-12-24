# Security policy

This repository contains development examples. It does not provide a guaranteed security support period.

## Reporting a vulnerability

Please report security-sensitive findings privately using GitHub's **Report a vulnerability** feature if it is enabled for this repository. If that option is unavailable, contact the repository maintainer via the [maintainer's GitHub profile](https://github.com/Shubham-Bhadeliya) and request a private reporting channel.

Include the affected branch/commit, impact, and safe reproduction steps using a development store. Do not post credentials, customer/merchant information, exploit details or access tokens in a public issue. Do not test third-party stores without explicit authorization.

## Development precautions

- Link Shopify CLI to your own development app and store.
- Keep environment variables and access tokens out of source control.
- Review requested app scopes and changes to checkout/pricing behavior before deployment.
- If a credential was accidentally committed, revoke or rotate it; deleting a file alone does not remove it from repository history.
