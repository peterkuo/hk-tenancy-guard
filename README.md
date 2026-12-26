# HK Tenancy Fixed/Break Check (`hk-tenancy-guard`)

**Live App**: https://peterkuo.github.io/hk-tenancy-guard/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable Hong Kong residential tenancy calculator (`HK` region only). Calculates **1+1 fixed/break ("死約 / 生約")** notice dates and earliest legal move-out dates, checks **2+1 security deposit + advance rent** and **Cap. 117 Stamp Duty**, and provides an interactive **rates / government rent / management fee responsibility checklist**.

> **Disclaimer**: For local estimation reference only — not official legal, tax, or financial advice. Incorporates 2025–2026 Hong Kong tenancy conventions, Stamp Duty Ordinance (Cap. 117) First Schedule Head 1(2) rates, Form CR109 1-month filing rule, and Landlord and Tenant (Consolidation) Ordinance (Cap. 7) Part IVA subdivided-unit deposit cap.

## Features

- **1+1 Fixed & Break Term Notice Calculator**: Supports `12+12 (1+1)`, `18+6`, `6+6`, and `24m Fixed` terms with `1m / 2m / 14d` notice periods and both Hong Kong break-clause drafting variants (**"After fixed term ends (13m+)"** vs **"Advance notice before fixed ends (12m)"**).
- **Visual 1+1 Timeline**: Inline pure SVG timeline showing commencement, fixed-term end, breakable window, lease expiry, and today's position.
- **2+1 Deposit & Cap. 117 Stamp Duty Check**: Instant breakdown of security deposit, advance rent, total upfront cash, and statutory stamp duty (`0.25%` ≤1 yr, `0.50%` >1–3 yrs, `1.00%` >3 yrs + HK$5 counterpart, 50/50 split) with Part IVA subdivided-unit (`劏房`) 2-month deposit cap alerts.
- **Rates, Gov't Rent & Management Fee Checklist**: Switch between **All-inclusive (全包)** and **Exclusive (不包差餉/管理費)** presets, cycle each item's payer (`Landlord / Tenant / 50/50`), and track verified contract clauses locally.
- **100% Local & Offline**: All inputs and checklist states stay in browser `localStorage` on your device. Zero tracking of inputs, zero runtime CDN dependencies.
- **Languages**: Supports Traditional Chinese (`zh-TW`, matching `zh-HK`/`zh-MO`/`zh-Hant`) and English (`en`), with unsupported primary languages falling back to `en`.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/hk-tenancy-guard/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
