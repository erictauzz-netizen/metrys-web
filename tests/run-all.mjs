import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

function parseForwardedArgs(argv) {
  const complianceArgs = [];
  const e2eArgs = [];

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--require-dist') {
      complianceArgs.push(arg);
    } else if (
      arg === '--smoke' ||
      arg === '--require-prod-env' ||
      arg === '--check-dist'
    ) {
      e2eArgs.push(arg);
    } else if (arg === '--base-url') {
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        throw new Error('Missing value for --base-url');
      }
      e2eArgs.push(arg, next);
      i += 1;
    } else if (arg.startsWith('--base-url=')) {
      e2eArgs.push(arg);
    } else {
      throw new Error(`Unknown CLI argument: ${arg}`);
    }
  }

  return { complianceArgs, e2eArgs };
}

function runNodeStep(label, args) {
  console.log(`\n=== [run-all] ${label} ===`);
  console.log(`> node ${args.join(' ')}`);
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, args, {
      cwd: ROOT_DIR,
      stdio: 'inherit',
      windowsHide: true,
    });
    child.on('error', reject);
    child.on('exit', (code, signal) => {
      if (code === 0) {
        resolve();
      } else {
        reject(
          new Error(
            `${label} failed with exit code ${code ?? 'null'}${signal ? ` (signal ${signal})` : ''}`
          )
        );
      }
    });
  });
}

async function main() {
  const { complianceArgs, e2eArgs } = parseForwardedArgs(process.argv.slice(2));
  const steps = [
    {
      label: '1/4 API Lead & Health Unit/Integration Tests',
      args: ['--test', 'tests/api-lead.test.mjs'],
    },
    {
      label: '2/4 Tier B Compliance Scan',
      args: ['tests/compliance-scan.mjs', ...complianceArgs],
    },
    {
      label: '3/4 Phase 2 & 40-URL Crawl E2E Suite',
      args: ['tests/e2e-phase2.mjs', ...e2eArgs],
    },
    {
      label: '4/4 Phase 3 Metadata, Comparisons, Integrations & Interactive Tools E2E Suite',
      args: ['tests/e2e-phase3.mjs', ...e2eArgs],
    },
  ];

  let failures = 0;
  for (const step of steps) {
    try {
      await runNodeStep(step.label, step.args);
      console.log(`[PASS] ${step.label}`);
    } catch (err) {
      failures += 1;
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`[FAIL] ${msg}`);
    }
  }

  console.log(`\n[run-all] Completed ${steps.length} suites: ${steps.length - failures} passed, ${failures} failed.`);
  if (failures > 0) {
    process.exitCode = 1;
  }
}

await main();
