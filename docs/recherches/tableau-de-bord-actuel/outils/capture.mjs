// Lit à côté de lui cookie.txt (cookie de session du compte fictif), real.txt (chaînes des comptes réels à masquer),
// teams.txt (noms d’équipes réelles) et sections.txt : aucun de ces fichiers n’est versionné.
// Capture jetable du tableau de bord actuel (Question #58) : chaque section, deux largeurs, un Thème.
// usage : node capture.mjs <themeId> <outDir>
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const [themeId, outDir] = process.argv.slice(2);
const here = path.dirname(new URL(import.meta.url).pathname);
const [cookieName, ...rest] = fs.readFileSync(path.join(here, 'cookie.txt'), 'utf8').trim().split('=');
const cookieValue = rest.join('=');
const masks = fs.readFileSync(path.join(here, 'real.txt'), 'utf8').split('\n').map((s) => s.trim()).filter((s) => s.length > 3)
  .concat(fs.existsSync(path.join(here, 'teams.txt')) ? fs.readFileSync(path.join(here, 'teams.txt'), 'utf8').split('\n').map((s) => s.trim()).filter((s) => s.length > 2) : []);
const sections = fs.readFileSync(path.join(here, 'sections.txt'), 'utf8').split(/\s+/).filter(Boolean);
const WIDTHS = [ { w: 1440, h: 900 }, { w: 390, h: 844 } ];
const MAX_H = { 1440: 3200, 390: 5200 };
fs.mkdirSync(outDir, { recursive: true });

const audit = () => {
  const out = { shadowsBlur: 0, shadowsHard: 0, gradients: 0, tints: 0, iconDiscs: 0, radii: {}, fontSizes: {}, families: {}, iconFamilies: {}, smallText: 0, textNodes: 0, primaryUse: 0, statCards: 0, pills: 0, transforms: 0, uppercaseSpaced: 0 };
  const holder = [document.documentElement, document.body, ...document.querySelectorAll('body > *, [class*="dashboard"]')].find((e) => getComputedStyle(e).getPropertyValue('--wsd-primary').trim()) || document.body;
  const primary = getComputedStyle(holder).getPropertyValue('--wsd-primary').trim().toLowerCase();
  const hexToRgb = (h) => { const m = h.replace('#', '').match(/.{2}/g); return m ? `rgb(${m.map((x) => parseInt(x, 16)).join(', ')})` : ''; };
  const pRgb = primary.startsWith('#') ? hexToRgb(primary) : primary;
  const vis = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  for (const el of document.querySelectorAll('body *')) {
    if (!vis(el)) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    if (cs.boxShadow && cs.boxShadow !== 'none') {
      for (const part of cs.boxShadow.split(/,(?![^(]*\))/)) {
        const nums = part.replace(/rgba?\([^)]*\)/, '').match(/-?\d+(\.\d+)?px/g) || [];
        if (part.includes('inset')) continue;
        const [x, y, blur] = nums.map(parseFloat);
        if (blur > 0) out.shadowsBlur++; else if (x || y) out.shadowsHard++;
      }
    }
    if (/gradient/.test(cs.backgroundImage)) out.gradients++;
    const bg = cs.backgroundColor;
    const a = bg.match(/rgba\([^)]*,\s*([\d.]+)\)/);
    if (a && +a[1] > 0.04 && +a[1] < 0.6) out.tints++;
    if (pRgb && (bg === pRgb || cs.color === pRgb || cs.borderTopColor === pRgb && cs.borderTopWidth !== '0px')) out.primaryUse++;
    const r = el.getBoundingClientRect();
    const rad = parseFloat(cs.borderTopLeftRadius);
    const hasBox = bg !== 'rgba(0, 0, 0, 0)' || cs.borderTopWidth !== '0px' || cs.boxShadow !== 'none';
    if (hasBox && rad > 0) {
      const key = rad >= Math.min(r.width, r.height) / 2 - 1 ? 'pilule/rond' : `${Math.round(rad)}px`;
      out.radii[key] = (out.radii[key] || 0) + 1;
      if (key === 'pilule/rond') out.pills++;
    }
    // icône sur pastille : boîte carrée ≤ 64 px, fond non transparent, qui ne porte qu'une icône
    if (bg !== 'rgba(0, 0, 0, 0)' && Math.abs(r.width - r.height) < 3 && r.width >= 20 && r.width <= 72 && !el.textContent.trim().match(/\w{2,}/)) {
      const icon = el.querySelector('i, svg, .ti, [class*="icon"]');
      if (icon && el.children.length <= 2) out.iconDiscs++;
    }
    const cls = typeof el.className === 'string' ? el.className : '';
    const fam = /(^|\s)ti(\s|-)/.test(cls) ? 'Tabler' : /dashicons/.test(cls) ? 'Dashicons' : /material-symbols/.test(cls) ? 'Material Symbols' : /fa-|fas |far /.test(cls) ? 'Font Awesome' : null;
    if (fam && (el.tagName === 'I' || el.tagName === 'SPAN')) out.iconFamilies[fam] = (out.iconFamilies[fam] || 0) + 1;
    if (el.tagName === 'svg' && r.width <= 32) out.iconFamilies['SVG en ligne'] = (out.iconFamilies['SVG en ligne'] || 0) + 1;
    if (cs.textTransform === 'uppercase' && parseFloat(cs.letterSpacing) > 0.3 && el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) out.uppercaseSpaced++;
    // carte de statistique : une carte qui porte un grand nombre et une pastille d'icône
    if (hasBox && r.width > 140 && r.width < 420 && r.height < 220) {
      const big = [...el.querySelectorAll('*')].some((c) => /^\s*[\d\s,.%€]+\s*$/.test(c.textContent) && c.textContent.trim() && parseFloat(getComputedStyle(c).fontSize) >= 20);
      const disc = el.querySelector('i, svg');
      if (big && disc) out.statCards++;
    }
  }
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    if (!n.textContent.trim() || !n.parentElement || !vis(n.parentElement)) continue;
    const cs = getComputedStyle(n.parentElement);
    const fs = Math.round(parseFloat(cs.fontSize));
    out.textNodes++;
    out.fontSizes[fs] = (out.fontSizes[fs] || 0) + 1;
    if (fs < 13) out.smallText++;
    const f = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim();
    out.families[f] = (out.families[f] || 0) + 1;
  }
  out.primary = primary;
  out.title = document.title;
  return out;
};

const mask = (list) => {
  let hits = 0;
  const re = list.map((s) => new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'));
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    let t = n.textContent;
    for (const r of re) t = t.replace(r, () => { hits++; return '█████'; });
    // noms d'équipes réelles (données FFF publiques) : jamais sur une capture (ADR 0004)
    const upper = (x) => { const l = x.match(/\p{L}/gu) || []; return l.length >= 2 && l.filter((c) => c === c.toUpperCase()).length / l.length > 0.6; };
    t = t.replace(/([^,:()]*?\S)\s+vs\s+([^,()]*[^,()\s])/g, (m, a, b) => (upper(a) || upper(b) ? (hits++, ' █████ vs █████') : m));
    if (t !== n.textContent) n.textContent = t;
  }
  for (const i of document.querySelectorAll('input, textarea')) {
    for (const r of re) if (r.test(i.value)) { i.value = '█████'; hits++; }
  }
  for (const img of document.querySelectorAll('img[alt]')) {
    for (const r of re) if (r.test(img.alt)) { img.style.filter = 'blur(12px)'; hits++; }
  }
  return hits;
};

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const report = {};
for (const { w, h } of WIDTHS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, locale: 'fr-FR', isMobile: w < 500, hasTouch: w < 500 });
  await ctx.addCookies([{ name: cookieName, value: cookieValue, domain: 'localhost', path: '/' }]);
  const page = await ctx.newPage();
  for (const s of sections) {
    const file = path.join(outDir, `${s}-${w}.png`);
    try {
      await page.goto(`http://localhost:8080/webiclub/?section=${s}`, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await page.waitForLoadState('networkidle', { timeout: 12000 }).catch(() => {});
      await page.addStyleTag({ content: '#wpadminbar{display:none!important} html{margin-top:0!important} body.admin-bar{margin-top:0!important}' }).catch(() => {});
      await page.waitForTimeout(1500);
      const hits = await page.evaluate(mask, masks);
      const pageH = await page.evaluate(() => document.documentElement.scrollHeight);
      const a = w === 1440 ? await page.evaluate(audit) : null;
      await page.evaluate(mask, masks);
      await page.screenshot({ path: file, fullPage: true, clip: { x: 0, y: 0, width: w, height: Math.min(pageH, MAX_H[w]) } });
      report[`${s}-${w}`] = { hits, pageH, audit: a };
      process.stdout.write(`${s}-${w} ok (masques ${hits})\n`);
    } catch (e) {
      report[`${s}-${w}`] = { error: String(e).slice(0, 200) };
      process.stdout.write(`${s}-${w} ERREUR ${String(e).slice(0, 120)}\n`);
    }
  }
  await ctx.close();
}
fs.writeFileSync(path.join(outDir, `audit-${themeId}.json`), JSON.stringify(report, null, 1));
await browser.close();
