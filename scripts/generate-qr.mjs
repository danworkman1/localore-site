/**
 * Generates the homepage App Store QR code from `APP_STORE_URL`.
 *
 * Run automatically by the `predev` / `prebuild` script hooks, so the QR code
 * is always regenerated from the same constant the download button links to.
 * The output is gitignored — it is a build artifact, not a source asset.
 */
import { join } from 'node:path';
import QRCode from 'qrcode';

import { APP_STORE_URL } from '../src/config.mjs';

const OUTPUT = join(import.meta.dirname, '..', 'public', 'qr-appstore.png');

// 29 modules + 2x3 margin at scale 16 = 560px, comfortably sharp at the 140px
// the homepage renders it at. Margin 3 plus the card's CSS padding keeps the
// quiet zone wide enough to scan.
await QRCode.toFile(OUTPUT, APP_STORE_URL, { width: 560, margin: 3 });

console.log(`generate-qr: encoded ${APP_STORE_URL} -> public/qr-appstore.png`);
