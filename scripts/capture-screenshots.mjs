import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../docs/screenshots');
const baseUrl = 'http://127.0.0.1:4173';

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();

async function waitForMap() {
  await page.waitForSelector('.leaflet-container', { timeout: 30000 });
  await page.waitForTimeout(2500);
}

// Desktop — visão geral
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(baseUrl, { waitUntil: 'networkidle' });
await waitForMap();
await page.screenshot({ path: path.join(outDir, 'desktop-overview.png'), fullPage: true });

// Desktop — mapa com camadas visíveis (scroll to map)
const mapEl = page.locator('.leaflet-container').first();
await mapEl.scrollIntoViewIfNeeded();
await page.screenshot({ path: path.join(outDir, 'desktop-map.png') });

// Desktop — modo escuro
await page.getByRole('button', { name: /modo escuro/i }).click();
await page.waitForTimeout(800);
await page.screenshot({ path: path.join(outDir, 'desktop-dark-mode.png'), fullPage: true });
await page.getByRole('button', { name: /modo claro/i }).click();
await page.waitForTimeout(500);

// Desktop — contornos dos municípios
await page.getByLabel('Contornos dos municípios').click();
await page.getByLabel('Áreas por CR').click();
await page.waitForTimeout(1200);
await mapEl.scrollIntoViewIfNeeded();
await page.screenshot({ path: path.join(outDir, 'desktop-outlines.png') });

// Desktop — sedes dos CRs
await page.getByLabel('Contornos dos municípios').click();
await page.getByLabel('Áreas por CR').click();
await page.getByLabel('Sedes dos CRs').click();
await page.waitForTimeout(1200);
await page.screenshot({ path: path.join(outDir, 'desktop-markers.png') });

// Mobile
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(baseUrl, { waitUntil: 'networkidle' });
await waitForMap();
await page.screenshot({ path: path.join(outDir, 'mobile-overview.png'), fullPage: true });

await browser.close();
console.log('Screenshots saved to', outDir);
