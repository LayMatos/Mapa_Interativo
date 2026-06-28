import { chromium, devices } from 'playwright';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outFile = path.resolve(__dirname, '../docs/screenshots/mobile-overview.png');
const baseUrl = 'http://127.0.0.1:4173';

const browser = await chromium.launch();
const context = await browser.newContext({
  ...devices['iPhone 14'],
  locale: 'pt-BR',
});
const page = await context.newPage();

await page.goto(baseUrl, { waitUntil: 'networkidle' });
await page.waitForSelector('.leaflet-container', { timeout: 30000 });
await page.waitForTimeout(3500);

await page.screenshot({
  path: outFile,
  fullPage: true,
  animations: 'disabled',
});

await browser.close();
console.log('Updated', outFile);
