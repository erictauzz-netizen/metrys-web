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
const PROD_ORIGIN = 'https://metrys.com.br';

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

const ALL_FASE3_ROUTES = [
  ...TOOL_ROUTES,
  ...COMPARISON_ROUTES,
  ...INTEGRATION_ROUTES,
];

function parseCliArgs(argv) {
  const options = {
    smoke: false,
    baseUrl: '',
    requireProdEnv: false,
    checkDist: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--smoke') options.smoke = true;
    else if (arg === '--require-prod-env') options.requireProdEnv = true;
    else if (arg === '--check-dist') options.checkDist = true;
    else if (arg === '--base-url') {
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) throw new Error('Missing value for --base-url');
      options.baseUrl = next.replace(/\/+$/, '');
      i += 1;
    } else if (arg.startsWith('--base-url=')) {
      options.baseUrl = arg.slice('--base-url='.length).replace(/\/+$/, '');
    } else {
      throw new Error(`Unknown CLI argument: ${arg}`);
    }
  }
  return options;
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function hasType(node, expectedType) {
  const nodeType = node?.['@type'];
  if (Array.isArray(nodeType)) return nodeType.includes(expectedType);
  return nodeType === expectedType;
}

async function run() {
  const options = parseCliArgs(process.argv.slice(2));
  let previewServer = null;
  let browser = null;
  const results = [];

  async function runCheck(name, fn) {
    const start = Date.now();
    try {
      const detail = await fn();
      const durationMs = Date.now() - start;
      results.push({ name, status: 'PASS', durationMs, detail: detail || '' });
      console.log(`[PASS] [Fase 3] ${name} (${durationMs}ms)${detail ? ` — ${detail}` : ''}`);
    } catch (err) {
      const durationMs = Date.now() - start;
      const msg = err instanceof Error ? err.message : String(err);
      results.push({ name, status: 'FAIL', durationMs, detail: msg });
      console.error(`[FAIL] [Fase 3] ${name} (${durationMs}ms) — ${msg}`);
    }
  }

  try {
    let baseUrl = options.baseUrl;
    if (!baseUrl) {
      previewServer = await startPreviewServer({ rootDir: ROOT_DIR });
      baseUrl = previewServer.baseUrl;
    }

    const playwrightModule = await loadPlaywright({ rootDir: ROOT_DIR });
    const executablePath = resolveChromiumExecutable(playwrightModule);
    browser = await playwrightModule.chromium.launch({
      headless: true,
      executablePath,
      args: ['--no-sandbox', '--disable-dev-shm-usage'],
    });

    // 1. Metadata, Breadcrumbs & JSON-LD contract across all 10 Fase 3 routes
    await runCheck('10 new routes metadata (50-60/135-155), canonical, OG, Breadcrumbs & JSON-LD', async () => {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();

      try {
        for (const route of ALL_FASE3_ROUTES) {
          // Verify SSR HTML raw canonical before client hydration
          const ssrRes = await fetch(`${baseUrl}${route}`, { signal: AbortSignal.timeout(15000) });
          assert(ssrRes.status === 200, `${route}: SSR fetch expected HTTP 200, got ${ssrRes.status}`);
          const ssrHtml = await ssrRes.text();
          assert(
            ssrHtml.includes(`<link rel="canonical" href="${PROD_ORIGIN}${route}"`),
            `${route}: SSR HTML missing self-referencing canonical ${PROD_ORIGIN}${route}`
          );

          const response = await page.goto(`${baseUrl}${route}`, { waitUntil: 'load' });
          assert(response && response.status() === 200, `${route}: expected HTTP 200, got ${response?.status()}`);

          const audit = await page.evaluate(() => {
            const title = document.title.trim();
            const description =
              document.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() || '';
            const canonical =
              document.querySelector('link[rel="canonical"]')?.getAttribute('href')?.trim() || '';
            const ogImage =
              document.querySelector('meta[property="og:image"]')?.getAttribute('content')?.trim() || '';
            const h1 = document.querySelector('h1')?.textContent?.trim() || '';
            const hasBreadcrumbs = Boolean(
              document.querySelector('nav[aria-label="Breadcrumb"]')
            );
            const hasForm = Boolean(document.querySelector('#formulario form'));

            const ldScripts = Array.from(
              document.querySelectorAll('script[type="application/ld+json"]')
            );
            const graphNodes = [];
            for (const script of ldScripts) {
              const parsed = JSON.parse(script.textContent || '{}');
              if (Array.isArray(parsed['@graph'])) {
                graphNodes.push(...parsed['@graph']);
              } else {
                graphNodes.push(parsed);
              }
            }

            const rawJsonLd = ldScripts.map((s) => s.textContent || '').join('\n');

            return {
              title,
              description,
              canonical,
              ogImage,
              h1,
              hasBreadcrumbs,
              hasForm,
              graphNodes,
              rawJsonLd,
            };
          });

          assert(
            audit.title.length >= 50 && audit.title.length <= 60,
            `${route}: <title> length must be 50-60 chars, got ${audit.title.length} ("${audit.title}")`
          );
          assert(
            audit.description.length >= 135 && audit.description.length <= 155,
            `${route}: <meta description> length must be 135-155 chars, got ${audit.description.length}`
          );
          const expectedClientOrigin =
            new URL(baseUrl).hostname === 'metrys.com.br' || new URL(baseUrl).hostname === 'www.metrys.com.br'
              ? PROD_ORIGIN
              : new URL(baseUrl).origin;
          assert(
            audit.canonical === `${expectedClientOrigin}${route}`,
            `${route}: client canonical expected ${expectedClientOrigin}${route}, got "${audit.canonical}"`
          );
          assert(
            audit.ogImage.includes('/images/og-metrys-1200x630.jpg'),
            `${route}: og:image missing og-metrys-1200x630.jpg (got "${audit.ogImage}")`
          );
          assert(audit.h1.length > 5, `${route}: missing <h1>`);
          assert(audit.hasBreadcrumbs, `${route}: missing <Breadcrumbs />`);
          assert(audit.hasForm, `${route}: missing inline #formulario`);
          assert(!/"price"\s*:\s*"0"/.test(audit.rawJsonLd), `${route}: forbidden "price": "0" in JSON-LD`);

          const org = audit.graphNodes.find((n) => hasType(n, 'Organization'));
          assert(org, `${route}: missing Organization in JSON-LD @graph`);
          assert(
            Array.isArray(org.sameAs) &&
              org.sameAs.includes('https://share.google/8FYoChkl3Slb0Iyyy') &&
              org.sameAs.every((u) => typeof u === 'string' && /^https:\/\//.test(u)),
            `${route}: Organization.sameAs must contain verified HTTPS profile URLs including GBP`
          );
          assert(
            org.publishingPrinciples === 'https://metrys.com.br/seguranca-lgpd',
            `${route}: Organization.publishingPrinciples mismatch`
          );

          const breadcrumbList = audit.graphNodes.find((n) => hasType(n, 'BreadcrumbList'));
          assert(breadcrumbList, `${route}: missing BreadcrumbList in JSON-LD @graph`);

          if (route.startsWith('/ferramentas/')) {
            const webApp = audit.graphNodes.find((n) => hasType(n, 'WebApplication'));
            assert(webApp, `${route}: missing WebApplication in JSON-LD @graph`);
            assert(webApp.offers?.priceCurrency === 'BRL', `${route}: WebApplication.offers missing BRL`);
          } else if (route.startsWith('/comparativos/')) {
            const techArticle = audit.graphNodes.find((n) => hasType(n, 'TechArticle'));
            assert(techArticle, `${route}: missing TechArticle in JSON-LD @graph`);
            assert(Boolean(techArticle.headline), `${route}: TechArticle missing headline`);
          } else if (route.startsWith('/integracoes/')) {
            const service = audit.graphNodes.find((n) => hasType(n, 'Service'));
            assert(service, `${route}: missing Service in JSON-LD @graph`);
            assert(Boolean(service.serviceType), `${route}: Service missing serviceType`);
          }
        }

        return `${ALL_FASE3_ROUTES.length} routes passed metadata & schema assertions`;
      } finally {
        await context.close();
      }
    });

    // 2. Semantic HTML tables & domain links on /comparativos/* and /integracoes/*
    await runCheck('R2 comparisons & R3 integrations semantic tables, LGPD/retry & links', async () => {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();

      try {
        for (const route of COMPARISON_ROUTES) {
          await page.goto(`${baseUrl}${route}`, { waitUntil: 'load' });
          const compAudit = await page.evaluate(() => {
            const table = document.querySelector('main table');
            const hasSemanticTable = Boolean(
              table &&
                table.querySelector('caption') &&
                table.querySelector('thead') &&
                table.querySelectorAll('th[scope="col"]').length >= 3 &&
                table.querySelectorAll('tbody th[scope="row"]').length >= 4
            );
            const hrefs = Array.from(document.querySelectorAll('main a[href]')).map(
              (a) => a.getAttribute('href') || ''
            );
            return {
              hasSemanticTable,
              hasSolutionLink: hrefs.some((h) => h.startsWith('/solucoes/')),
              hasToolLink: hrefs.some((h) => h.startsWith('/ferramentas/')),
              hasFormAnchor: hrefs.includes('#formulario'),
            };
          });
          assert(compAudit.hasSemanticTable, `${route}: missing semantic HTML <table> with caption/thead/scope`);
          assert(compAudit.hasSolutionLink, `${route}: missing link to /solucoes/*`);
          assert(compAudit.hasToolLink, `${route}: missing link to /ferramentas/*`);
          assert(compAudit.hasFormAnchor, `${route}: missing #formulario CTA link`);
        }

        for (const route of INTEGRATION_ROUTES) {
          await page.goto(`${baseUrl}${route}`, { waitUntil: 'load' });
          const intAudit = await page.evaluate(() => {
            const table = document.querySelector('main table');
            const hasSemanticTable = Boolean(
              table &&
                table.querySelector('caption') &&
                table.querySelector('thead') &&
                table.querySelectorAll('th[scope="col"]').length >= 3 &&
                table.querySelectorAll('tbody th[scope="row"]').length >= 3
            );
            const text = document.querySelector('main')?.textContent || '';
            const hrefs = Array.from(document.querySelectorAll('main a[href]')).map(
              (a) => a.getAttribute('href') || ''
            );
            return {
              hasSemanticTable,
              hasWebhookRetryDlq:
                /HMAC/i.test(text) && /idempot/i.test(text) && /retry/i.test(text) && /Dead-Letter Queue|DLQ/i.test(text),
              hasLgpdZeroDataLeak: /LGPD/i.test(text) && /Zero-Data-Leak/i.test(text),
              hasSlaDays: /5 a 15 dias úteis/i.test(text),
              hasErpSolutionLink: hrefs.includes('/solucoes/automacoes-integracoes-erp'),
              hasWorkflowToolLink: hrefs.includes('/ferramentas/fluxo-integracao-interativo'),
            };
          });
          assert(intAudit.hasSemanticTable, `${route}: missing semantic HTML <table>`);
          assert(intAudit.hasWebhookRetryDlq, `${route}: missing HMAC/idempotency/retry/DLQ technical coverage`);
          assert(intAudit.hasLgpdZeroDataLeak, `${route}: missing LGPD/Zero-Data-Leak coverage`);
          assert(intAudit.hasSlaDays, `${route}: missing 5 a 15 dias úteis onboarding SLA`);
          assert(intAudit.hasErpSolutionLink, `${route}: missing link to /solucoes/automacoes-integracoes-erp`);
          assert(intAudit.hasWorkflowToolLink, `${route}: missing link to /ferramentas/fluxo-integracao-interativo`);
        }

        return 'All 3 comparisons & 3 integrations verified';
      } finally {
        await context.close();
      }
    });

    // 3. R4 Navigation links on Home (Desktop + Mobile) & /sobre BrandSignatureBanner
    await runCheck('Home Nav/Footer/Grid links to all 10 new routes & /sobre BrandSignatureBanner', async () => {
      const desktopContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const desktopPage = await desktopContext.newPage();

      try {
        await desktopPage.goto(`${baseUrl}/`, { waitUntil: 'load' });
        const navAudit = await desktopPage.evaluate((expectedRoutes) => {
          const headerHrefs = new Set(
            Array.from(document.querySelectorAll('header a[href]')).map((a) => a.getAttribute('href') || '')
          );
          const footerHrefs = new Set(
            Array.from(document.querySelectorAll('footer a[href]')).map((a) => a.getAttribute('href') || '')
          );
          const mainHrefs = new Set(
            Array.from(document.querySelectorAll('main a[href]')).map((a) => a.getAttribute('href') || '')
          );
          return {
            missingHeader: expectedRoutes.filter((r) => !headerHrefs.has(r)),
            missingFooter: expectedRoutes.filter((r) => !footerHrefs.has(r)),
            missingMain: expectedRoutes.filter((r) => !mainHrefs.has(r)),
          };
        }, ALL_FASE3_ROUTES);

        assert(
          navAudit.missingHeader.length === 0,
          `Header missing links: ${navAudit.missingHeader.join(', ')}`
        );
        assert(
          navAudit.missingFooter.length === 0,
          `Footer missing links: ${navAudit.missingFooter.join(', ')}`
        );
        assert(
          navAudit.missingMain.length === 0,
          `Home <main> (SolutionsGrid) missing links: ${navAudit.missingMain.join(', ')}`
        );

        // Open Recursos dropdown on Desktop and verify zero horizontal overflow
        const resourcesBtn = desktopPage.locator('button[aria-label*="recursos" i], button[aria-label*="ferramentas" i]').first();
        await resourcesBtn.click();
        const expanded = await resourcesBtn.getAttribute('aria-expanded');
        assert(expanded === 'true', `Recursos dropdown expected aria-expanded="true", got "${expanded}"`);
        const overflowDesktop = await desktopPage.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth + 1
        );
        assert(!overflowDesktop, 'Desktop horizontal overflow detected with Recursos dropdown open');

        // Verify /sobre BrandSignatureBanner
        await desktopPage.goto(`${baseUrl}/sobre`, { waitUntil: 'load' });
        const sobreBannerAudit = await desktopPage.evaluate(() => {
          const mainText = document.querySelector('main')?.textContent || '';
          const pillarHrefs = Array.from(document.querySelectorAll('main a[href^="/solucoes/"]')).map(
            (a) => a.getAttribute('href') || ''
          );
          return {
            has999: /99\.9%/.test(mainText),
            hasSlaContratual: /Monitoramento Contínuo e SLA Contratual/i.test(mainText),
            pillarHrefs: Array.from(new Set(pillarHrefs)),
          };
        });
        assert(!sobreBannerAudit.has999, '/sobre still contains forbidden "99.9%"');
        assert(sobreBannerAudit.hasSlaContratual, '/sobre missing remediated BrandSignatureBanner SLA copy');
        assert(
          sobreBannerAudit.pillarHrefs.length >= 4,
          `/sobre expected >=4 crawlable /solucoes/* links, got ${sobreBannerAudit.pillarHrefs.length}`
        );
      } finally {
        await desktopContext.close();
      }

      // Mobile menu check
      const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
      const mobilePage = await mobileContext.newPage();
      try {
        await mobilePage.goto(`${baseUrl}/`, { waitUntil: 'load' });
        const menuBtn = mobilePage.locator('button[aria-label="Menu"]');
        await menuBtn.click();
        const mobileLink = mobilePage.locator('header a[href="/comparativos/metrys-crm-vs-hubspot-rd-pipedrive-kommo"]').last();
        await mobileLink.waitFor({ state: 'visible', timeout: 5000 });
        const mobileOverflow = await mobilePage.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth + 1
        );
        assert(!mobileOverflow, 'Mobile horizontal overflow with expanded Fase 3 menu');
      } finally {
        await mobileContext.close();
      }

      return 'Header, Footer, SolutionsGrid, /sobre Banner & Mobile menu verified';
    });

    // 4. Genuine Interactive E2E Flows on all 4 /ferramentas/* pages
    if (!options.smoke) {
      await runCheck('Interactive E2E flows & #formulario CTAs on all 4 /ferramentas/* pages', async () => {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        const pageErrors = [];
        const consoleErrors = [];
        page.on('pageerror', (err) => pageErrors.push(err.message));
        page.on('console', (msg) => {
          if (msg.type() === 'error') consoleErrors.push(msg.text());
        });

        try {
          // 4a. Calculadora de ROI
          await page.goto(`${baseUrl}/ferramentas/calculadora-roi-automacao`, { waitUntil: 'load' });
          const initialMonthly = await page.locator('#simulador').textContent();
          await page.locator('#roi-employees').fill('25');
          await page.locator('#roi-manual-hours').fill('20');
          await page.locator('#roi-hourly-cost').fill('60');
          const updatedMonthly = await page.locator('#simulador').textContent();
          assert(updatedMonthly !== initialMonthly, 'ROI calculator values did not update on slider change');
          assert(updatedMonthly?.includes('25 pessoas'), 'ROI calculator did not display 25 pessoas');

          await page.locator('#simulador button', { hasText: /Aplicar Esse Plano na Minha Empresa/i }).click();
          const roiNotes = await page.locator('#lead-notes').inputValue();
          assert(
            roiNotes.includes('25 colaboradores') && roiNotes.includes('R$'),
            `ROI CTA did not populate #lead-notes (got "${roiNotes}")`
          );

          // 4b. Diagnóstico de IA
          await page.goto(`${baseUrl}/ferramentas/diagnostico-ia-empresa`, { waitUntil: 'load' });
          await page
            .locator('#diagnostico button', { hasText: /Perda de leads e demora no atendimento comercial/i })
            .click();
          await page.locator('#diagnostico button', { hasText: /De 11 a 50 colaboradores/i }).click();
          await page.locator('#diagnostico button', { hasText: /WhatsApp e Mensagens Diretas/i }).click();

          const diagText = await page.locator('#diagnostico').textContent();
          assert(
            diagText?.includes('METRYS AI') && diagText?.includes('METRYS CRM'),
            'Diagnostic results did not display METRYS AI & METRYS CRM'
          );

          await page
            .locator('#diagnostico button', { hasText: /Solicitar Proposta para essa Arquitetura/i })
            .click();
          const diagNotes = await page.locator('#lead-notes').inputValue();
          assert(
            diagNotes.includes('METRYS AI') && diagNotes.includes('METRYS CRM'),
            `Diagnostic CTA did not populate #lead-notes (got "${diagNotes}")`
          );

          // 4c. Simulador de Agente de IA (including Voice/URA + custom message + CTA)
          await page.goto(`${baseUrl}/ferramentas/simulador-agente-ia`, { waitUntil: 'load' });
          await page
            .locator('#playground button', { hasText: /Atendimento por Voz & URA IA/i })
            .click();
          await page
            .locator('#playground', { hasText: /STIR\/SHAKEN/i })
            .waitFor({ state: 'visible', timeout: 5000 });
          const voiceChatText = await page.locator('#playground').textContent();
          assert(
            /WebRTC/i.test(voiceChatText || '') &&
              /STIR\/SHAKEN/i.test(voiceChatText || '') &&
              /voiceprint/i.test(voiceChatText || ''),
            'Voice scenario reply missing WebRTC / STIR/SHAKEN / voiceprint LGPD details'
          );

          const chatInput = page.locator('#playground form input[type="text"]');
          await chatInput.fill('Quero integrar pedidos com Bling');
          await page.locator('#playground form button[type="submit"]').click();
          await page
            .locator('#playground', { hasText: /Mapeamento de Webhook & API REST/i })
            .waitFor({ state: 'visible', timeout: 5000 });

          await page
            .locator('#playground button', { hasText: /Solicitar Agente de IA na Minha Operação/i })
            .click();
          const aiNotes = await page.locator('#lead-notes').inputValue();
          assert(
            aiNotes.includes('Atendimento por Voz & URA IA'),
            `AiPlayground CTA did not populate #lead-notes with Voice scenario (got "${aiNotes}")`
          );

          // 4d. Fluxo de Integração Interativo
          await page.goto(`${baseUrl}/ferramentas/fluxo-integracao-interativo`, { waitUntil: 'load' });
          await page.locator('main button', { hasText: /4\. Integração Contínua/i }).click();
          await page.locator('main button', { hasText: /Avançar para o Próximo Passo/i }).click();
          const step5Heading = await page.locator('main h3', { hasText: /5\. Inteligência & Sistemas/i }).textContent();
          assert(Boolean(step5Heading), 'WorkflowInteractive did not advance to step 5');

          await page.locator('main button', { hasText: /Solicitar Fluxo Integrado/i }).click();
          const wfNotes = await page.locator('#lead-notes').inputValue();
          assert(
            wfNotes.includes('5. Inteligência & Sistemas'),
            `WorkflowInteractive CTA did not populate #lead-notes (got "${wfNotes}")`
          );

          assert(pageErrors.length === 0, `Page errors during tool flows: ${pageErrors.join('; ')}`);
          assert(consoleErrors.length === 0, `Console errors during tool flows: ${consoleErrors.join('; ')}`);

          return 'All 4 interactive tools (ROI, Diagnostic, AI+Voice Playground, Workflow) & #formulario CTAs verified';
        } finally {
          await context.close();
        }
      });
    }
  } finally {
    if (browser) await browser.close();
    if (previewServer) await previewServer.close();
  }

  const passed = results.filter((r) => r.status === 'PASS').length;
  const failed = results.filter((r) => r.status === 'FAIL').length;
  console.log(`\n[e2e-phase3] Summary: ${passed} passed, ${failed} failed (total ${results.length})`);
  if (failed > 0 || results.length === 0) {
    process.exitCode = 1;
  }
}

await run();
