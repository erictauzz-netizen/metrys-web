import { execFileSync, execSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_ROOT_DIR = path.resolve(__dirname, '../..');

function getLocalAppDataDir() {
  return process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local');
}

async function importPlaywrightFromFile(entryPath) {
  const mod = await import(pathToFileURL(entryPath).href);
  return mod.default?.chromium ? mod.default : mod;
}

/**
 * Resolves the Playwright ESM module without requiring Playwright in package.json.
 * Search order:
 * 1. process.env.PLAYWRIGHT_PATH
 * 2. import.meta.resolve('playwright') (+ local node_modules)
 * 3. Global npm root -g (<npmRoot>/playwright/index.mjs)
 * 4. %LOCALAPPDATA%\npm-cache\_npx\*\node_modules\playwright\index.mjs (sorted deterministically)
 * 5. Sibling ../metrys-e2e-suite/node_modules/playwright/index.mjs
 */
export async function loadPlaywright(options = {}) {
  const rootDir = options.rootDir ? path.resolve(options.rootDir) : DEFAULT_ROOT_DIR;
  const searched = [];

  // 1. Explicit env override
  const envPath = (process.env.PLAYWRIGHT_PATH || '').trim();
  if (envPath) {
    const resolvedEnv = path.resolve(envPath);
    const entry =
      fs.existsSync(resolvedEnv) && fs.statSync(resolvedEnv).isDirectory()
        ? path.join(resolvedEnv, 'index.mjs')
        : resolvedEnv;
    searched.push(`PLAYWRIGHT_PATH=${entry}`);
    if (!fs.existsSync(entry)) {
      throw new Error(`PLAYWRIGHT_PATH points to missing file: ${entry}`);
    }
    return await importPlaywrightFromFile(entry);
  }

  // 2. import.meta.resolve('playwright')
  try {
    const resolved = import.meta.resolve('playwright');
    if (resolved) {
      searched.push(`import.meta.resolve(${resolved})`);
      const mod = await import(resolved);
      return mod.default?.chromium ? mod.default : mod;
    }
  } catch {
    searched.push('import.meta.resolve(playwright) [not found]');
  }

  const localEntry = path.join(rootDir, 'node_modules', 'playwright', 'index.mjs');
  searched.push(localEntry);
  if (fs.existsSync(localEntry)) {
    return await importPlaywrightFromFile(localEntry);
  }

  // 3. Global npm root -g
  try {
    const npmRoot = execSync('npm root -g', {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      windowsHide: true,
    }).trim();
    if (npmRoot) {
      const globalEntry = path.join(npmRoot, 'playwright', 'index.mjs');
      searched.push(globalEntry);
      if (fs.existsSync(globalEntry)) {
        return await importPlaywrightFromFile(globalEntry);
      }
    }
  } catch {
    searched.push('npm root -g [unavailable]');
  }

  // 4. %LOCALAPPDATA%\npm-cache\_npx\*\node_modules\playwright\index.mjs
  const npxCacheDir = path.join(getLocalAppDataDir(), 'npm-cache', '_npx');
  if (fs.existsSync(npxCacheDir)) {
    const cacheDirs = fs
      .readdirSync(npxCacheDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b));

    for (const dirName of cacheDirs) {
      const candidate = path.join(npxCacheDir, dirName, 'node_modules', 'playwright', 'index.mjs');
      searched.push(candidate);
      if (fs.existsSync(candidate)) {
        return await importPlaywrightFromFile(candidate);
      }
    }
  }

  // 5. Sibling ../metrys-e2e-suite/node_modules/playwright/index.mjs
  const siblingEntry = path.resolve(rootDir, '../metrys-e2e-suite/node_modules/playwright/index.mjs');
  searched.push(siblingEntry);
  if (fs.existsSync(siblingEntry)) {
    return await importPlaywrightFromFile(siblingEntry);
  }

  throw new Error(`Unable to locate Playwright ESM module. Searched:\n- ${searched.join('\n- ')}`);
}

/**
 * Resolves a Chromium or headless-shell executable path.
 */
export function resolveChromiumExecutable(playwrightModule) {
  // 1. Explicit env override
  const envExe = (process.env.PLAYWRIGHT_EXECUTABLE_PATH || '').trim();
  if (envExe) {
    if (!fs.existsSync(envExe)) {
      throw new Error(`PLAYWRIGHT_EXECUTABLE_PATH does not exist: ${envExe}`);
    }
    return envExe;
  }

  // 2. Playwright's default executablePath()
  try {
    const defaultExe = playwrightModule?.chromium?.executablePath?.();
    if (defaultExe && fs.existsSync(defaultExe)) {
      return defaultExe;
    }
  } catch {
    // Fall through to manual browser scan
  }

  // 3. Scan %LOCALAPPDATA%\ms-playwright\ (or PLAYWRIGHT_BROWSERS_PATH)
  const browsersDir =
    (process.env.PLAYWRIGHT_BROWSERS_PATH || '').trim() ||
    path.join(getLocalAppDataDir(), 'ms-playwright');

  if (fs.existsSync(browsersDir)) {
    const dirs = fs
      .readdirSync(browsersDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));

    // Prefer chromium_headless_shell-* first
    for (const dirName of dirs) {
      if (!dirName.startsWith('chromium_headless_shell-')) continue;
      const candidates = [
        path.join(browsersDir, dirName, 'chrome-headless-shell-win64', 'chrome-headless-shell.exe'),
        path.join(browsersDir, dirName, 'chrome-win', 'headless_shell.exe'),
        path.join(browsersDir, dirName, 'chrome-headless-shell-linux', 'chrome-headless-shell'),
      ];
      for (const candidate of candidates) {
        if (fs.existsSync(candidate)) {
          return candidate;
        }
      }
    }

    // Then chromium-*
    for (const dirName of dirs) {
      if (!dirName.startsWith('chromium-')) continue;
      const candidates = [
        path.join(browsersDir, dirName, 'chrome-win64', 'chrome.exe'),
        path.join(browsersDir, dirName, 'chrome-win', 'chrome.exe'),
        path.join(browsersDir, dirName, 'chrome-linux', 'chrome'),
      ];
      for (const candidate of candidates) {
        if (fs.existsSync(candidate)) {
          return candidate;
        }
      }
    }
  }

  // 4. Fallback to system Chrome or Edge
  const systemCandidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const candidate of systemCandidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  throw new Error(
    `Unable to locate Chromium executable (checked PLAYWRIGHT_EXECUTABLE_PATH, playwright.chromium.executablePath(), ${browsersDir}, and system Chrome/Edge).`
  );
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      if (!address || typeof address === 'string') {
        server.close(() => reject(new Error('Failed to allocate free TCP port')));
        return;
      }
      const allocatedPort = address.port;
      server.close((err) => {
        if (err) reject(err);
        else resolve(allocatedPort);
      });
    });
  });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Spawns Vite preview directly via node.exe (avoiding npm.cmd orphan processes on Windows),
 * polls until HTTP 200, and returns { baseUrl, port, close() }.
 */
export async function startPreviewServer(options = {}) {
  const rootDir = options.rootDir ? path.resolve(options.rootDir) : DEFAULT_ROOT_DIR;
  const viteBin = path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js');
  if (!fs.existsSync(viteBin)) {
    throw new Error(`Vite CLI not found at ${viteBin}`);
  }
  const distIndex = path.join(rootDir, 'dist', 'index.html');
  if (!fs.existsSync(distIndex)) {
    throw new Error(`Built dist/index.html not found at ${distIndex}. Run npm run build first.`);
  }

  const port = options.port ?? (await getFreePort());
  const baseUrl = `http://127.0.0.1:${port}`;
  const logs = [];

  const child = spawn(
    process.execPath,
    [viteBin, 'preview', '--port', String(port), '--strictPort', '--host', '127.0.0.1'],
    {
      cwd: rootDir,
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    }
  );

  let exited = false;
  let exitCode = null;
  child.stdout?.on('data', (chunk) => {
    logs.push(chunk.toString('utf8'));
    if (logs.length > 50) logs.shift();
  });
  child.stderr?.on('data', (chunk) => {
    logs.push(chunk.toString('utf8'));
    if (logs.length > 50) logs.shift();
  });
  child.on('exit', (code) => {
    exited = true;
    exitCode = code;
  });

  const close = async () => {
    if (exited) return;
    await new Promise((resolve) => {
      let settled = false;
      const done = () => {
        if (!settled) {
          settled = true;
          resolve();
        }
      };

      child.once('exit', done);
      try {
        child.kill('SIGTERM');
      } catch {
        done();
      }

      setTimeout(() => {
        if (!exited) {
          try {
            if (process.platform === 'win32' && child.pid) {
              execFileSync('taskkill', ['/pid', String(child.pid), '/t', '/f'], {
                stdio: 'ignore',
                windowsHide: true,
              });
            } else {
              child.kill('SIGKILL');
            }
          } catch {
            // Process may have exited right before force-kill
          }
        }
        setTimeout(done, 200);
      }, 2000);
    });
  };

  const deadline = Date.now() + 15000;
  let lastError = '';
  while (Date.now() < deadline) {
    if (exited) {
      throw new Error(
        `Vite preview server exited early (code=${exitCode}) on ${baseUrl}.\nLogs:\n${logs.join('')}`
      );
    }
    try {
      const response = await fetch(`${baseUrl}/`, {
        signal: AbortSignal.timeout(1500),
      });
      if (response.status === 200) {
        return { baseUrl, port, close };
      }
      lastError = `HTTP ${response.status}`;
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
    }
    await sleep(150);
  }

  await close();
  throw new Error(
    `Timed out waiting for Vite preview server at ${baseUrl} (${lastError}).\nLogs:\n${logs.join('')}`
  );
}
