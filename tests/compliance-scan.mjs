import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_ROOT_DIR = path.resolve(__dirname, '..');

const TEXT_EXTENSIONS = new Set([
  '.ts',
  '.tsx',
  '.js',
  '.jsx',
  '.mjs',
  '.cjs',
  '.html',
  '.txt',
  '.xml',
  '.json',
  '.webmanifest',
  '.css',
  '.svg',
  '.md',
]);

const CODE_COPY_EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs']);

const LEGACY_UNMOUNTED_FILES = new Set([
  'src/components/RoiCalculator.tsx',
  'src/components/BrandSignatureBanner.tsx',
]);

const ZERO_TOLERANCE_RULES = [
  {
    id: 'forbidden_placeholder',
    label: 'Placeholder [PREENCHER]',
    regex: /\[PREENCHER/gi,
  },
  {
    id: 'forbidden_comercial_email',
    label: 'Deprecated email prefix comercial@',
    regex: /comercial@/gi,
  },
  {
    id: 'forbidden_zero_price_schema',
    label: 'Zero price Offer schema ("price": "0")',
    regex: /["']price["']\s*:\s*["']0["']/gi,
  },
  {
    id: 'forbidden_fictional_nexus',
    label: 'Fictional client name (Grupo Nexus)',
    regex: /\bGrupo\s+Nexus\b/gi,
  },
  {
    id: 'forbidden_fictional_alianca',
    label: 'Fictional client name (Aliança)',
    regex: /\bAlian[çc]a\b/gi,
  },
  {
    id: 'forbidden_fictional_fontes',
    label: 'Fictional client name (Fontes & Associados)',
    regex: /\bFontes\s*(?:&|&amp;|e)\s*Associados\b/gi,
  },
  {
    id: 'forbidden_cnpj',
    label: 'Fabricated CNPJ pattern',
    regex: /\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/g,
  },
  {
    id: 'forbidden_inpi_word',
    label: 'Fabricated INPI reference',
    regex: /\bINPI\b/gi,
  },
  {
    id: 'forbidden_inpi_number',
    label: 'Fabricated INPI registration number',
    regex: /\bBR\s*\d{2}\s*\d{4}\s*\d{6}(?:-\d)?\b/gi,
  },
];

const EXPLICIT_TIER_B_METRICS = [
  { id: 'tier_b_plus_42', label: 'Unsubstantiated metric +42%', regex: /(?<![\d.])\+42\s*%/g },
  { id: 'tier_b_plus_45', label: 'Unsubstantiated metric +45%', regex: /(?<![\d.])\+45\s*%/g },
  { id: 'tier_b_minus_60', label: 'Unsubstantiated metric -60%', regex: /(?<![\d.])-60\s*%/g },
  { id: 'tier_b_plus_32', label: 'Unsubstantiated metric +32%', regex: /(?<![\d.])\+32\s*%/g },
  { id: 'tier_b_plus_48', label: 'Unsubstantiated metric +48%', regex: /(?<![\d.])\+48\s*%/g },
  { id: 'tier_b_140h', label: 'Unsubstantiated metric 140h', regex: /\b140\s*h(?:oras?)?\b/gi },
  { id: 'tier_b_120h', label: 'Unsubstantiated metric 120h', regex: /\b120\s*h(?:oras?)?\b/gi },
];

const GENERAL_CLAIM_REGEX = /[+-]?\d+(?:[.,]\d+)?\s*%|\b\d+(?:[.,]\d+)?\s*h(?:oras?)?\b/gi;

const ALLOWLIST_CONTEXT_PATTERNS = [
  /\b100\s*%\s+(?:remotos?|remoto|da\s+contratante|aderente|aderentes|em\s+conformidade|conformidade|digital|dedicado|propriet[áa]ri[oa]|compat[íi]vel|audit[áa]vel|alinhad[oa]|transparente|controlad[oa]|isolad[oa]|brasileir[oa]|corporativ[oa]|segur[oa]|nativ[oa]|tier\s*b|do\s+c[óo]digo)/i,
  /(?:c[óo]digo-fonte|propriedade)\s+100\s*%/i,
  /(?:[àa]s|at[ée]\s+[àa]s|das|entre)\s+\d{1,2}h(?:\d{2})?\b/i,
  /\b24\s*h(?:oras?)?(?:\s*(?:por\s+dia|\/7|x7))?\b/i,
];

function toPosixRelative(rootDir, filePath) {
  return path.relative(rootDir, filePath).split(path.sep).join('/');
}

function walkTextFiles(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkTextFiles(fullPath));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (TEXT_EXTENSIONS.has(ext)) {
        files.push(fullPath);
      }
    }
  }
  return files;
}

function decodeBasicEntities(text) {
  return text
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'");
}

function extractHtmlAuditText(html) {
  const metadataChunks = [];

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (titleMatch) metadataChunks.push(decodeBasicEntities(titleMatch[1]));

  const auditedMetaNames = new Set([
    'description',
    'og:title',
    'og:description',
    'twitter:title',
    'twitter:description',
  ]);
  const metaTagRegex = /<meta\s+((?:"[^"]*"|'[^']*'|[^>"'])*)\/?>/gi;
  const attrRegex = /([a-zA-Z0-9_:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g;
  for (const match of html.matchAll(metaTagRegex)) {
    const attrs = {};
    for (const attrMatch of match[1].matchAll(attrRegex)) {
      const key = attrMatch[1].toLowerCase();
      attrs[key] = decodeBasicEntities(attrMatch[2] ?? attrMatch[3] ?? attrMatch[4] ?? '');
    }
    const metaKey = (attrs.name || attrs.property || '').toLowerCase();
    if (auditedMetaNames.has(metaKey) && attrs.content) {
      metadataChunks.push(attrs.content);
    }
  }

  const jsonLdRegex = /<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  for (const match of html.matchAll(jsonLdRegex)) {
    try {
      const parsed = JSON.parse(match[1]);
      metadataChunks.push(collectJsonStrings(parsed).join(' '));
    } catch {
      metadataChunks.push(match[1]);
    }
  }

  const visibleText = decodeBasicEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  );

  return `${visibleText}\n${metadataChunks.join('\n')}`.trim();
}

function collectJsonStrings(value) {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) {
    const out = [];
    for (const item of value) {
      out.push(...collectJsonStrings(item));
    }
    return out;
  }
  if (value && typeof value === 'object') {
    const out = [];
    for (const val of Object.values(value)) {
      out.push(...collectJsonStrings(val));
    }
    return out;
  }
  return [];
}

function stripInlineStyleObjects(content) {
  const styleAttrRegex = /\bstyle\s*=\s*\{\{/g;
  let out = '';
  let cursor = 0;
  for (const match of content.matchAll(styleAttrRegex)) {
    const startIdx = match.index ?? 0;
    if (startIdx < cursor) {
      continue;
    }
    out += content.slice(cursor, startIdx);

    let i = startIdx + match[0].length;
    let depth = 2;
    let quote = null;
    while (i < content.length && depth > 0) {
      const ch = content[i];
      if (quote) {
        if (ch === '\\') {
          i += 2;
          continue;
        }
        if (ch === quote) {
          quote = null;
        }
      } else if (ch === "'" || ch === '"' || ch === '`') {
        quote = ch;
      } else if (ch === '{') {
        depth += 1;
      } else if (ch === '}') {
        depth -= 1;
      }
      i += 1;
    }

    out += ' ';
    cursor = i;
  }
  out += content.slice(cursor);
  return out;
}

function sanitizeSourceCodeForCopyScan(content) {
  return stripInlineStyleObjects(content)
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/rootMargin\s*:\s*['"][^'"]+['"]/g, ' ')
    .replace(/(?:x1|y1|x2|y2|cx|cy|r|fx|fy|offset)\s*=\s*["']\d+(?:\.\d+)?%["']/g, ' ')
    .replace(/translate[XY]?\(\s*[^)]+\)/g, ' ')
    .replace(/scale\(\s*[^)]+\)/g, ' ')
    .replace(/calc\(\s*[^)]+\)/g, ' ')
    .replace(/rgba?\(\s*[^)]+\)/g, ' ')
    .replace(/hsla?\(\s*[^)]+\)/g, ' ')
    .replace(/(?:[a-z0-9-]+:)*[a-z-]+-\[[^\]]+\]/gi, ' ')
    .replace(
      /(?:^|[\s"'`])(?:[a-z0-9-]+:)*(?:w|h|min-w|max-w|min-h|max-h|size|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|top|left|right|bottom|inset|translate-[xy]|scale)-\d+(?:\.\d+)?\b/g,
      ' '
    );
}

function getExcerpt(text, index, matchLength) {
  const start = Math.max(0, index - 45);
  const end = Math.min(text.length, index + matchLength + 45);
  return text.slice(start, end).replace(/\s+/g, ' ').trim();
}

function isAllowlistedContext(text, index, matchLength) {
  const windowStart = Math.max(0, index - 40);
  const windowEnd = Math.min(text.length, index + matchLength + 45);
  const snippet = text.slice(windowStart, windowEnd);
  const tokenStart = index - windowStart;
  const tokenEnd = tokenStart + matchLength;

  return ALLOWLIST_CONTEXT_PATTERNS.some((pattern) =>
    findPatternMatches(snippet, pattern).some((match) => {
      const matchStart = match.index ?? 0;
      const matchEnd = matchStart + match[0].length;
      return matchStart <= tokenStart && matchEnd >= tokenEnd;
    })
  );
}

function findPatternMatches(text, regex) {
  const flags = regex.flags.includes('g') ? regex.flags : `${regex.flags}g`;
  const cloned = new RegExp(regex.source, flags);
  return [...text.matchAll(cloned)];
}

function scanTextForClaims({ fileRel, text, isLegacyFile, violations, warnings }) {
  for (const rule of EXPLICIT_TIER_B_METRICS) {
    const matches = findPatternMatches(text, rule.regex);
    for (const match of matches) {
      const idx = match.index ?? 0;
      const entry = {
        file: fileRel,
        rule: rule.id,
        label: rule.label,
        match: match[0],
        excerpt: getExcerpt(text, idx, match[0].length),
      };
      if (isLegacyFile) {
        warnings.push({ ...entry, reason: 'Unmounted Phase 1 legacy component' });
      } else {
        violations.push(entry);
      }
    }
  }

  const claimMatches = findPatternMatches(text, GENERAL_CLAIM_REGEX);
  for (const match of claimMatches) {
    const idx = match.index ?? 0;
    const token = match[0];
    if (isAllowlistedContext(text, idx, token.length)) {
      continue;
    }
    const entry = {
      file: fileRel,
      rule: 'tier_b_unallowlisted_claim',
      label: 'Unallowlisted percentage or hour claim (Tier B CDC/CONAR)',
      match: token,
      excerpt: getExcerpt(text, idx, token.length),
    };
    if (isLegacyFile) {
      warnings.push({ ...entry, reason: 'Unmounted Phase 1 legacy component' });
    } else {
      violations.push(entry);
    }
  }
}

export function runComplianceScan({
  rootDir = DEFAULT_ROOT_DIR,
  scanDist = true,
  requireDist = false,
} = {}) {
  const resolvedRoot = path.resolve(rootDir);
  const violations = [];
  const warnings = [];
  const scannedFiles = [];

  const targetFiles = [];
  const rootIndexHtml = path.join(resolvedRoot, 'index.html');
  if (fs.existsSync(rootIndexHtml)) {
    targetFiles.push({ fullPath: rootIndexHtml, scope: 'index' });
  }
  for (const f of walkTextFiles(path.join(resolvedRoot, 'src'))) {
    targetFiles.push({ fullPath: f, scope: 'src' });
  }
  for (const f of walkTextFiles(path.join(resolvedRoot, 'public'))) {
    targetFiles.push({ fullPath: f, scope: 'public' });
  }

  const distDir = path.join(resolvedRoot, 'dist');
  const distExists = fs.existsSync(distDir);
  if (scanDist) {
    if (!distExists) {
      if (requireDist) {
        violations.push({
          file: 'dist',
          rule: 'missing_dist',
          label: 'dist/ directory is missing (--require-dist)',
          match: 'dist',
          excerpt: 'Build output directory dist/ was not found.',
        });
      } else {
        warnings.push({
          file: 'dist',
          rule: 'dist_not_found',
          label: 'dist/ directory not found; skipped dist scan',
          match: 'dist',
          excerpt: 'Run npm run build to include rendered dist/ HTML in compliance scan.',
        });
      }
    } else {
      for (const f of walkTextFiles(distDir)) {
        targetFiles.push({ fullPath: f, scope: 'dist' });
      }
    }
  }

  for (const { fullPath, scope } of targetFiles) {
    const fileRel = toPosixRelative(resolvedRoot, fullPath);
    const ext = path.extname(fullPath).toLowerCase();
    const rawContent = fs.readFileSync(fullPath, 'utf8');
    scannedFiles.push(fileRel);

    for (const rule of ZERO_TOLERANCE_RULES) {
      const matches = findPatternMatches(rawContent, rule.regex);
      for (const match of matches) {
        const idx = match.index ?? 0;
        violations.push({
          file: fileRel,
          rule: rule.id,
          label: rule.label,
          match: match[0],
          excerpt: getExcerpt(rawContent, idx, match[0].length),
        });
      }
    }

    const isLegacyFile = LEGACY_UNMOUNTED_FILES.has(fileRel);

    if (scope === 'dist') {
      if (ext === '.html') {
        const auditText = extractHtmlAuditText(rawContent);
        scanTextForClaims({
          fileRel,
          text: auditText,
          isLegacyFile: false,
          violations,
          warnings,
        });
      } else if (fileRel === 'dist/llms.txt' || fileRel === 'dist/llms-full.txt') {
        scanTextForClaims({
          fileRel,
          text: rawContent,
          isLegacyFile: false,
          violations,
          warnings,
        });
      }
      continue;
    }

    if (scope === 'index' && ext === '.html') {
      const auditText = extractHtmlAuditText(rawContent);
      scanTextForClaims({
        fileRel,
        text: auditText,
        isLegacyFile: false,
        violations,
        warnings,
      });
      continue;
    }

    if (scope === 'public') {
      if (ext === '.txt' || ext === '.html' || ext === '.md') {
        const textToScan = ext === '.html' ? extractHtmlAuditText(rawContent) : rawContent;
        scanTextForClaims({
          fileRel,
          text: textToScan,
          isLegacyFile: false,
          violations,
          warnings,
        });
      }
      continue;
    }

    if (scope === 'src' && CODE_COPY_EXTENSIONS.has(ext)) {
      const sanitized = sanitizeSourceCodeForCopyScan(rawContent);
      scanTextForClaims({
        fileRel,
        text: sanitized,
        isLegacyFile,
        violations,
        warnings,
      });
    }
  }

  return {
    ok: violations.length === 0,
    rootDir: resolvedRoot,
    scannedCount: scannedFiles.length,
    scannedFiles,
    violations,
    warnings,
  };
}

function parseCliArgs(argv) {
  const args = {
    json: false,
    requireDist: false,
    scanDist: true,
    rootDir: DEFAULT_ROOT_DIR,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--json') args.json = true;
    else if (arg === '--require-dist') args.requireDist = true;
    else if (arg === '--no-dist') args.scanDist = false;
    else if (arg === '--root' && argv[i + 1]) {
      args.rootDir = path.resolve(argv[i + 1]);
      i += 1;
    }
  }
  return args;
}

const isMainModule =
  process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;

if (isMainModule) {
  const cli = parseCliArgs(process.argv.slice(2));
  const result = runComplianceScan({
    rootDir: cli.rootDir,
    scanDist: cli.scanDist,
    requireDist: cli.requireDist,
  });

  if (cli.json) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(
      `[compliance-scan] Scanned ${result.scannedCount} files under ${result.rootDir}`
    );
    if (result.warnings.length > 0) {
      console.warn(`[compliance-scan] Warnings (${result.warnings.length}):`);
      for (const w of result.warnings) {
        console.warn(`  - [WARN] ${w.file} (${w.rule}): "${w.match}" -> ${w.excerpt}`);
      }
    }
    if (result.violations.length > 0) {
      console.error(`[compliance-scan] Violations (${result.violations.length}):`);
      for (const v of result.violations) {
        console.error(`  - [FAIL] ${v.file} (${v.rule}): "${v.match}" -> ${v.excerpt}`);
      }
    } else {
      console.log('[compliance-scan] PASS: 0 compliance violations found.');
    }
  }

  process.exit(result.ok ? 0 : 1);
}
