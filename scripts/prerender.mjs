import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const distDir = path.resolve(rootDir, 'dist');
const distSsrDir = path.resolve(rootDir, 'dist-ssr');
const templatePath = path.resolve(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('[prerender] Erro: dist/index.html não encontrado. Execute vite build primeiro.');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf-8');

// Identifica o arquivo entry-server gerado no dist-ssr
let entryServerFile = path.resolve(distSsrDir, 'entry-server.js');
if (!fs.existsSync(entryServerFile)) {
  entryServerFile = path.resolve(distSsrDir, 'entry-server.mjs');
}

if (!fs.existsSync(entryServerFile)) {
  console.error('[prerender] Erro: arquivo entry-server não encontrado em dist-ssr.');
  process.exit(1);
}

const { render, PRERENDER_ROUTES, getPrerenderRoutes } = await import(pathToFileURL(entryServerFile).href);

function escapeHtmlText(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlAttr(value) {
  return escapeHtmlText(value).replace(/"/g, '&quot;');
}

function getDefaultChangefreq(meta) {
  if (meta.path === '/privacidade' || meta.path === '/termos') return 'monthly';
  return 'weekly';
}

function getDefaultPriority(meta) {
  if (meta.path === '/') return '1.0';
  if (meta.kind === 'solution') return '0.9';
  if (meta.path === '/privacidade' || meta.path === '/termos') return '0.5';
  return '0.8';
}

const routesToPrerender = Array.isArray(PRERENDER_ROUTES)
  ? PRERENDER_ROUTES
  : typeof getPrerenderRoutes === 'function'
    ? getPrerenderRoutes().map((entry) => (typeof entry === 'string' ? entry : entry.path))
    : [];

if (routesToPrerender.length === 0) {
  console.error('[prerender] Erro: nenhuma rota retornada por entry-server.');
  process.exit(1);
}

console.log(`[prerender] Iniciando pré-renderização estática (SSG) de ${routesToPrerender.length} rotas...`);

const canonicalRoutes = [];
const renderedOutputs = [];

for (const route of routesToPrerender) {
  const { appHtml, meta, schemaJson } = render(route);
  const safeTitleText = escapeHtmlText(meta.title);
  const safeTitleAttr = escapeHtmlAttr(meta.title);
  const safeDescriptionAttr = escapeHtmlAttr(meta.description);
  const safeCanonicalAttr = escapeHtmlAttr(meta.canonical);
  const ogType = meta.ogType === 'article' ? 'article' : 'website';

  let html = template;

  // Substitui título
  html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${safeTitleText}</title>`);

  // Substitui meta description
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"/i,
    () => `<meta name="description" content="${safeDescriptionAttr}"`
  );

  // Substitui Open Graph
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"/i,
    () => `<meta property="og:type" content="${ogType}"`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"/i,
    () => `<meta property="og:title" content="${safeTitleAttr}"`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"/i,
    () => `<meta property="og:description" content="${safeDescriptionAttr}"`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"/i,
    () => `<meta property="og:url" content="${safeCanonicalAttr}"`
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"/i,
    () => `<meta property="og:image:alt" content="${safeTitleAttr}"`
  );

  // Substitui Twitter Card
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"/i,
    () => `<meta name="twitter:title" content="${safeTitleAttr}"`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"/i,
    () => `<meta name="twitter:description" content="${safeDescriptionAttr}"`
  );

  // Preload da imagem Hero APENAS na rota Home '/'
  if (route !== '/') {
    html = html.replace(
      /\s*<!--\s*LCP Preload Hero Image\s*-->\s*/i,
      '\n'
    );
    html = html.replace(
      /\s*<link\s+rel="preload"\s+as="image"\s+href="\/images\/hero-systems-integrated\.webp"[^>]*>\s*/i,
      '\n'
    );
  }

  // Tratamento específico para /404 vs rotas indexáveis
  if (route === '/404' || meta.kind === 'not-found') {
    // Substitui o meta robots existente por noindex, follow (sem duplicar tags)
    html = html.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      '<meta name="robots" content="noindex, follow" />'
    );
    // Omite/remove link canonical na página 404
    html = html.replace(
      /\s*<!--\s*Canonical\s*-->\s*/i,
      '\n'
    );
    html = html.replace(
      /\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/i,
      '\n'
    );
  } else {
    // Substitui Canonical autorreferente
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"/i,
      () => `<link rel="canonical" href="${safeCanonicalAttr}"`
    );
    canonicalRoutes.push(meta);
  }

  // Substitui JSON-LD Schema com escape defensivo de '<'
  const safeSchemaJson = String(schemaJson).replace(/</g, '\\u003c');
  html = html.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    () => `<script type="application/ld+json">\n${safeSchemaJson}\n    </script>`
  );

  // Remove preload inline emitido pelo React 19 renderToString (já declarado em <head> na Home)
  const cleanedAppHtml = appHtml.replace(
    /<link\s+rel="preload"\s+as="image"\s+href="\/images\/hero-systems-integrated\.webp"[^>]*\/?>/gi,
    ''
  );

  // Injeta o HTML estático no root
  html = html.replace('<div id="root"></div>', () => `<div id="root">${cleanedAppHtml}</div>`);

  let targetPath;
  if (route === '/') {
    targetPath = path.resolve(distDir, 'index.html');
  } else if (route === '/404') {
    targetPath = path.resolve(distDir, '404.html');
  } else {
    const routeFolder = path.resolve(distDir, route.replace(/^\//, ''));
    if (!fs.existsSync(routeFolder)) {
      fs.mkdirSync(routeFolder, { recursive: true });
    }
    targetPath = path.resolve(routeFolder, 'index.html');
  }

  fs.writeFileSync(targetPath, html, 'utf-8');
  const relativeTarget = path.relative(rootDir, targetPath);
  renderedOutputs.push({ file: relativeTarget, content: html });
  const sizeKb = (Buffer.byteLength(html, 'utf-8') / 1024).toFixed(1);
  console.log(`[prerender] ✓ ${route} -> ${relativeTarget} (${sizeKb} KB)`);
}

// Gera e sincroniza public/sitemap.xml e dist/sitemap.xml automaticamente
const todayIso = new Date().toISOString().slice(0, 10);
const sitemapEntries = canonicalRoutes
  .map((meta) => {
    const lastmod = /^\d{4}-\d{2}-\d{2}$/.test(meta.dateModified || '')
      ? meta.dateModified
      : todayIso;
    const changefreq = meta.sitemapChangefreq || getDefaultChangefreq(meta);
    const priority = meta.sitemapPriority || getDefaultPriority(meta);
    return [
      '  <url>',
      `    <loc>${escapeHtmlText(meta.canonical)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n');
  })
  .join('\n');

const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  sitemapEntries,
  '</urlset>',
  '',
].join('\n');

const publicSitemapPath = path.resolve(rootDir, 'public', 'sitemap.xml');
const distSitemapPath = path.resolve(distDir, 'sitemap.xml');
fs.writeFileSync(publicSitemapPath, sitemapXml, 'utf-8');
fs.writeFileSync(distSitemapPath, sitemapXml, 'utf-8');
console.log(
  `[prerender] ✓ sitemap.xml sincronizado (${canonicalRoutes.length} URLs canônicas em public/sitemap.xml e dist/sitemap.xml).`
);

// Verificação negativa de conformidade pós-render
const complianceTargets = [
  ...renderedOutputs,
  { file: 'public/sitemap.xml', content: sitemapXml },
  { file: 'dist/sitemap.xml', content: sitemapXml },
];

for (const llmsFile of ['llms.txt', 'llms-full.txt']) {
  const llmsDistPath = path.resolve(distDir, llmsFile);
  if (fs.existsSync(llmsDistPath)) {
    complianceTargets.push({
      file: path.relative(rootDir, llmsDistPath),
      content: fs.readFileSync(llmsDistPath, 'utf-8'),
    });
  }
}

const forbiddenPatterns = [
  { label: '[PREENCHER', regex: /\[PREENCHER/i },
  { label: 'comercial@', regex: /comercial@/i },
  { label: '"price": "0"', regex: /"price"\s*:\s*"0"/i },
];

const complianceFailures = [];
for (const target of complianceTargets) {
  for (const pattern of forbiddenPatterns) {
    if (pattern.regex.test(target.content)) {
      complianceFailures.push(`${target.file} -> padrão proibido detectado: ${pattern.label}`);
    }
  }
}

if (complianceFailures.length > 0) {
  console.error('[prerender] ERRO DE CONFORMIDADE:');
  for (const failure of complianceFailures) {
    console.error(`  - ${failure}`);
  }
  process.exit(1);
}
console.log('[prerender] ✓ Verificação negativa de conformidade aprovada (0 ocorrências proibidas).');

// Limpa pasta intermediária dist-ssr
try {
  fs.rmSync(distSsrDir, { recursive: true, force: true });
  console.log('[prerender] ✓ Limpeza de dist-ssr concluída.');
} catch (err) {
  console.warn('[prerender] Aviso ao limpar dist-ssr:', err.message);
}

console.log('[prerender] Pré-renderização SSG concluída com sucesso!');
