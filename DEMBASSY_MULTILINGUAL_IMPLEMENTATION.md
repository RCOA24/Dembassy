# D’Embassy — Multilingual Website Implementation

## Objective

Implement production-ready internationalization (i18n) for https://dembassy.ky using the existing Next.js application and GoDaddy static hosting. Preserve the existing design, functionality, email integrations, and indexed URLs.

## Supported languages

| Language | Native label | Locale | Translation dictionary |
|---|---|---|---|
| English (default) | English | `en` | `en.json` |
| Chinese (Simplified) | 简体中文 | `zh-CN` | `zh-CN.json` |
| Filipino | Filipino | `fil` | `fil.json` |
| Nepali | नेपाली | `ne` | `ne.json` |
| Hindi | हिन्दी | `hi` | `hi.json` |
| Spanish | Español | `es` | `es.json` |

Chinese is assumed to mean Simplified Chinese; confirm with the client before release. English remains the source language. All translated content requires client or native-speaker review.

## Instructions for Codex

Act as a senior Next.js software engineer and technical architect. Inspect the repository before editing. Identify the installed Next.js version, routing model, existing URLs, static export configuration, shared components, forms, metadata, sitemap, and deployment artifacts. Adapt the implementation to the existing architecture rather than forcing a full rewrite.

### 1. Internationalization architecture

- Use a version of `next-intl` compatible with the installed Next.js version.
- Maintain six translation dictionaries, with consistent keys and nested namespaces by page or component.
- Register `en`, `zh-CN`, `fil`, `ne`, `hi`, and `es` as supported locales; default to `en`.
- Use strongly typed locale values and translation keys where supported.
- Translate navigation, headings, body copy, buttons, forms, placeholders, validation messages, accessible labels, footer, and metadata.
- Preserve company names, addresses, contact details, technical terminology, and factual claims. Do not invent content.
- Generate translations at development time; do not introduce runtime translation APIs, API keys, or paid translation dependencies.
- Detect missing or inconsistent translation keys during validation. Do not silently publish incomplete translations.

### 2. Routing and static export

Preserve existing English URLs and generate localized equivalents for other languages. For example, if `/services/` already exists:

| Locale | Example URL |
|---|---|
| English | `/services/` |
| Chinese | `/zh-CN/services/` |
| Filipino | `/fil/services/` |
| Nepali | `/ne/services/` |
| Hindi | `/hi/services/` |
| Spanish | `/es/services/` |

These paths are illustrative; use the actual existing routes and trailing-slash conventions.

- Keep `output: 'export'` and the existing hosting-compatible configuration.
- For App Router implementations, use `generateStaticParams()` and the appropriate static-rendering configuration for the installed `next-intl` version.
- Do not rely on middleware/proxy, SSR, runtime redirects, or a Node.js production server.
- Note that `localePrefix: 'as-needed'` alone does not generate unprefixed English routes on static hosting. Explicitly implement and verify unprefixed English pages using shared components or another compatible static route structure. If this cannot be achieved cleanly, report the trade-off before changing public URLs.
- Generate every supported page and locale at build time. Ensure direct navigation and page refresh work on GoDaddy.
- Keep internal links locale-aware; preserve query strings and fragments when switching languages where applicable.
- Do not localize API endpoints, asset paths, email addresses, or external links indiscriminately.

### 3. Language selector and UI/UX

- Add a reusable, responsive language selector to the existing header and mobile navigation.
- Use a globe icon and native language names; flags are optional and should not be the sole language indicator.
- Show the current language and preserve the current page when switching.
- Use accessible keyboard navigation, focus states, labels, and suitable touch targets.
- Persist the selection locally if useful, without overriding an explicitly requested locale URL or creating redirect loops.
- Preserve branding, colors, animations, spacing, and existing functionality.
- Verify font coverage for Chinese and Devanagari (Hindi and Nepali). Use appropriate fallback fonts, avoid clipping, and test text wrapping on mobile.

### 4. Multilingual SEO

- Set the correct `<html lang>` for each rendered page.
- Provide localized titles, descriptions, and social metadata where applicable.
- Generate self-referencing canonical URLs and reciprocal `hreflang` annotations for equivalent pages, including `x-default` pointing to the default English page.
- Update the sitemap with all indexable localized pages. Use the production origin `https://dembassy.ky`.
- Preserve existing English URLs, robots directives, structured data, and SEO configuration unless a change is necessary and documented.
- Ensure translated content is present in exported HTML, not only after client-side JavaScript executes.

### 5. Security and integration constraints

- Do not change DNS, nameservers, MX, SPF, DKIM, DMARC, SSL, or Microsoft 365 configuration.
- Preserve existing PHP/API endpoints, email delivery logic, form payload contracts, validation, and anti-spam protections.
- Translate visible form labels and messages without altering backend field names or machine-readable values.
- Do not expose credentials, secrets, or environment variables in the static frontend.
- Avoid unrelated refactoring, dependencies, or redesigns.

### 6. Testing and acceptance criteria

- [ ] All six languages are available in desktop and mobile navigation.
- [ ] English remains the default; existing English URLs continue to work.
- [ ] Language switching keeps the visitor on the equivalent page.
- [ ] Every localized route works on direct navigation and refresh.
- [ ] All visible content is translated, with no missing keys or unintended English fallback.
- [ ] Chinese, Hindi, and Nepali characters render correctly.
- [ ] No text clipping, overlap, or layout regression at mobile, tablet, and desktop sizes.
- [ ] Existing forms, email integration, and backend contracts remain functional.
- [ ] Canonical URLs, hreflang, metadata, HTML language attributes, and sitemap are correct.
- [ ] Linting (if configured), TypeScript checks, and production build pass.
- [ ] The `out/` directory contains the expected static HTML for every page and locale.
- [ ] No runtime Node.js server or translation API is required.
- [ ] Client or native-speaker translation review is completed before production release.

## Suggested dictionary structure

Adapt paths to the actual repository:

```text
messages/
  en.json
  zh-CN.json
  fil.json
  ne.json
  hi.json
  es.json
src/
  i18n/
  components/
    LanguageSwitcher.tsx
```

Example locale configuration (routing structure must be adapted to static export):

```ts
export const locales = ['en', 'zh-CN', 'fil', 'ne', 'hi', 'es'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';
```

## Deployment workflow

1. Create a feature branch: `feature/multilingual-support`.
2. Implement and validate locally without modifying production.
3. Run the project's lint, type-check, and build commands as available. Inspect `out/`.
4. Review translations and test the export in a static-server environment matching GoDaddy conventions.
5. Back up existing production website files, including configuration and backend files.
6. Deploy the approved static output without overwriting PHP/API endpoints or unrelated files.
7. Smoke-test all six languages, existing English URLs, forms, and SEO metadata in production. Restore the backup if a critical regression occurs.

## Required implementation report

After implementing, provide:

- Architecture findings and chosen routing approach.
- List of changed files and newly installed dependencies.
- Translation coverage and any text requiring client review.
- Actual lint, type-check, build, and test results; distinguish untested items from passing tests.
- Exported route inventory and any hosting configuration requirements.
- Deployment and rollback instructions, plus any unresolved risks.

Do not deploy to production or modify external services without explicit approval.

## References

- Next.js internationalization: https://nextjs.org/docs/app/guides/internationalization
- Next.js static exports: https://nextjs.org/docs/app/guides/static-exports
- next-intl documentation: https://next-intl.dev/

## Assumptions

This specification assumes the existing D’Embassy site uses Next.js static export on GoDaddy. The repository has not been inspected in preparing this document. Route examples, component names, and configuration details must be verified against the actual codebase.
