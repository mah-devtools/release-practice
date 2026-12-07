# MAH Free Release Practice

A small, dependency-free local exercise for practising HTTP deployment smoke tests and planning payment acceptance tests. No signup, network service, credentials or paid API is needed. The fixture listens only on `127.0.0.1:8787`. All responses and payment scenarios are synthetic.

## Run the HTTP exercise

Requires Node.js 22+ and curl. In one terminal:

```sh
node examples/smoke-fixture.mjs
```

In another terminal (use `curl.exe` instead of `curl` on Windows PowerShell):

```sh
curl -q -sS -D - -o /dev/null --max-time 15 http://127.0.0.1:8787/
curl -q -sS -D - -o /dev/null --max-time 15 http://127.0.0.1:8787/api/private
curl -q -sS -D - -o /dev/null --max-time 15 http://127.0.0.1:8787/account
```

Windows PowerShell: use `curl.exe` and replace `/dev/null` with `NUL`. Do not add `-L`: the redirect itself is evidence.

| Path | Intended status | Fixture status |
|---|---:|---:|
| `/` | 200 | 200 |
| `/api/private` | 401 | 401 |
| `/account` | 302, Location `/sign-in` | 302 |
| `/missing` | 404 | 404 |
| `/demo-regression` | 401 | 200 (deliberate mismatch) |

A 200 is not universally a pass. Compare against the intended response, including the redirect location where relevant. Run `node --test` to verify the synthetic fixture's behaviour. Stop the fixture with Ctrl+C. The example is not a security audit and should not be exposed publicly.

## Payment acceptance worksheet

Open `examples/payment-test-matrix.csv` in a spreadsheet editor. Record observed order, payment and access states independently; retain evidence references. Leave missing evidence **Untested**. Refund and dispute policies differ by product. Use test data only, not real customer data, secrets or card numbers.

## Free browser tools

- [curl command builder](https://mah-developer-tools.pages.dev/resources/curl-command-builder/)
- [HTTP status simulator](https://mah-developer-tools.pages.dev/resources/http-status-check/)
- [Refund/access evidence checker](https://mah-developer-tools.pages.dev/resources/refund-check/)
- [Webhook replay simulator](https://mah-developer-tools.pages.dev/resources/webhook-replay/)
- [Practical HTTP smoke test guide](https://mah-developer-tools.pages.dev/guides/curl-smoke-test/)

## Optional commercial tools

This repository contains only the free practice materials. MAH Developer Tools also sells separate local tools: [Release Evidence Toolkit](https://mah-developer-tools.pages.dev/release/) (£9.99 base price), [Payment Assurance](https://mah-developer-tools.pages.dev/payment/) (£14.99 base price), and [Developer Assurance Bundle](https://mah-developer-tools.pages.dev/bundle/) (£19.99 base price). One-time purchases; applicable tax shown at checkout. Neither toolkit is a comprehensive security or accounting audit. Payment Assurance works with normalised test exports, not live processor access.

## Feedback

Please report reproducible issues with synthetic inputs only. No secrets, private URLs or personal information.
