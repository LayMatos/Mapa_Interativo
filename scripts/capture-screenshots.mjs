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

async function toggleLayer(label, enable) {
  const btn = page.getByRole('button', { name: label, exact: true });
  const pressed = await btn.getAttribute('aria-pressed');
  const isOn = pressed === 'true';
  if (enable !== isOn) await btn.click();
}

const TAB_PATTERNS = {
  camadas: /Camadas/i,
  ferramentas: /Ferram/i,
  analise: /Análise/i,
};

async function openTab(id) {
  await page.getByRole('tab', { name: TAB_PATTERNS[id] ?? new RegExp(id, 'i') }).click();
  await page.waitForTimeout(400);
}

// Desktop — visão geral (mapa + sidebar)
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(baseUrl, { waitUntil: 'networkidle' });
await waitForMap();
await page.screenshot({ path: path.join(outDir, 'desktop-overview.png'), fullPage: true });

// Desktop — foco no mapa com camadas CR
const mapEl = page.locator('.leaflet-container').first();
await mapEl.scrollIntoViewIfNeeded();
await page.screenshot({ path: path.join(outDir, 'desktop-map.png') });

// Desktop — aba Ferramentas (medir entre pontos)
await openTab('ferramentas');
await page.screenshot({ path: path.join(outDir, 'desktop-tools.png'), fullPage: true });

// Desktop — rota sede CR 1 → CR 3 (linha reta + estradas)
await page.getByLabel('Tipo Origem (A)').selectOption('sede');
await page.getByLabel('Tipo Destino (B)').selectOption('sede');
const crSelects = page.locator('select').filter({
  has: page.locator('option[value="CR_1"]'),
});
await crSelects.nth(0).selectOption('CR_1');
await crSelects.nth(1).selectOption('CR_3');
await page.getByRole('button', { name: 'Calcular distância' }).click();
await page.getByText(/estradas \d/i).first().waitFor({ timeout: 20000 });
await page.waitForTimeout(800);
await mapEl.scrollIntoViewIfNeeded();
await page.screenshot({ path: path.join(outDir, 'desktop-measure-route.png') });

// Desktop — modo escuro
await openTab('camadas');
await page.getByRole('button', { name: /modo escuro/i }).click();
await page.waitForTimeout(800);
await page.screenshot({ path: path.join(outDir, 'desktop-dark-mode.png'), fullPage: true });
await page.getByRole('button', { name: /modo claro/i }).click();
await page.waitForTimeout(500);

// Desktop — contornos dos municípios
await toggleLayer('Áreas CR', false);
await toggleLayer('Contornos', true);
await page.waitForTimeout(1200);
await mapEl.scrollIntoViewIfNeeded();
await page.screenshot({ path: path.join(outDir, 'desktop-outlines.png') });

// Desktop — sedes dos CRs
await toggleLayer('Contornos', false);
await toggleLayer('Sedes', true);
await toggleLayer('Áreas CR', false);
await page.waitForTimeout(1200);
await page.screenshot({ path: path.join(outDir, 'desktop-markers.png') });

// Mobile
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(baseUrl, { waitUntil: 'networkidle' });
await waitForMap();
await page.screenshot({ path: path.join(outDir, 'mobile-overview.png'), fullPage: true });

await browser.close();
console.log('Screenshots saved to', outDir);
