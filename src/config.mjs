/**
 * Shared site constants.
 *
 * Plain `.mjs` (not `.ts`) so that both the Astro pages and the plain Node
 * build scripts under `scripts/` can import it without a TypeScript loader —
 * the Cloudflare build runs on Node 22, which does not strip types by default.
 */

/**
 * Canonical App Store listing for the Localore iOS app.
 *
 * Deliberately the region-agnostic short form: Apple resolves it to the
 * viewer's own storefront, rather than pinning everyone to `/au/`.
 *
 * This is the single source of truth for the App Store link. The homepage
 * download button uses it directly, and `scripts/generate-qr.mjs` encodes this
 * exact string into `public/qr-appstore.png` on every dev/build run — so the
 * button and the QR code cannot drift apart.
 */
export const APP_STORE_URL = 'https://apps.apple.com/app/id6769974492';
