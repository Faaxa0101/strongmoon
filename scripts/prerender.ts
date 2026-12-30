/**
 * FAAXA Prerender Script
 * Visits every route using headless Chrome and saves the rendered HTML
 * to dist/ so Apache serves static content to Googlebot.
 *
 * Usage: node scripts/prerender.mjs
 * Run after: npm run build
 */

import puppeteer from 'puppeteer';
import { writeFileSync, mkdirSync, existsSync, rmSync } from 'fs';
import { join } from 'path';
import http from 'http';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { states } from '../src/data/locations';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, '..', 'dist');
const PORT = 5555;
const BASE = `http://localhost:${PORT}`;

// Generate location routes: /locations, 50 state pages, 250 city pages
const locationRoutes: string[] = ['/locations'];
for (const state of states) {
  locationRoutes.push(`/locations/${state.slug}`);
  for (const city of state.cities) {
    locationRoutes.push(`/locations/${state.slug}/${city.slug}`);
  }
}

// All routes to prerender — core pages first, then location pages
const routes = [
  '/',
  '/growth-plans',
  '/plans',
  '/company',
  '/contact',
  '/pilot',
  '/NY-NJ-visibility',
  '/ai-visibility',
  '/pro-faaxa',
  '/services/local-seo',
  '/services/ai-search',
  '/services/paid-ads',
  '/services/web-design',
  '/services/reputation',
  '/services/lead-reactivation',
  '/services/lead-generation',
  '/industries/roofing',
  '/industries/hvac',
  '/industries/plumbing',
  '/industries/electrical',
  '/industries/landscaping',
  '/industries/remodeling',
  '/industries/flooring',
  '/industries/home-builders',
  '/industries/general-contractors',
  '/industries/windows-siding',
  '/blog',
  '/blog/google-business-profile-contractors',
  '/blog/ai-search-contractors-2026',
  '/blog/google-ads-home-services',
  '/blog/contractor-website-design-converts',
  '/blog/contractor-lead-generation-strategies',
  '/blog/hvac-marketing-complete-guide',
  '/blog/how-to-get-customers-roofing-business',
  '/blog/how-to-get-customers-flooring-tile-business',
  '/blog/how-to-get-customers-construction-business',
  '/blog/how-to-get-customers-plumbing-business',
  '/blog/how-to-get-customers-hvac-business',
  '/blog/how-to-get-customers-electrical-business',
  '/blog/how-to-get-customers-landscaping-business',
  '/blog/how-to-get-customers-remodeling-business',
  '/blog/how-to-get-customers-window-siding-business',
  '/blog/how-to-get-customers-general-contractor',
  '/blog/roofing-seo-guide-rank-google',
  '/blog/local-seo-contractors-complete-guide',
  '/blog/lead-reactivation-for-builders',
  '/blog/home-service-business-marketing-guide',
  ...locationRoutes,
];

function esc(str: string): string {
  return str.replace(/"/g, '&quot;');
}

function injectPageMeta(
  html: string,
  title: string,
  description: string,
  canonical: string,
  ogTitle: string,
  ogDescription: string,
  ogUrl: string,
): string {
  // Strip and reinject <title>
  html = html.replace(/<title>[^<]*<\/title>/gi, '');
  html = html.replace('</head>', `<title>${title}</title></head>`);

  // Strip and reinject <meta name="description">
  html = html.replace(/<meta\s+name="description"[^>]*>/gi, '');
  if (description) {
    html = html.replace('</head>', `<meta name="description" content="${esc(description)}"></head>`);
  }

  // Strip and reinject canonical
  html = html.replace(/<link\s+rel="canonical"[^>]*>/gi, '');
  if (canonical) {
    html = html.replace('</head>', `<link rel="canonical" href="${canonical}"></head>`);
  }

  // Strip ALL og:title / og:description / og:url — these accumulate from every
  // previously-rendered Helmet instance (homepage + current page) and cause
  // duplicate og clusters that confuse social scrapers and search engines.
  html = html.replace(/<meta\s+property="og:title"[^>]*>/gi, '');
  html = html.replace(/<meta\s+property="og:description"[^>]*>/gi, '');
  html = html.replace(/<meta\s+property="og:url"[^>]*>/gi, '');
  if (ogTitle) html = html.replace('</head>', `<meta property="og:title" content="${esc(ogTitle)}"></head>`);
  if (ogDescription) html = html.replace('</head>', `<meta property="og:description" content="${esc(ogDescription)}"></head>`);
  if (ogUrl) html = html.replace('</head>', `<meta property="og:url" content="${ogUrl}"></head>`);

  return html;
}

function saveHtml(
  route: string,
  html: string,
  title: string,
  description: string,
  canonical: string,
  ogTitle: string,
  ogDescription: string,
  ogUrl: string,
): void {
  const cleaned = injectPageMeta(html, title, description, canonical, ogTitle, ogDescription, ogUrl)
    .replace(/<script type="module" src="\/@vite\/client"><\/script>/g, '')
    .replace(/<script type="module" src="\/src\/main\.tsx"><\/script>/g, '')
    .replace(/http:\/\/localhost:\d+/g, 'https://faaxa.com');

  if (route === '/') {
    writeFileSync(join(DIST, 'index.html'), cleaned, 'utf8');
    return;
  }

  const dir = join(DIST, ...route.split('/').filter(Boolean));
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), cleaned, 'utf8');
}
async function run() {
  console.log('Starting Vite preview server...');

  // If a preview server is already listening we reuse it. Vite's programmatic
  // preview() stalls in some environments; the CLI equivalent does not, so the
  // server can be started separately and skipped here.
  const alreadyUp = await new Promise<boolean>((resolve) => {
    const req = http.get(`${BASE}/`, (res) => { res.resume(); resolve(true); });
    req.on('error', () => resolve(false));
    req.setTimeout(2000, () => { req.destroy(); resolve(false); });
  });

  // Only a server this script started is torn down at the end; a reused one
  // belongs to whoever started it.
  let startedServer: { httpServer?: { close: () => void } } | null = null;

  if (!alreadyUp) {
    const { preview } = await import('vite');
    startedServer = await preview({
      preview: { port: PORT, host: 'localhost' },
      root: join(__dirname, '..'),
    });
  } else {
    console.log('Reusing the preview server already running on port ' + PORT);
  }

  console.log(`Preview server running at ${BASE}`);

  // Delete previously-prerendered route files so Vite preview always falls
  // through to the base index.html (fresh SPA boot). Prevents stale Helmet
  // clusters from polluting the new prerender pass.
  for (const route of routes) {
    if (route === '/') continue;
    const routeDir = join(DIST, ...route.split('/').filter(Boolean));
    const routeFile = join(routeDir, 'index.html');
    if (existsSync(routeFile)) rmSync(routeFile);
  }
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  async function newPage() {
    const p = await browser.newPage();
    await p.setViewport({ width: 1280, height: 800 });
    p.on('console', () => {});
    p.on('pageerror', () => {});
    return p;
  }

  let page = await newPage();

  let passed = 0;
  let failed = 0;

  for (const route of routes) {
    // Attempt up to 2 tries; on failure reopen the page to clear detached frame state
    let attempts = 0;
    let success = false;
    while (attempts < 2 && !success) {
      attempts++;
      try {
        await page.goto(`${BASE}${route}`, {
          waitUntil: 'networkidle0',
          timeout: 20000,
        });

        await page.waitForFunction(
          () => document.querySelector('#root')?.children.length > 0,
          { timeout: 10000 },
        );

        // Extra wait for lazy-loaded components
        await new Promise(r => setTimeout(r, 300));

        // Extract all page-specific meta from the live DOM.
        // react-helmet-async emits meta in clusters: og:title → og:description → og:url.
        // We match the cluster whose og:url corresponds to this route — that cluster
        // is the authoritative one for this page; everything else is stale homepage state.
        const meta = await page.evaluate((route: string) => {
          const canonicalBase = 'https://faaxa.com';
          const expectedUrl = canonicalBase + (route === '/' ? '/' : route);
          const expectedNorm = expectedUrl.replace(/\/$/, '') || '/';

          const nodes = Array.from(document.head.children);
          let pendingOgTitle = '';
          let pendingOgDesc = '';
          let matchedOgTitle = '';
          let matchedOgDesc = '';
          let matchedOgUrl = '';
          let matchedCanonical = '';
          const pageTitle = document.title || '';

          for (const m of nodes) {
            const prop = m.getAttribute('property') ?? '';
            const rel = m.getAttribute('rel') ?? '';

            if (prop === 'og:title') {
              pendingOgTitle = m.getAttribute('content') ?? '';
            } else if (prop === 'og:description') {
              pendingOgDesc = m.getAttribute('content') ?? '';
            } else if (prop === 'og:url') {
              const url = m.getAttribute('content') ?? '';
              const urlNorm = url.replace(/\/$/, '') || '/';
              if (urlNorm === expectedNorm) {
                matchedOgTitle = pendingOgTitle;
                matchedOgDesc = pendingOgDesc;
                matchedOgUrl = url;
              }
            } else if (rel === 'canonical') {
              const href = m.getAttribute('href') ?? '';
              const hrefNorm = href.replace(/\/$/, '') || '/';
              if (hrefNorm === expectedNorm) {
                matchedCanonical = href;
              }
            }
          }

          // Fallbacks
          if (!matchedCanonical) matchedCanonical = canonicalBase + route;
          if (!matchedOgUrl) matchedOgUrl = canonicalBase + route;
          const title = matchedOgTitle || pageTitle;

          return {
            title,
            description: matchedOgDesc,
            canonical: matchedCanonical,
            ogTitle: matchedOgTitle,
            ogDescription: matchedOgDesc,
            ogUrl: matchedOgUrl,
          };
        }, route);

        const html = await page.content();
        saveHtml(
          route,
          html,
          meta.title,
          meta.description,
          meta.canonical,
          meta.ogTitle,
          meta.ogDescription,
          meta.ogUrl,
        );
        console.log(`  ✓ ${route}`);
        passed++;
        success = true;
      } catch (err: any) {
        if (attempts < 2) {
          // Reopen page to clear detached frame state before retry
          try { await page.close(); } catch {}
          page = await newPage();
        } else {
          console.error(`  ✗ ${route} — ${err.message}`);
          failed++;
        }
      }
    }
  }

  await browser.close();
  startedServer?.httpServer?.close();

  // Generate sitemap.xml from the successfully prerendered routes
  const today = new Date().toISOString().slice(0, 10);

  // Priority map — location pages get 0.7 (state) / 0.65 (city)
  function getPriority(route: string): string {
    if (route === '/') return '1.0';
    if (['/growth-plans', '/plans', '/contact'].includes(route)) return '0.9';
    if (route.startsWith('/services/')) return '0.85';
    if (route.startsWith('/industries/')) return '0.8';
    if (['/company', '/blog', '/locations'].includes(route)) return '0.8';
    if (route.startsWith('/blog/')) return '0.75';
    if (route.match(/^\/locations\/[^/]+$/)) return '0.7';
    if (route.match(/^\/locations\/[^/]+\/[^/]+$/)) return '0.65';
    return '0.6';
  }

  function getChangefreq(route: string): string {
    if (route === '/' || route === '/blog') return 'weekly';
    if (route.startsWith('/blog/')) return 'monthly';
    return 'monthly';
  }

  // Exclude location pages from the sitemap — they are noindex while we recover from the
  // scaled-content quality flag. Pages still prerender; sitemap just doesn't advertise them.
  // /pilot declares its own noindex, so it must not appear in the sitemap either.
  // /NY-NJ-visibility canonicalises to /ai-visibility, so listing it would advertise
  // a URL whose canonical points somewhere else.
  const NOINDEX_ROUTES = ['/pilot', '/NY-NJ-visibility'];
  const indexableRoutes = routes.filter(r => !r.startsWith('/locations') && !NOINDEX_ROUTES.includes(r));

  const sitemapUrls = indexableRoutes.map(route => {
    const loc = `https://faaxa.com${route === '/' ? '' : route}`;
    return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod><changefreq>${getChangefreq(route)}</changefreq><priority>${getPriority(route)}</priority></url>`;
  }).join('\n');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls}
</urlset>`;

  writeFileSync(join(DIST, 'sitemap.xml'), sitemap, 'utf8');
  console.log(`Sitemap written: ${indexableRoutes.length} URLs (${routes.length - indexableRoutes.length} location pages excluded — noindex)`);

  console.log(`\nPrerender complete: ${passed} succeeded, ${failed} failed`);
  process.exit(failed > 0 ? 1 : 0);
}

run().catch(err => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
