import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  loadPlaywright,
  resolveChromiumExecutable,
  startPreviewServer,
} from './helpers/playwright.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

const PROD_ORIGIN = 'https://metrys.com.br';

const PHASE_1_ROUTES = [
  '/',
  '/solucoes/crm-b2b',
  '/solucoes/agentes-ia-whatsapp-voz',
  '/solucoes/automacoes-integracoes-erp',
  '/solucoes/software-sob-medida',
];

const R1_ROUTES = [
  '/seguranca-lgpd',
  '/sobre',
  '/casos',
  '/privacidade',
  '/termos',
];

const BLOG_ARTICLE_ROUTES = [
  '/blog/software-sob-medida-vs-ferramentas-prateleira-sem-lock-in',
  '/blog/ia-corporativa-lgpd-zero-data-leak-implantacao-assistida',
  '/blog/agentes-ia-whatsapp-atendimento-corporativo-2-segundos',
  '/blog/pipeline-comercial-b2b-crm-follow-up-automatico',
  '/blog/integracao-whatsapp-crm-erp-automacao-processos',
  '/blog/resultados-ia-automacao-construcao-civil-saude-comercio',
  '/blog/agentes-ia-voz-whatsapp-atendimento-b2b',
  '/blog/anatel-stir-shaken-0303-nao-me-perturbe-agentes-voz-ia',
  '/blog/integracao-totvs-protheus-whatsapp-api-rest-pedidos-nfe',
  '/blog/emissao-automatica-nfe-nfse-whatsapp-crm-erp',
  '/blog/lgpd-art-5-ii-art-11-dados-sensiveis-saude-biometria-voz-ia',
  '/blog/crm-b2b-field-sales-vs-inside-sales-whatsapp-kanban',
  '/blog/omie-bling-conciliacao-bancaria-automatica-whatsapp-erp',
  '/blog/integracao-sap-rd-station-hubspot-atribuicao-receita',
  '/blog/orquestracao-n8n-make-webhooks-assinados-retry-dlq',
  '/blog/portais-b2b-sob-medida-react-node-postgresql-rbac-sem-lock-in',
  '/blog/arquitetura-rag-corporativa-multi-tenant-guardrails-zero-data-leak',
  '/blog/governanca-follow-up-b2b-whatsapp-oficial-sla-pipeline',
  '/blog/whatsapp-business-calling-api-webrtc-voz-ia-b2b',
];

const TOOL_ROUTES = [
  '/ferramentas/calculadora-roi-automacao',
  '/ferramentas/diagnostico-ia-empresa',
  '/ferramentas/simulador-agente-ia',
  '/ferramentas/fluxo-integracao-interativo',
];

const COMPARISON_ROUTES = [
  '/comparativos/metrys-crm-vs-hubspot-rd-pipedrive-kommo',
  '/comparativos/agentes-ia-whatsapp-vs-blip-zenvia-zaia',
  '/comparativos/software-sob-medida-vs-saas-prateleira',
];

const INTEGRATION_ROUTES = [
  '/integracoes/whatsapp-totvs-protheus',
  '/integracoes/whatsapp-omie-bling',
  '/integracoes/sap-hubspot-rd-station',
];

const CANONICAL_28_ROUTES = [
  ...PHASE_1_ROUTES,
  ...R1_ROUTES,
  '/blog',
  ...BLOG_ARTICLE_ROUTES,
  ...TOOL_ROUTES,
  ...COMPARISON_ROUTES,
  ...INTEGRATION_ROUTES,
];

const HYDRATION_ERROR_REGEX = /Hydration failed|did not match|There was an error while hydrating/i;

function parseCliArgs(argv) {
  const options = {
    smoke: false,
    baseUrl: '',
    requireProdEnv: false,
    checkDist: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--smoke') {
      options.smoke = true;
    } else if (arg === '--require-prod-env') {
      options.requireProdEnv = true;
    } else if (arg === '--check-dist') {
      options.checkDist = true;
    } else if (arg === '--base-url') {
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        throw new Error('Missing value for --base-url');
      }
      options.baseUrl = next.replace(/\/+$/, '');
      i += 1;
    } else if (arg.startsWith('--base-url=')) {
      options.baseUrl = arg.slice('--base-url='.length).replace(/\/+$/, '');
    } else {
      throw new Error(`Unknown CLI argument: ${arg}`);
    }
  }

  if (options.baseUrl) {
    const parsed = new URL(options.baseUrl);
    if (
      parsed.hostname === 'metrys.com.br' ||
      parsed.hostname === 'www.metrys.com.br'
    ) {
      options.requireProdEnv = true;
    }
  }
  if (process.env.VITE_GA_MEASUREMENT_ID === 'G-ZYH1VMYJKW') {
    options.requireProdEnv = true;
  }

  return options;
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function decodeHtmlEntities(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function normalizeText(text) {
  return decodeHtmlEntities(text)
    .normalize('NFKC')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripHtmlToVisibleText(html) {
  return normalizeText(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  );
}

function parseAttributes(tagContent) {
  const attrs = {};
  const attrRegex = /([a-zA-Z0-9_:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g;
  let match = attrRegex.exec(tagContent);
  while (match !== null) {
    const key = match[1].toLowerCase();
    const val = match[2] ?? match[3] ?? match[4] ?? '';
    attrs[key] = decodeHtmlEntities(val);
    match = attrRegex.exec(tagContent);
  }
  return attrs;
}

function extractTitle(html) {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match ? normalizeText(match[1]) : '';
}

function extractMetaTags(html) {
  const tags = [];
  const regex = /<meta\s+([^>]*?)\/?>/gi;
  let match = regex.exec(html);
  while (match !== null) {
    tags.push(parseAttributes(match[1]));
    match = regex.exec(html);
  }
  return tags;
}

function extractLinkTags(html) {
  const tags = [];
  const regex = /<link\s+([^>]*?)\/?>/gi;
  let match = regex.exec(html);
  while (match !== null) {
    tags.push(parseAttributes(match[1]));
    match = regex.exec(html);
  }
  return tags;
}

function extractAnchorHrefs(html) {
  const hrefs = [];
  const regex = /<a\s+([^>]*?)>/gi;
  let match = regex.exec(html);
  while (match !== null) {
    const attrs = parseAttributes(match[1]);
    if (attrs.href) {
      hrefs.push(attrs.href);
    }
    match = regex.exec(html);
  }
  return hrefs;
}

function findMetaContent(metaTags, attrName, attrValue) {
  const target = metaTags.find(
    (tag) => (tag[attrName] || '').toLowerCase() === attrValue.toLowerCase()
  );
  return target?.content ?? null;
}

function extractJsonLdNodes(html) {
  const nodes = [];
  const regex = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match = regex.exec(html);
  while (match !== null) {
    const raw = match[1].trim();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed['@graph'])) {
      nodes.push(...parsed['@graph']);
    } else if (Array.isArray(parsed)) {
      nodes.push(...parsed);
    } else {
      nodes.push(parsed);
    }
    match = regex.exec(html);
  }
  return nodes;
}

function hasType(node, expectedType) {
  const nodeType = node?.['@type'];
  if (Array.isArray(nodeType)) {
    return nodeType.includes(expectedType);
  }
  return nodeType === expectedType;
}

function parseSitemapEntries(xml) {
  const entries = [];
  const urlBlockRegex = /<url>([\s\S]*?)<\/url>/gi;
  let match = urlBlockRegex.exec(xml);
  while (match !== null) {
    const block = match[1];
    const locMatch = block.match(/<loc>\s*([^<\s]+)\s*<\/loc>/i);
    const lastmodMatch = block.match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/i);
    entries.push({
      loc: locMatch ? locMatch[1].trim() : '',
      lastmod: lastmodMatch ? lastmodMatch[1].trim() : '',
    });
    match = urlBlockRegex.exec(xml);
  }
  return entries;
}

function resolveDistHtmlPath(route) {
  if (route === '/') {
    return path.join(DIST_DIR, 'index.html');
  }
  if (route === '/404') {
    return path.join(DIST_DIR, '404.html');
  }
  const rel = route.replace(/^\/+/, '');
  const dirIndex = path.join(DIST_DIR, rel, 'index.html');
  const flatHtml = path.join(DIST_DIR, `${rel}.html`);
  return fs.existsSync(dirIndex) ? dirIndex : flatHtml;
}

function assertMatchesAllPatterns(text, patterns, contextLabel) {
  for (const { label, regex } of patterns) {
    assert(regex.test(text), `${contextLabel}: missing required marker (${label})`);
  }
}

function collectJsonLdReferences(value, out) {
  if (!value) return;
  if (typeof value === 'string') {
    out.push(value);
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      collectJsonLdReferences(item, out);
    }
    return;
  }
  if (typeof value === 'object') {
    for (const nested of Object.values(value)) {
      collectJsonLdReferences(nested, out);
    }
  }
}

function normalizeInternalPath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

async function fetchHttpText(url) {
  const response = await fetch(url, {
    redirect: 'follow',
    signal: AbortSignal.timeout(15000),
  });
  const text = await response.text();
  return { response, text };
}

async function scrollEntirePageAndSettle(page) {
  await page.evaluate(async () => {
    const step = Math.max(300, Math.floor(window.innerHeight * 0.75));
    const maxY = document.documentElement.scrollHeight;
    for (let y = 0; y <= maxY; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
    window.scrollTo(0, 0);
  });

  await page.evaluate(async () => {
    const images = Array.from(document.querySelectorAll('img'));
    for (const img of images) {
      if (!img.complete) {
        await new Promise((resolve) => {
          const timer = setTimeout(resolve, 4000);
          img.addEventListener(
            'load',
            () => {
              clearTimeout(timer);
              resolve();
            },
            { once: true }
          );
          img.addEventListener(
            'error',
            () => {
              clearTimeout(timer);
              resolve();
            },
            { once: true }
          );
        });
      }
    }
  });
}

async function run() {
  const options = parseCliArgs(process.argv.slice(2));
  const isRemoteHttps = options.baseUrl.startsWith('https://');
  const shouldCheckDist = !isRemoteHttps || options.checkDist;
  const activeCanonicalRoutes = options.smoke ? PHASE_1_ROUTES : CANONICAL_28_ROUTES;

  let previewServer = null;
  let browser = null;
  const results = [];

  async function runCheck(tier, name, fn) {
    const start = Date.now();
    try {
      const detail = await fn();
      const durationMs = Date.now() - start;
      results.push({ tier, name, status: 'PASS', durationMs, detail: detail || '' });
      console.log(`[PASS] [${tier}] ${name} (${durationMs}ms)${detail ? ` — ${detail}` : ''}`);
    } catch (err) {
      const durationMs = Date.now() - start;
      const message = err instanceof Error ? err.message : String(err);
      results.push({ tier, name, status: 'FAIL', durationMs, detail: message });
      console.error(`[FAIL] [${tier}] ${name} (${durationMs}ms) — ${message}`);
    }
  }

  try {
    let baseUrl = options.baseUrl;
    if (!baseUrl) {
      previewServer = await startPreviewServer({ rootDir: ROOT_DIR });
      baseUrl = previewServer.baseUrl;
    }

    console.log(
      `[e2e-phase2] Target=${baseUrl} | mode=${options.smoke ? 'smoke' : 'full'} | checkDist=${shouldCheckDist} | requireProdEnv=${options.requireProdEnv}`
    );

    const baseOrigin = new URL(baseUrl).origin;

    // =========================================================================
    // TIER 1: Artifacts, HTTP 200/404, SEO/JSON-LD, R1/R2/R3 Content
    // =========================================================================

    if (shouldCheckDist) {
      await runCheck('Tier 1', 'dist & public artifact integrity', async () => {
        for (const route of activeCanonicalRoutes) {
          const htmlPath = resolveDistHtmlPath(route);
          assert(fs.existsSync(htmlPath), `Missing pre-rendered HTML for ${route}: ${htmlPath}`);
        }

        const notFoundPath = resolveDistHtmlPath('/404');
        assert(fs.existsSync(notFoundPath), `Missing pre-rendered 404 HTML: ${notFoundPath}`);
        const notFoundHtml = fs.readFileSync(notFoundPath, 'utf8');
        const notFoundMeta = extractMetaTags(notFoundHtml);
        const notFoundLinks = extractLinkTags(notFoundHtml);
        const robots = findMetaContent(notFoundMeta, 'name', 'robots') || '';
        assert(/noindex/i.test(robots) && /follow/i.test(robots), `dist/404.html robots must be noindex, follow (got "${robots}")`);
        assert(
          !notFoundLinks.some((link) => (link.rel || '').toLowerCase() === 'canonical'),
          'dist/404.html must NOT contain <link rel="canonical">'
        );

        const distSitemapPath = path.join(DIST_DIR, 'sitemap.xml');
        const publicSitemapPath = path.join(PUBLIC_DIR, 'sitemap.xml');
        assert(fs.existsSync(distSitemapPath), 'Missing dist/sitemap.xml');
        assert(fs.existsSync(publicSitemapPath), 'Missing public/sitemap.xml');

        const distSitemap = fs.readFileSync(distSitemapPath, 'utf8');
        const publicSitemap = fs.readFileSync(publicSitemapPath, 'utf8');
        if (!options.smoke) {
          assert(
            normalizeText(distSitemap) === normalizeText(publicSitemap),
            'dist/sitemap.xml and public/sitemap.xml are out of sync'
          );
          const entries = parseSitemapEntries(distSitemap);
          assert(
            entries.length === CANONICAL_28_ROUTES.length,
            `Expected ${CANONICAL_28_ROUTES.length} URLs in sitemap.xml, found ${entries.length}`
          );
          const expectedLocs = new Set(CANONICAL_28_ROUTES.map((r) => `${PROD_ORIGIN}${r}`));
          const actualLocs = new Set(entries.map((e) => e.loc));
          for (const expectedLoc of expectedLocs) {
            assert(actualLocs.has(expectedLoc), `sitemap.xml missing canonical URL ${expectedLoc}`);
          }
          for (const entry of entries) {
            assert(
              /^\d{4}-\d{2}-\d{2}$/.test(entry.lastmod),
              `sitemap.xml <lastmod> must be YYYY-MM-DD for ${entry.loc}, got "${entry.lastmod}"`
            );
          }
        }

        const manifestPath = path.join(DIST_DIR, 'site.webmanifest');
        assert(fs.existsSync(manifestPath), 'Missing dist/site.webmanifest');
        const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
        assert(Array.isArray(manifest.icons) && manifest.icons.length > 0, 'site.webmanifest missing icons array');

        const llmsPath = path.join(DIST_DIR, 'llms.txt');
        const llmsFullPath = path.join(DIST_DIR, 'llms-full.txt');
        assert(fs.existsSync(llmsPath), 'Missing dist/llms.txt');
        assert(fs.existsSync(llmsFullPath), 'Missing dist/llms-full.txt');

        if (!options.smoke) {
          const llmsText = fs.readFileSync(llmsPath, 'utf8');
          const llmsFullText = fs.readFileSync(llmsFullPath, 'utf8');
          for (const route of CANONICAL_28_ROUTES) {
            const fullUrl = `${PROD_ORIGIN}${route}`;
            assert(llmsText.includes(fullUrl), `dist/llms.txt missing canonical URL ${fullUrl}`);
            assert(llmsFullText.includes(fullUrl), `dist/llms-full.txt missing canonical URL ${fullUrl}`);
          }
          for (const articleRoute of BLOG_ARTICLE_ROUTES) {
            const slug = articleRoute.replace('/blog/', '');
            assert(llmsText.includes(slug), `dist/llms.txt missing article summary/reference for ${slug}`);
            assert(llmsFullText.includes(slug), `dist/llms-full.txt missing article summary/reference for ${slug}`);
          }
          for (const label of ['ANATEL', 'LGPD', 'STIR/SHAKEN', 'SIP']) {
            assert(
              new RegExp(label, 'i').test(llmsFullText),
              `dist/llms-full.txt missing Voice/ANATEL/LGPD marker: ${label}`
            );
          }
        }

        return `${activeCanonicalRoutes.length} HTML routes + manifest + sitemap + llms verified on disk`;
      });
    }

    await runCheck('Tier 1', 'HTTP manifest, sitemap & GEO docs', async () => {
      const { response: manifestRes, text: manifestText } = await fetchHttpText(`${baseUrl}/site.webmanifest`);
      assert(manifestRes.status === 200, `/site.webmanifest returned HTTP ${manifestRes.status}`);
      const manifest = JSON.parse(manifestText);
      assert(typeof manifest.name === 'string' && manifest.name.length > 0, 'site.webmanifest missing name');
      assert(Array.isArray(manifest.icons) && manifest.icons.length > 0, 'site.webmanifest has empty icons');

      for (const icon of manifest.icons) {
        assert(typeof icon.src === 'string' && icon.src.startsWith('/'), `Invalid icon.src: ${icon.src}`);
        const iconRes = await fetch(`${baseUrl}${icon.src}`, { signal: AbortSignal.timeout(10000) });
        assert(iconRes.status === 200, `Manifest icon ${icon.src} returned HTTP ${iconRes.status}`);
      }

      const { response: sitemapRes, text: sitemapText } = await fetchHttpText(`${baseUrl}/sitemap.xml`);
      assert(sitemapRes.status === 200, `/sitemap.xml returned HTTP ${sitemapRes.status}`);
      const sitemapEntries = parseSitemapEntries(sitemapText);
      if (!options.smoke) {
        assert(
          sitemapEntries.length === CANONICAL_28_ROUTES.length,
          `HTTP /sitemap.xml expected ${CANONICAL_28_ROUTES.length} entries, got ${sitemapEntries.length}`
        );
        for (const route of CANONICAL_28_ROUTES) {
          const expected = `${PROD_ORIGIN}${route}`;
          assert(
            sitemapEntries.some((entry) => entry.loc === expected),
            `HTTP /sitemap.xml missing ${expected}`
          );
        }
      } else {
        assert(sitemapEntries.length >= 5, `HTTP /sitemap.xml expected >=5 entries, got ${sitemapEntries.length}`);
      }

      const { response: llmsRes, text: llmsText } = await fetchHttpText(`${baseUrl}/llms.txt`);
      assert(llmsRes.status === 200, `/llms.txt returned HTTP ${llmsRes.status}`);
      assert(llmsText.includes('METRYS'), '/llms.txt missing METRYS');

      const { response: llmsFullRes, text: llmsFullText } = await fetchHttpText(`${baseUrl}/llms-full.txt`);
      assert(llmsFullRes.status === 200, `/llms-full.txt returned HTTP ${llmsFullRes.status}`);
      assert(llmsFullText.includes('METRYS'), '/llms-full.txt missing METRYS');

      if (!options.smoke) {
        for (const route of CANONICAL_28_ROUTES) {
          assert(llmsText.includes(`${PROD_ORIGIN}${route}`), `HTTP /llms.txt missing ${PROD_ORIGIN}${route}`);
          assert(llmsFullText.includes(`${PROD_ORIGIN}${route}`), `HTTP /llms-full.txt missing ${PROD_ORIGIN}${route}`);
        }
      }

      return `${manifest.icons.length} manifest icons HTTP 200, ${sitemapEntries.length} sitemap URLs`;
    });

    await runCheck('Tier 1', `HTTP 200 & SEO/JSON-LD across ${activeCanonicalRoutes.length} canonical URLs`, async () => {
      for (const route of activeCanonicalRoutes) {
        const { response, text: html } = await fetchHttpText(`${baseUrl}${route}`);
        assert(response.status === 200, `Route ${route} returned HTTP ${response.status}`);

        const title = extractTitle(html);
        assert(title.length > 0, `${route}: empty <title>`);

        const metaTags = extractMetaTags(html);
        const linkTags = extractLinkTags(html);

        const description = findMetaContent(metaTags, 'name', 'description') || '';
        assert(description.trim().length > 0, `${route}: empty <meta name="description">`);

        const canonicalLink = linkTags.find((tag) => (tag.rel || '').toLowerCase() === 'canonical');
        assert(
          canonicalLink?.href === `${PROD_ORIGIN}${route}`,
          `${route}: expected canonical ${PROD_ORIGIN}${route}, got "${canonicalLink?.href || 'none'}"`
        );

        const manifestLink = linkTags.find((tag) => (tag.rel || '').toLowerCase() === 'manifest');
        assert(
          manifestLink?.href === '/site.webmanifest',
          `${route}: missing <link rel="manifest" href="/site.webmanifest">`
        );

        const ogType = findMetaContent(metaTags, 'property', 'og:type');
        const expectedOgType =
          route.startsWith('/blog/') || route.startsWith('/comparativos/') ? 'article' : 'website';
        assert(ogType === expectedOgType, `${route}: expected og:type="${expectedOgType}", got "${ogType}"`);

        const ogImage = findMetaContent(metaTags, 'property', 'og:image') || '';
        const ogWidth = findMetaContent(metaTags, 'property', 'og:image:width');
        const ogHeight = findMetaContent(metaTags, 'property', 'og:image:height');
        assert(
          ogImage.includes('/images/og-metrys-1200x630.jpg') && ogWidth === '1200' && ogHeight === '630',
          `${route}: invalid og:image metadata (${ogImage}, ${ogWidth}x${ogHeight})`
        );

        assert(!/"price"\s*:\s*"0"/.test(html), `${route}: forbidden "price": "0" detected`);

        const graphNodes = extractJsonLdNodes(html);
        assert(graphNodes.length > 0, `${route}: missing JSON-LD @graph`);

        const org = graphNodes.find((node) => hasType(node, 'Organization'));
        assert(org, `${route}: JSON-LD missing Organization`);
        if (!options.smoke) {
          assert(
            org.publishingPrinciples === 'https://metrys.com.br/seguranca-lgpd',
            `${route}: Organization.publishingPrinciples mismatch: "${org.publishingPrinciples}"`
          );
        }
        assert(org.telephone === '+55-71-99170-2563', `${route}: Organization.telephone mismatch: "${org.telephone}"`);
        assert(org.email === 'eric.barbosa@metrys.com.br', `${route}: Organization.email mismatch: "${org.email}"`);
        assert(
          Array.isArray(org.sameAs) &&
            org.sameAs.includes('https://share.google/8FYoChkl3Slb0Iyyy') &&
            org.sameAs.every((u) => typeof u === 'string' && /^https:\/\//.test(u)),
          `${route}: Organization.sameAs must contain verified HTTPS profile URLs including GBP`
        );

        if (!options.smoke && route === '/blog') {
          const collectionPage = graphNodes.find((node) => hasType(node, 'CollectionPage'));
          assert(collectionPage, '/blog: JSON-LD missing CollectionPage');
          const refs = [];
          collectJsonLdReferences(collectionPage, refs);
          for (const articleRoute of BLOG_ARTICLE_ROUTES) {
            const fullUrl = `${PROD_ORIGIN}${articleRoute}`;
            assert(
              refs.some((ref) => ref.includes(fullUrl) || ref.includes(articleRoute)),
              `/blog CollectionPage missing reference to ${fullUrl}`
            );
          }
        }

        if (!options.smoke && route.startsWith('/blog/')) {
          const blogPosting = graphNodes.find((node) => hasType(node, 'BlogPosting'));
          assert(blogPosting, `${route}: JSON-LD missing BlogPosting`);
          assert(Boolean(blogPosting.headline), `${route}: BlogPosting missing headline`);
          assert(Boolean(blogPosting.datePublished), `${route}: BlogPosting missing datePublished`);
        }
      }
      return `${activeCanonicalRoutes.length} routes verified`;
    });

    await runCheck('Tier 1', 'HTTP 404 & noindex/no-canonical contract', async () => {
      const { response: unknownRes, text: unknownHtml } = await fetchHttpText(`${baseUrl}/rota-inexistente-teste`);
      assert(unknownRes.status === 404, `/rota-inexistente-teste expected HTTP 404, got ${unknownRes.status}`);
      const unknownMeta = extractMetaTags(unknownHtml);
      const unknownLinks = extractLinkTags(unknownHtml);
      const unknownRobots = findMetaContent(unknownMeta, 'name', 'robots') || '';
      assert(
        /noindex/i.test(unknownRobots) && /follow/i.test(unknownRobots),
        `/rota-inexistente-teste expected robots noindex, follow, got "${unknownRobots}"`
      );
      assert(
        !unknownLinks.some((link) => (link.rel || '').toLowerCase() === 'canonical'),
        '/rota-inexistente-teste must NOT have <link rel="canonical">'
      );

      const { response: explicit404Res, text: explicit404Html } = await fetchHttpText(`${baseUrl}/404`);
      assert(
        explicit404Res.status === 200 || explicit404Res.status === 404,
        `/404 expected HTTP 200 or 404, got ${explicit404Res.status}`
      );
      const meta404 = extractMetaTags(explicit404Html);
      const links404 = extractLinkTags(explicit404Html);
      const robots404 = findMetaContent(meta404, 'name', 'robots') || '';
      assert(/noindex/i.test(robots404) && /follow/i.test(robots404), `/404 robots mismatch: "${robots404}"`);
      assert(
        !links404.some((link) => (link.rel || '').toLowerCase() === 'canonical'),
        '/404 must NOT have <link rel="canonical">'
      );

      return `/rota-inexistente-teste=404, /404=${explicit404Res.status}`;
    });

    if (!options.smoke) {
      await runCheck('Tier 1', 'R1 institutional, security & legal pages content', async () => {
        const { text: secHtml } = await fetchHttpText(`${baseUrl}/seguranca-lgpd`);
        const secText = stripHtmlToVisibleText(secHtml);
        assertMatchesAllPatterns(
          secText,
          [
            { label: 'Zero-Data-Leak', regex: /Zero-Data-Leak/i },
            { label: 'AES-256', regex: /AES-256/i },
            { label: 'TLS 1.3', regex: /TLS\s*1\.3/i },
            { label: 'LGPD 13.709/2018', regex: /13\.709\/2018/ },
            { label: 'Art. 5º II', regex: /Art\.\s*5[ºo]?,?\s*(inciso\s*)?II/i },
            { label: 'Art. 11', regex: /Art\.\s*11/i },
            { label: 'DPA', regex: /\bDPA\b/i },
            { label: 'NDA', regex: /\bNDA\b/i },
          ],
          '/seguranca-lgpd'
        );

        const { text: sobreHtml } = await fetchHttpText(`${baseUrl}/sobre`);
        const sobreText = stripHtmlToVisibleText(sobreHtml);
        assertMatchesAllPatterns(
          sobreText,
          [
            { label: 'METRYS Tecnologia', regex: /METRYS Tecnologia/i },
            { label: 'metry.cc', regex: /metry\.cc/i },
            { label: 'metries.com.br', regex: /metries\.com\.br/i },
            { label: 'metry.com.br', regex: /metry\.com\.br/i },
            { label: 'metry.io', regex: /metry\.io/i },
            { label: 'Brasil', regex: /\bBrasil\b/i },
            { label: 'eric.barbosa@metrys.com.br', regex: /eric\.barbosa@metrys\.com\.br/i },
            { label: '99170-2563', regex: /99170-2563/ },
          ],
          '/sobre'
        );

        const { text: casosHtml } = await fetchHttpText(`${baseUrl}/casos`);
        const casosText = stripHtmlToVisibleText(casosHtml);
        assertMatchesAllPatterns(
          casosText,
          [
            { label: 'Construção Civil', regex: /Construção Civil/i },
            { label: 'Saúde', regex: /Saúde/i },
            { label: 'Logística', regex: /Logística/i },
            { label: 'Comércio', regex: /Comércio/i },
          ],
          '/casos'
        );
        for (const anchorId of ['construcao-civil', 'saude', 'logistica', 'comercio']) {
          assert(
            new RegExp(`id=["']${anchorId}["']`).test(casosHtml),
            `/casos missing section anchor id="${anchorId}"`
          );
        }

        const { text: privHtml } = await fetchHttpText(`${baseUrl}/privacidade`);
        const privText = stripHtmlToVisibleText(privHtml);
        assertMatchesAllPatterns(
          privText,
          [
            { label: 'LGPD rights', regex: /LGPD/i },
            { label: 'direitos do titular / Art. 18', regex: /direitos|Art\.\s*18/i },
            { label: 'eric.barbosa@metrys.com.br', regex: /eric\.barbosa@metrys\.com\.br/i },
            { label: 'cookies / GA4', regex: /cookies|GA4|Google Analytics/i },
            { label: 'retention & security', regex: /retenção/i },
            { label: 'security', regex: /segurança/i },
          ],
          '/privacidade'
        );

        const { text: termosHtml } = await fetchHttpText(`${baseUrl}/termos`);
        const termosText = stripHtmlToVisibleText(termosHtml);
        assertMatchesAllPatterns(
          termosText,
          [
            { label: 'Termos de Uso', regex: /Termos de Uso/i },
            { label: 'METRYS', regex: /METRYS/i },
            { label: 'Corporate terms substance', regex: /propriedade|licença|responsabilidade|foro/i },
          ],
          '/termos'
        );

        return 'All 5 R1 pages verified';
      });

      await runCheck('Tier 1', 'R2 /blog SSR links & technical article markers', async () => {
        const { text: blogIndexHtml } = await fetchHttpText(`${baseUrl}/blog`);
        const hrefs = extractAnchorHrefs(blogIndexHtml);
        for (const articleRoute of BLOG_ARTICLE_ROUTES) {
          assert(
            hrefs.includes(articleRoute),
            `/blog SSR HTML missing real <a href="${articleRoute}">`
          );
        }

        const { text: art2Html } = await fetchHttpText(`${baseUrl}${BLOG_ARTICLE_ROUTES[1]}`);
        const art2Text = stripHtmlToVisibleText(art2Html);
        assertMatchesAllPatterns(
          art2Text,
          [
            { label: 'Zero-Data-Leak', regex: /Zero-Data-Leak/i },
            { label: 'Voz/telefonia', regex: /voz|telefonia/i },
            { label: 'LGPD', regex: /LGPD/i },
            { label: 'Art. 5º II', regex: /Art\.\s*5[ºo]?,?\s*(inciso\s*)?II/i },
            { label: 'Art. 11', regex: /Art\.\s*11/i },
          ],
          BLOG_ARTICLE_ROUTES[1]
        );

        const { text: art3Html } = await fetchHttpText(`${baseUrl}${BLOG_ARTICLE_ROUTES[2]}`);
        const art3Text = stripHtmlToVisibleText(art3Html);
        assertMatchesAllPatterns(
          art3Text,
          [
            { label: '< 2s / 2 segundos', regex: /<\s*2\s*s|2\s*segundos/i },
            { label: 'WhatsApp PTT/audio', regex: /WhatsApp/i },
            { label: 'PTT/áudio', regex: /PTT|áudio/i },
            { label: 'Voz/SIP', regex: /Voz|SIP/i },
            { label: 'parceiros homologados', regex: /homologad/i },
          ],
          BLOG_ARTICLE_ROUTES[2]
        );

        const { text: art5Html } = await fetchHttpText(`${baseUrl}${BLOG_ARTICLE_ROUTES[4]}`);
        const art5Text = stripHtmlToVisibleText(art5Html);
        assertMatchesAllPatterns(
          art5Text,
          [
            { label: 'TOTVS', regex: /TOTVS/i },
            { label: 'SAP', regex: /SAP/i },
            { label: 'Omie', regex: /Omie/i },
            { label: 'Bling', regex: /Bling/i },
            { label: 'webhook', regex: /webhook/i },
            { label: 'retry/reenvio', regex: /retry|retentativa|reenvio/i },
          ],
          BLOG_ARTICLE_ROUTES[4]
        );

        const { text: art6Html } = await fetchHttpText(`${baseUrl}${BLOG_ARTICLE_ROUTES[5]}`);
        const art6Text = stripHtmlToVisibleText(art6Html);
        assertMatchesAllPatterns(
          art6Text,
          [
            { label: 'Construção Civil', regex: /Construção Civil/i },
            { label: 'Saúde', regex: /Saúde/i },
            { label: 'Comércio', regex: /Comércio/i },
          ],
          BLOG_ARTICLE_ROUTES[5]
        );
        const forbiddenArt6Percentages = art6Text.match(/\b(?!100%)[+-]?\d+(?:[.,]\d+)?%/g) || [];
        assert(
          forbiddenArt6Percentages.length === 0,
          `${BLOG_ARTICLE_ROUTES[5]} contains non-Tier-B percentage(s): ${forbiddenArt6Percentages.join(', ')}`
        );

        const { text: art7Html } = await fetchHttpText(`${baseUrl}${BLOG_ARTICLE_ROUTES[6]}`);
        const art7Text = stripHtmlToVisibleText(art7Html);
        assertMatchesAllPatterns(
          art7Text,
          [
            { label: 'PTT', regex: /\bPTT\b/i },
            { label: 'OGG/Opus', regex: /OGG|Opus/i },
            { label: 'WebRTC/Calling API', regex: /WebRTC|Calling API/i },
            { label: 'ANATEL', regex: /ANATEL/i },
            { label: 'STIR/SHAKEN', regex: /STIR\/SHAKEN/i },
            { label: 'Não Me Perturbe', regex: /Não Me Perturbe/i },
            { label: 'LGPD', regex: /\bLGPD\b/i },
          ],
          BLOG_ARTICLE_ROUTES[6]
        );

        return 'Hub /blog SSR links + articles 2, 3, 5, 6, 7 verified';
      });
    }

    // =========================================================================
    // Launch Playwright Chromium (Headless)
    // =========================================================================
    const playwrightModule = await loadPlaywright({ rootDir: ROOT_DIR });
    const executablePath = resolveChromiumExecutable(playwrightModule);
    console.log(`[e2e-phase2] Launching Chromium: ${executablePath}`);
    browser = await playwrightModule.chromium.launch({
      headless: true,
      executablePath,
      args: ['--no-sandbox', '--disable-dev-shm-usage'],
    });

    if (!options.smoke) {
      await runCheck('Tier 1', 'R3 UI features on Home (table, /casos links, marquee aria-hidden, Navbar/Footer)', async () => {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        try {
          await page.goto(`${baseUrl}/`, { waitUntil: 'load' });
          await scrollEntirePageAndSettle(page);

          const r3Audit = await page.evaluate(() => {
            const tables = Array.from(document.querySelectorAll('table'));
            const hasSemanticComparisonTable = tables.some(
              (table) =>
                Boolean(table.querySelector('thead')) &&
                Boolean(table.querySelector('tbody')) &&
                table.querySelectorAll('th').length >= 2 &&
                table.querySelectorAll('td').length >= 4
            );

            const allAnchors = Array.from(document.querySelectorAll('a[href]')).map(
              (a) => a.getAttribute('href') || ''
            );

            const headerAnchors = Array.from(document.querySelectorAll('header a[href]')).map(
              (a) => a.getAttribute('href') || ''
            );
            const footerAnchors = Array.from(document.querySelectorAll('footer a[href]')).map(
              (a) => a.getAttribute('href') || ''
            );

            const hiddenMarqueeNodes = Array.from(
              document.querySelectorAll('[aria-hidden="true"]')
            ).filter((el) => {
              const txt = el.textContent || '';
              return txt.includes('TOTVS') || txt.includes('SAP') || txt.includes('Omie');
            });

            return {
              hasSemanticComparisonTable,
              allAnchors,
              headerAnchors,
              footerAnchors,
              hiddenMarqueeCount: hiddenMarqueeNodes.length,
            };
          });

          assert(
            r3Audit.hasSemanticComparisonTable,
            'Home missing semantic <table> (thead, tbody, th, td) in BeforeAfterComparison'
          );

          for (const requiredCaseHref of [
            '/casos#construcao-civil',
            '/casos#saude',
            '/casos#comercio',
            '/casos',
          ]) {
            assert(
              r3Audit.allAnchors.includes(requiredCaseHref),
              `Home SegmentCasesSection missing <a href="${requiredCaseHref}">`
            );
          }

          assert(
            r3Audit.hiddenMarqueeCount > 0,
            'PartnerLogos duplicate marquee list missing aria-hidden="true"'
          );

          const combinedNavFooter = new Set([...r3Audit.headerAnchors, ...r3Audit.footerAnchors]);
          for (const requiredRoute of [
            '/blog',
            '/casos',
            '/seguranca-lgpd',
            '/sobre',
            '/privacidade',
            '/termos',
          ]) {
            assert(
              combinedNavFooter.has(requiredRoute),
              `Navbar/Footer missing <a href="${requiredRoute}">`
            );
          }
          assert(
            combinedNavFooter.has('#solucoes') || combinedNavFooter.has('/#solucoes'),
            'Navbar/Footer missing #solucoes or /#solucoes link'
          );
          assert(
            combinedNavFooter.has('#formulario') || combinedNavFooter.has('/#formulario'),
            'Navbar/Footer missing #formulario or /#formulario link'
          );

          return 'Semantic table, /casos#* links, marquee aria-hidden, Navbar/Footer verified';
        } finally {
          await context.close();
        }
      });
    }

    // =========================================================================
    // TIER 2: Boundary & Corner Cases
    // =========================================================================

    await runCheck('Tier 2', 'Trailing slash normalization & client canonical', async () => {
      const slashPaths = options.smoke ? ['/solucoes/crm-b2b/'] : ['/sobre/', '/blog/'];
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      try {
        for (const slashPath of slashPaths) {
          const { response } = await fetchHttpText(`${baseUrl}${slashPath}`);
          assert(response.status === 200, `${slashPath} expected HTTP 200 (after redirect), got ${response.status}`);

          await page.goto(`${baseUrl}${slashPath}`, { waitUntil: 'load' });
          const expectedNormalized = slashPath.replace(/\/+$/, '');
          const canonicalHref = await page.evaluate(() => {
            const link = document.querySelector('link[rel="canonical"]');
            return link ? link.getAttribute('href') : null;
          });
          assert(Boolean(canonicalHref), `${slashPath}: missing client <link rel="canonical">`);
          const canonicalPathname = new URL(canonicalHref).pathname;
          assert(
            canonicalPathname === expectedNormalized,
            `${slashPath}: client canonical pathname expected "${expectedNormalized}", got "${canonicalPathname}"`
          );
        }
        return `Verified ${slashPaths.join(', ')}`;
      } finally {
        await context.close();
      }
    });

    await runCheck('Tier 2', 'Unknown route /rota-inexistente-teste in browser', async () => {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      try {
        const res = await page.goto(`${baseUrl}/rota-inexistente-teste`, { waitUntil: 'load' });
        assert(res && res.status() === 404, `Expected browser status 404, got ${res?.status()}`);

        const state = await page.evaluate(() => {
          const robots = document.querySelector('meta[name="robots"]')?.getAttribute('content') || '';
          const canonical = document.querySelector('link[rel="canonical"]');
          const h1 = document.querySelector('h1')?.textContent?.trim() || '';
          return { robots, hasCanonical: Boolean(canonical), h1 };
        });

        assert(/noindex/i.test(state.robots), `404 page missing noindex meta, got "${state.robots}"`);
        assert(!state.hasCanonical, '404 page must NOT have <link rel="canonical"> in DOM');
        assert(state.h1.length > 0, '404 page missing <h1>');

        return `status=404, h1="${state.h1}"`;
      } finally {
        await context.close();
      }
    });

    await runCheck('Tier 2', 'Mobile menu toggle & navigation (390x844)', async () => {
      const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
      const page = await context.newPage();
      try {
        await page.goto(`${baseUrl}/`, { waitUntil: 'load' });
        const menuBtn = page.locator('button[aria-label="Menu"]');
        await menuBtn.waitFor({ state: 'visible', timeout: 5000 });
        await menuBtn.click();

        const expanded = await menuBtn.getAttribute('aria-expanded');
        assert(expanded === 'true', `Expected mobile menu aria-expanded="true", got "${expanded}"`);

        const targetHref = options.smoke ? '/solucoes/crm-b2b' : '/blog';
        const mobileLink = page.locator(`header a[href="${targetHref}"]`).last();
        await mobileLink.waitFor({ state: 'visible', timeout: 5000 });
        await Promise.all([
          page.waitForURL((url) => normalizeInternalPath(url.pathname) === targetHref, {
            timeout: 10000,
          }),
          mobileLink.click(),
        ]);

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth + 1
        );
        assert(!overflow, `Horizontal overflow detected on mobile after navigating to ${targetHref}`);

        return `Opened mobile menu and navigated to ${targetHref}`;
      } finally {
        await context.close();
      }
    });

    // =========================================================================
    // TIER 3: Cross-Feature & Phase 1 Preservation
    // =========================================================================

    await runCheck('Tier 3', 'Phase 1 assets, GA4 dataLayer/gtag & prod env markers', async () => {
      const ogRes = await fetch(`${baseUrl}/images/og-metrys-1200x630.jpg`, {
        signal: AbortSignal.timeout(10000),
      });
      assert(ogRes.status === 200, `/images/og-metrys-1200x630.jpg returned HTTP ${ogRes.status}`);

      const heroRes = await fetch(`${baseUrl}/images/hero-systems-integrated.webp`, {
        signal: AbortSignal.timeout(10000),
      });
      assert(heroRes.status === 200, `/images/hero-systems-integrated.webp returned HTTP ${heroRes.status}`);

      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      try {
        await page.goto(`${baseUrl}/`, { waitUntil: 'load' });
        await page.waitForTimeout(400);

        const runtimeCheck = await page.evaluate(() => {
          const heroImg = document.querySelector('img[src="/images/hero-systems-integrated.webp"]');
          const heroLoaded = Boolean(
            heroImg &&
              heroImg instanceof HTMLImageElement &&
              heroImg.complete &&
              heroImg.naturalWidth > 0
          );
          const hasDataLayer = Array.isArray(window.dataLayer);
          const hasGtag = typeof window.gtag === 'function';
          const gaScripts = Array.from(
            document.querySelectorAll('script[data-ga4-id], script[src*="googletagmanager.com/gtag/js"]')
          ).map((el) => `${el.getAttribute('data-ga4-id') || ''} ${el.getAttribute('src') || ''}`);
          const waLinks = Array.from(document.querySelectorAll('a[href*="wa.me/"]')).map(
            (a) => a.getAttribute('href') || ''
          );

          return {
            heroLoaded,
            heroNaturalWidth: heroImg instanceof HTMLImageElement ? heroImg.naturalWidth : 0,
            hasDataLayer,
            hasGtag,
            gaScripts,
            waLinks,
          };
        });

        assert(runtimeCheck.heroLoaded, 'Hero WebP /images/hero-systems-integrated.webp failed to load');
        assert(runtimeCheck.hasDataLayer, 'window.dataLayer is not initialized');
        assert(runtimeCheck.hasGtag, 'window.gtag is not defined');

        if (options.requireProdEnv) {
          assert(
            runtimeCheck.gaScripts.some((entry) => entry.includes('G-ZYH1VMYJKW')),
            `Prod env requires GA4 script with G-ZYH1VMYJKW (found: ${runtimeCheck.gaScripts.join('; ') || 'none'})`
          );
          assert(
            runtimeCheck.waLinks.some((href) => href.includes('wa.me/5571991702563')),
            `Prod env requires WhatsApp link wa.me/5571991702563 (found: ${runtimeCheck.waLinks.join('; ') || 'none'})`
          );
        }

        return `Hero=${runtimeCheck.heroNaturalWidth}px, dataLayer/gtag OK`;
      } finally {
        await context.close();
      }
    });

    await runCheck('Tier 3', 'Primary-down fallback in #formulario (503 -> localStorage -> 200 recovery)', async () => {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      const pageErrors = [];
      page.on('pageerror', (err) => pageErrors.push(err.message));

      let apiMode = 'down';
      await page.route('**/api/lead', async (route) => {
        if (apiMode === 'down') {
          await route.fulfill({
            status: 503,
            contentType: 'application/json; charset=utf-8',
            body: JSON.stringify({
              error: 'Indisponibilidade temporária simulada',
              retryable: true,
              code: 'simulated_primary_outage',
            }),
          });
        } else {
          await route.fulfill({
            status: 200,
            contentType: 'application/json; charset=utf-8',
            body: JSON.stringify({
              data: { lead_id: 'e2e-recovered-lead', mode: 'primary' },
            }),
          });
        }
      });

      try {
        await page.goto(`${baseUrl}/`, { waitUntil: 'load' });
        await page.evaluate(() => window.localStorage.removeItem('metrys_pending_lead_v1'));

        await page.locator('#lead-name').scrollIntoViewIfNeeded();
        await page.fill('#lead-name', 'Teste E2E Metrys');
        await page.fill('#lead-phone', '71991702563');
        await page.fill('#lead-email', 'qa@metrys.com.br');
        await page.fill('#lead-company', 'Empresa QA');
        await page.fill('#lead-notes', 'Validação automatizada de fallback.');

        await page.click('#formulario form button[type="submit"]');

        const recoveryBanner = page.locator('[data-testid="lead-recovery-banner"]');
        await recoveryBanner.waitFor({ state: 'visible', timeout: 8000 });

        const savedRaw = await page.evaluate(() =>
          window.localStorage.getItem('metrys_pending_lead_v1')
        );
        assert(Boolean(savedRaw), 'localStorage metrys_pending_lead_v1 was not populated on 503');
        const saved = JSON.parse(savedRaw);
        assert(
          saved?.payload?.nome === 'Teste E2E Metrys' && saved?.payload?.telefone === '71991702563',
          `Unexpected metrys_pending_lead_v1 payload: ${savedRaw}`
        );

        apiMode = 'up';
        const retryBtn = recoveryBanner.locator('button', { hasText: /Tentar reenviar agora/i });
        await retryBtn.waitFor({ state: 'visible', timeout: 5000 });
        await page.waitForFunction(
          () => {
            const btn = Array.from(
              document.querySelectorAll('[data-testid="lead-recovery-banner"] button')
            ).find((b) => /Tentar reenviar agora/i.test(b.textContent || ''));
            return Boolean(btn && !btn.hasAttribute('disabled'));
          },
          { timeout: 5000 }
        );
        await retryBtn.click();

        await page.waitForFunction(
          () => window.localStorage.getItem('metrys_pending_lead_v1') === null,
          { timeout: 8000 }
        );
        await recoveryBanner.waitFor({ state: 'hidden', timeout: 8000 });

        const successHeading = page.locator('#formulario h3', {
          hasText: /Solicitação Recebida com Sucesso/i,
        });
        await successHeading.waitFor({ state: 'visible', timeout: 8000 });
        assert(pageErrors.length === 0, `Uncaught pageerror during fallback test: ${pageErrors.join('; ')}`);

        return '503 persisted metrys_pending_lead_v1 + banner; 200 cleared & confirmed';
      } finally {
        await context.close();
      }
    });

    // =========================================================================
    // TIER 4: Real-World E2E Journeys & Full Crawl Audit
    // =========================================================================

    if (!options.smoke) {
      await runCheck('Tier 4', 'Interactive Desktop journey (Home -> /blog filter -> article -> /casos -> /seguranca-lgpd -> /sobre -> /privacidade -> /termos -> Home #formulario)', async () => {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        const pageErrors = [];
        const consoleErrors = [];
        page.on('pageerror', (err) => pageErrors.push(err.message));
        page.on('console', (msg) => {
          if (msg.type() === 'error') consoleErrors.push(msg.text());
        });

        try {
          await page.goto(`${baseUrl}/`, { waitUntil: 'load' });

          // 1. Navigate Home -> /blog via Navbar
          const navBlog = page.locator('header a[href="/blog"]').filter({ visible: true }).first();
          await navBlog.click();
          await page.waitForURL((url) => normalizeInternalPath(url.pathname) === '/blog', {
            timeout: 10000,
          });

          // 2. Test interactive pillar filtering on /blog
          const initialBlogLinks = await page.evaluate(() => {
            const links = Array.from(document.querySelectorAll('main a[href^="/blog/"]'));
            return Array.from(new Set(links.map((a) => a.getAttribute('href'))));
          });
          assert(
            initialBlogLinks.length === BLOG_ARTICLE_ROUTES.length,
            `/blog expected ${BLOG_ARTICLE_ROUTES.length} initial article links, got ${initialBlogLinks.length}`
          );

          const filterButtons = await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('main button'));
            const allBtn = buttons.find((b) => /^todos/i.test((b.textContent || '').trim()));
            if (!allBtn || !allBtn.parentElement) return null;
            const groupButtons = Array.from(allBtn.parentElement.querySelectorAll('button'));
            return groupButtons.map((b) => (b.textContent || '').trim());
          });
          assert(
            filterButtons && filterButtons.length >= 3,
            '/blog missing interactive pillar filter buttons'
          );

          const nonAllLabel = filterButtons.find((label) => !/^todos/i.test(label));
          const allLabel = filterButtons.find((label) => /^todos/i.test(label));
          assert(nonAllLabel && allLabel, 'Could not locate pillar filter buttons on /blog');

          await page.locator('main button', { hasText: nonAllLabel }).first().click();
          const filteredLinks = await page.evaluate(() => {
            const links = Array.from(document.querySelectorAll('main a[href^="/blog/"]'));
            return Array.from(new Set(links.map((a) => a.getAttribute('href'))));
          });
          assert(
            filteredLinks.length >= 1 && filteredLinks.length < BLOG_ARTICLE_ROUTES.length,
            `Pillar filter "${nonAllLabel}" expected 1..${BLOG_ARTICLE_ROUTES.length - 1} articles, got ${filteredLinks.length}`
          );

          await page.locator('main button', { hasText: allLabel }).first().click();
          const restoredLinks = await page.evaluate(() => {
            const links = Array.from(document.querySelectorAll('main a[href^="/blog/"]'));
            return Array.from(new Set(links.map((a) => a.getAttribute('href'))));
          });
          assert(
            restoredLinks.length === BLOG_ARTICLE_ROUTES.length,
            `Resetting filter "${allLabel}" expected ${BLOG_ARTICLE_ROUTES.length} articles, got ${restoredLinks.length}`
          );

          // 3. Click first article -> /blog/...
          const firstArticleHref = restoredLinks[0];
          await page.locator(`main a[href="${firstArticleHref}"]`).first().click();
          await page.waitForURL((url) => normalizeInternalPath(url.pathname) === firstArticleHref, {
            timeout: 10000,
          });
          const articleH1 = await page.locator('h1').first().textContent();
          assert(articleH1 && articleH1.trim().length > 5, `Article ${firstArticleHref} missing <h1>`);

          // 4. Navigate through /casos -> /seguranca-lgpd -> /sobre -> /privacidade -> /termos
          for (const nextRoute of [
            '/casos',
            '/seguranca-lgpd',
            '/sobre',
            '/privacidade',
            '/termos',
          ]) {
            const linkLocator = page
              .locator(`header a[href="${nextRoute}"], footer a[href="${nextRoute}"]`)
              .filter({ visible: true })
              .first();
            await linkLocator.scrollIntoViewIfNeeded();
            await Promise.all([
              page.waitForURL((url) => normalizeInternalPath(url.pathname) === nextRoute, {
                timeout: 10000,
              }),
              linkLocator.click(),
            ]);
            const routeH1 = await page.locator('h1').first().textContent();
            assert(routeH1 && routeH1.trim().length > 0, `${nextRoute} missing <h1>`);
          }

          // 5. Return to Home #formulario via real link
          const formLink = page
            .locator('header a[href="/#formulario"], footer a[href="/#formulario"], a[href="/#formulario"]')
            .filter({ visible: true })
            .first();
          await formLink.scrollIntoViewIfNeeded();
          await Promise.all([
            page.waitForURL((url) => normalizeInternalPath(url.pathname) === '/', {
              timeout: 10000,
            }),
            formLink.click(),
          ]);
          await page.locator('#formulario').waitFor({ state: 'visible', timeout: 8000 });

          assert(pageErrors.length === 0, `Page errors in journey: ${pageErrors.join('; ')}`);
          assert(consoleErrors.length === 0, `Console errors in journey: ${consoleErrors.join('; ')}`);

          return 'Full 9-step Desktop buyer & compliance journey passed';
        } finally {
          await context.close();
        }
      });

      await runCheck('Tier 4', 'Home SegmentCasesSection deep-link navigation to /casos anchors', async () => {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        try {
          for (const anchor of ['construcao-civil', 'saude', 'comercio']) {
            await page.goto(`${baseUrl}/`, { waitUntil: 'load' });
            const cardLink = page.locator(`a[href="/casos#${anchor}"]`).first();
            await cardLink.scrollIntoViewIfNeeded();
            await Promise.all([
              page.waitForURL((url) => normalizeInternalPath(url.pathname) === '/casos', {
                timeout: 10000,
              }),
              cardLink.click(),
            ]);
            const hasTarget = await page.evaluate(
              (id) => Boolean(document.getElementById(id)),
              anchor
            );
            assert(hasTarget, `/casos missing target element #${anchor}`);
          }
          return 'Verified /casos#construcao-civil, #saude, #comercio';
        } finally {
          await context.close();
        }
      });
    } else {
      await runCheck('Tier 4', 'Smoke Desktop journey (Home -> /solucoes/crm-b2b -> Home #formulario)', async () => {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        try {
          await page.goto(`${baseUrl}/`, { waitUntil: 'load' });
          const solLink = page.locator('main a[href="/solucoes/crm-b2b"]').first();
          await solLink.scrollIntoViewIfNeeded();
          await Promise.all([
            page.waitForURL((url) => normalizeInternalPath(url.pathname) === '/solucoes/crm-b2b', {
              timeout: 10000,
            }),
            solLink.click(),
          ]);
          const h1 = await page.locator('h1').first().textContent();
          assert(h1 && h1.trim().length > 0, '/solucoes/crm-b2b missing <h1>');

          await page.locator('header a[href="/"]').filter({ visible: true }).first().click();
          await page.waitForURL((url) => normalizeInternalPath(url.pathname) === '/', {
            timeout: 10000,
          });
          await page.locator('#formulario').waitFor({ state: 'visible', timeout: 5000 });
          return 'Smoke Desktop journey passed';
        } finally {
          await context.close();
        }
      });
    }

    // Full route crawl across ALL active canonical routes + /404 in BOTH Desktop & Mobile
    const crawlRoutes = [...activeCanonicalRoutes, '/404'];
    const viewports = [
      { name: 'desktop', width: 1440, height: 900 },
      { name: 'mobile', width: 390, height: 844 },
    ];

    await runCheck(
      'Tier 4',
      `Full Desktop+Mobile crawl (${crawlRoutes.length} routes x 2 viewports: 0 console.error, 0 pageerror, 0 hydration mismatches, 0 overflow, 0 broken images/links)`,
      async () => {
        const idsByRoute = new Map();
        const internalLinkRefs = [];
        const checkedPaths = new Set(activeCanonicalRoutes);

        for (const vp of viewports) {
          const context = await browser.newContext({
            viewport: { width: vp.width, height: vp.height },
          });
          const page = await context.newPage();

          try {
            for (const route of crawlRoutes) {
              const consoleErrors = [];
              const pageErrors = [];
              const hydrationErrors = [];

              const onConsole = (msg) => {
                const text = msg.text();
                if (HYDRATION_ERROR_REGEX.test(text)) {
                  hydrationErrors.push(`[${msg.type()}] ${text}`);
                }
                if (msg.type() === 'error') {
                  consoleErrors.push(text);
                }
              };
              const onPageError = (err) => {
                const text = err instanceof Error ? err.message : String(err);
                if (HYDRATION_ERROR_REGEX.test(text)) {
                  hydrationErrors.push(text);
                }
                pageErrors.push(text);
              };

              page.on('console', onConsole);
              page.on('pageerror', onPageError);

              try {
                const response = await page.goto(`${baseUrl}${route}`, { waitUntil: 'load' });
                if (route !== '/404') {
                  assert(
                    response && response.status() === 200,
                    `[${vp.name}] ${route} returned HTTP ${response?.status()}`
                  );
                }

                await page.waitForTimeout(250);
                await scrollEntirePageAndSettle(page);

                const audit = await page.evaluate(
                  ({ currentOrigin, prodOrigin }) => {
                    const overflow =
                      document.documentElement.scrollWidth > window.innerWidth + 1;
                    const scrollWidth = document.documentElement.scrollWidth;
                    const innerWidth = window.innerWidth;

                    const brokenImages = Array.from(document.querySelectorAll('img'))
                      .filter((img) => {
                        const style = window.getComputedStyle(img);
                        if (style.display === 'none') return false;
                        return !img.complete || img.naturalWidth === 0;
                      })
                      .map((img) => img.getAttribute('src') || img.currentSrc || '(unknown)');

                    const ids = Array.from(document.querySelectorAll('[id]')).map((el) => el.id);

                    const rawHrefs = Array.from(document.querySelectorAll('a[href]')).map(
                      (a) => a.getAttribute('href') || ''
                    );
                    const internalLinks = [];
                    for (const href of rawHrefs) {
                      if (
                        !href ||
                        href.startsWith('mailto:') ||
                        href.startsWith('tel:') ||
                        href.startsWith('javascript:')
                      ) {
                        continue;
                      }
                      if (href.startsWith('#')) {
                        internalLinks.push({
                          raw: href,
                          pathname: window.location.pathname,
                          hash: href.slice(1),
                        });
                        continue;
                      }
                      try {
                        const resolved = new URL(href, window.location.href);
                        if (resolved.origin === currentOrigin || resolved.origin === prodOrigin) {
                          internalLinks.push({
                            raw: href,
                            pathname: resolved.pathname,
                            hash: resolved.hash ? resolved.hash.slice(1) : '',
                          });
                        }
                      } catch {
                        internalLinks.push({
                          raw: href,
                          pathname: href,
                          hash: '',
                        });
                      }
                    }

                    return {
                      overflow,
                      scrollWidth,
                      innerWidth,
                      brokenImages,
                      ids,
                      internalLinks,
                    };
                  },
                  { currentOrigin: baseOrigin, prodOrigin: PROD_ORIGIN }
                );

                assert(
                  consoleErrors.length === 0,
                  `[${vp.name}] ${route} had console.error: ${consoleErrors.join(' | ')}`
                );
                assert(
                  pageErrors.length === 0,
                  `[${vp.name}] ${route} had pageerror: ${pageErrors.join(' | ')}`
                );
                assert(
                  hydrationErrors.length === 0,
                  `[${vp.name}] ${route} had React hydration mismatch: ${hydrationErrors.join(' | ')}`
                );
                assert(
                  !audit.overflow,
                  `[${vp.name}] ${route} horizontal overflow: scrollWidth=${audit.scrollWidth} > innerWidth=${audit.innerWidth}`
                );
                assert(
                  audit.brokenImages.length === 0,
                  `[${vp.name}] ${route} broken <img>: ${audit.brokenImages.join(', ')}`
                );

                const existingIds = idsByRoute.get(route) || new Set();
                for (const id of audit.ids) {
                  existingIds.add(id);
                }
                idsByRoute.set(route, existingIds);

                for (const link of audit.internalLinks) {
                  internalLinkRefs.push({
                    sourceRoute: route,
                    viewport: vp.name,
                    raw: link.raw,
                    targetPath: normalizeInternalPath(link.pathname),
                    targetHash: link.hash,
                  });
                }
              } finally {
                page.off('console', onConsole);
                page.off('pageerror', onPageError);
              }
            }
          } finally {
            await context.close();
          }
        }

        // Verify all collected internal links resolve & hash anchors exist on target route
        for (const ref of internalLinkRefs) {
          if (!checkedPaths.has(ref.targetPath)) {
            const res = await fetch(`${baseUrl}${ref.targetPath}`, {
              redirect: 'follow',
              signal: AbortSignal.timeout(10000),
            });
            assert(
              res.status === 200,
              `Broken internal link "${ref.raw}" on ${ref.sourceRoute} (${ref.viewport}) -> HTTP ${res.status}`
            );
            checkedPaths.add(ref.targetPath);
          }

          if (ref.targetHash) {
            if (options.smoke && ref.sourceRoute === '/404' && ref.raw === '#formulario') {
              // Phase 1 Footer.tsx uses #formulario before M4 refactor; skip only on /404 in --smoke
              continue;
            }
            const targetIds = idsByRoute.get(ref.targetPath);
            assert(
              targetIds && targetIds.has(ref.targetHash),
              `Broken hash anchor "${ref.raw}" on ${ref.sourceRoute} (${ref.viewport}): target ${ref.targetPath} lacks id="${ref.targetHash}"`
            );
          }
        }

        return `${crawlRoutes.length * viewports.length} page audits, ${internalLinkRefs.length} internal link checks passed`;
      }
    );
  } finally {
    if (browser) {
      await browser.close();
    }
    if (previewServer) {
      await previewServer.close();
    }
  }

  const passed = results.filter((r) => r.status === 'PASS').length;
  const failed = results.filter((r) => r.status === 'FAIL').length;
  console.log(`\n[e2e-phase2] Summary: ${passed} passed, ${failed} failed (total ${results.length})`);
  if (failed > 0 || results.length === 0) {
    process.exitCode = 1;
  }
}

await run();
