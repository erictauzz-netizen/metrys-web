import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';

import leadHandler from '../api/lead.js';
import healthHandler from '../api/health.js';

const ENV_KEYS = [
  'METRYS_CRM_WEBHOOK_URL',
  'SUPABASE_URL',
  'SUPABASE_SERVICE_ROLE_KEY',
  'METRYS_WEBHOOK_TOKEN',
  'HEALTH_CHECK_SECRET',
  'KANBAN_CRM_WEBHOOK_URL',
];

function createMockReq({ method = 'POST', headers = {}, body = {} } = {}) {
  const normalizedHeaders = {};
  for (const [k, v] of Object.entries(headers)) {
    normalizedHeaders[k.toLowerCase()] = v;
  }
  return {
    method,
    headers: normalizedHeaders,
    body,
  };
}

function createMockRes() {
  const headerStore = new Map();
  const res = {
    statusCode: 200,
    body: undefined,
    rawEnded: false,
    setHeader(name, value) {
      headerStore.set(String(name).toLowerCase(), value);
      return res;
    },
    getHeader(name) {
      return headerStore.get(String(name).toLowerCase());
    },
    getHeadersObject() {
      return Object.fromEntries(headerStore.entries());
    },
    status(code) {
      res.statusCode = code;
      return res;
    },
    json(payload) {
      res.body = payload;
      res.rawEnded = true;
      return res;
    },
    end(chunk) {
      if (chunk !== undefined) {
        res.body = chunk;
      }
      res.rawEnded = true;
      return res;
    },
  };
  return res;
}

function createJsonResponse(status, data) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function installFetchStub(responder) {
  const calls = [];
  globalThis.fetch = async (url, init = {}) => {
    const parsedBody =
      typeof init.body === 'string'
        ? (() => {
            try {
              return JSON.parse(init.body);
            } catch {
              return init.body;
            }
          })()
        : init.body;
    const callRecord = {
      url: String(url),
      method: (init.method || 'GET').toUpperCase(),
      headers: init.headers || {},
      rawBody: init.body,
      body: parsedBody,
      hasSignal: Boolean(init.signal),
    };
    calls.push(callRecord);
    return await responder(callRecord, calls.length);
  };
  return calls;
}

function seedSupabaseEnv(overrides = {}) {
  process.env.SUPABASE_URL = 'https://supabase.stub.local/';
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'stub-service-role-key';
  process.env.METRYS_WEBHOOK_TOKEN = 'stub-webhook-token';
  process.env.KANBAN_CRM_WEBHOOK_URL = 'https://kanban.stub.local/api/v1/leads';
  for (const [key, val] of Object.entries(overrides)) {
    if (val === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = val;
    }
  }
}

describe('api/lead.js & api/health.js (zero external network calls)', () => {
  let savedEnv = {};
  let originalFetch;

  beforeEach(() => {
    originalFetch = globalThis.fetch;
    savedEnv = {};
    for (const key of ENV_KEYS) {
      savedEnv[key] = process.env[key];
      delete process.env[key];
    }
    globalThis.fetch = async (url) => {
      throw new Error(`Unexpected unmocked fetch call to: ${String(url)}`);
    };
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    for (const key of ENV_KEYS) {
      if (savedEnv[key] === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = savedEnv[key];
      }
    }
  });

  describe('CORS & HTTP Methods', () => {
    it('returns 204 for OPTIONS preflight without calling fetch', async () => {
      const fetchCalls = installFetchStub(() => {
        throw new Error('fetch should not be called');
      });
      const req = createMockReq({
        method: 'OPTIONS',
        headers: { origin: 'https://metrys.com.br' },
      });
      const res = createMockRes();

      await leadHandler(req, res);

      assert.equal(res.statusCode, 204);
      assert.equal(res.rawEnded, true);
      assert.equal(res.getHeader('access-control-allow-origin'), 'https://metrys.com.br');
      assert.equal(res.getHeader('access-control-allow-methods'), 'POST, OPTIONS');
      assert.equal(res.getHeader('access-control-allow-headers'), 'Content-Type');
      assert.equal(res.getHeader('vary'), 'Origin');
      assert.equal(fetchCalls.length, 0);
    });

    it('rejects GET and DELETE with 405 method_not_allowed', async () => {
      for (const method of ['GET', 'DELETE']) {
        const req = createMockReq({
          method,
          headers: { origin: 'https://metrys.com.br' },
        });
        const res = createMockRes();

        await leadHandler(req, res);

        assert.equal(res.statusCode, 405);
        assert.deepEqual(res.body, {
          error: 'Method not allowed',
          retryable: false,
          code: 'method_not_allowed',
        });
      }
    });

    it('echoes allowed origins and sets Vary: Origin (including Vercel preview patterns)', async () => {
      const allowedOrigins = [
        'https://metrys.com.br',
        'https://www.metrys.com.br',
        'http://localhost:3003',
        'http://localhost:5173',
        'https://metrys-web-abc123.vercel.app',
        'https://metrys-preview-erictauzz-3946.vercel.app',
      ];

      for (const origin of allowedOrigins) {
        const req = createMockReq({
          method: 'POST',
          headers: { origin },
          body: { website_url_confirm: 'bot' },
        });
        const res = createMockRes();

        await leadHandler(req, res);

        assert.equal(res.statusCode, 200);
        assert.equal(res.getHeader('access-control-allow-origin'), origin);
        assert.equal(res.getHeader('vary'), 'Origin');
      }
    });

    it('defaults Access-Control-Allow-Origin to https://metrys.com.br when Origin is missing/empty', async () => {
      for (const headers of [{}, { origin: '' }, { origin: '   ' }]) {
        const req = createMockReq({
          method: 'POST',
          headers,
          body: { honeypot: 'bot' },
        });
        const res = createMockRes();

        await leadHandler(req, res);

        assert.equal(res.statusCode, 200);
        assert.equal(res.getHeader('access-control-allow-origin'), 'https://metrys.com.br');
      }
    });

    it('rejects disallowed origins with 403 forbidden_origin and omits Access-Control-Allow-Origin', async () => {
      const disallowedOrigins = [
        'https://evil.example.com',
        'https://metrys.com.br.evil.com',
        'https://evil-metrys-web.vercel.app',
      ];

      for (const origin of disallowedOrigins) {
        const req = createMockReq({
          method: 'POST',
          headers: { origin },
          body: { nome: 'Teste', telefone: '71991702563' },
        });
        const res = createMockRes();

        await leadHandler(req, res);

        assert.equal(res.statusCode, 403);
        assert.deepEqual(res.body, {
          error: 'Origin not allowed',
          retryable: false,
          code: 'forbidden_origin',
        });
        assert.equal(res.getHeader('access-control-allow-origin'), undefined);
      }
    });
  });

  describe('Honeypot Discard', () => {
    it('discards requests with non-empty website_url_confirm, _gotcha, or honeypot with 0 fetch calls', async () => {
      const fetchCalls = installFetchStub(() => {
        throw new Error('fetch should never run for honeypots');
      });

      for (const field of ['website_url_confirm', '_gotcha', 'honeypot']) {
        const req = createMockReq({
          method: 'POST',
          headers: { origin: 'https://metrys.com.br' },
          body: {
            nome: 'Bot Spam',
            telefone: '71991702563',
            email: 'bot@spam.test',
            [field]: 'https://spam.example.com',
          },
        });
        const res = createMockRes();

        await leadHandler(req, res);

        assert.equal(res.statusCode, 200);
        assert.deepEqual(res.body, {
          data: {
            lead_id: 'bot_discarded',
            mode: 'discarded',
          },
        });
      }

      assert.equal(fetchCalls.length, 0);
    });

    it('does not treat whitespace-only honeypot values as spam', async () => {
      const req = createMockReq({
        method: 'POST',
        headers: { origin: 'https://metrys.com.br' },
        body: {
          website_url_confirm: '   ',
          empresa: 'Empresa Sem Contato',
        },
      });
      const res = createMockRes();

      await leadHandler(req, res);

      assert.equal(res.statusCode, 400);
      assert.equal(res.body.code, 'validation_error');
    });
  });

  describe('Validation & Body Formats', () => {
    it('returns 400 validation_error (retryable: false) when name, phone, and email are all missing', async () => {
      const req = createMockReq({
        method: 'POST',
        headers: { origin: 'https://metrys.com.br' },
        body: { empresa: 'Acme Ltda', mensagem: 'Interesse' },
      });
      const res = createMockRes();

      await leadHandler(req, res);

      assert.equal(res.statusCode, 400);
      assert.equal(res.body.code, 'validation_error');
      assert.equal(res.body.retryable, false);
    });

    it('returns 400 invalid_email (retryable: false) for malformed email addresses', async () => {
      for (const badEmail of ['invalido', 'sem@dominio', '@metrys.com.br', 'a b@metrys.com.br']) {
        const req = createMockReq({
          method: 'POST',
          headers: { origin: 'https://metrys.com.br' },
          body: { nome: 'Maria', email: badEmail },
        });
        const res = createMockRes();

        await leadHandler(req, res);

        assert.equal(res.statusCode, 400);
        assert.equal(res.body.code, 'invalid_email');
        assert.equal(res.body.retryable, false);
      }
    });

    it('parses application/json string, application/json Buffer, and application/x-www-form-urlencoded string/Buffer', async () => {
      process.env.METRYS_CRM_WEBHOOK_URL = 'https://forward.stub.local/hook';
      const fetchCalls = installFetchStub(async () =>
        createJsonResponse(200, { data: { lead_id: 'lead-body-format' } })
      );

      const jsonStrReq = createMockReq({
        method: 'POST',
        headers: {
          origin: 'https://metrys.com.br',
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          nome: 'Carlos JSON',
          email: 'CARLOS@EMPRESA.COM.BR',
          landing_page: '/casos',
        }),
      });
      const jsonStrRes = createMockRes();
      await leadHandler(jsonStrReq, jsonStrRes);
      assert.equal(jsonStrRes.statusCode, 200);
      assert.equal(fetchCalls[0].body.nome, 'Carlos JSON');
      assert.equal(fetchCalls[0].body.email, 'carlos@empresa.com.br');

      const jsonBufReq = createMockReq({
        method: 'POST',
        headers: {
          origin: 'https://metrys.com.br',
          'content-type': 'application/json; charset=utf-8',
        },
        body: Buffer.from(JSON.stringify({ nome: 'Buffer JSON', telefone: '71991702563' }), 'utf8'),
      });
      const jsonBufRes = createMockRes();
      await leadHandler(jsonBufReq, jsonBufRes);
      assert.equal(jsonBufRes.statusCode, 200);
      assert.equal(fetchCalls[1].body.nome, 'Buffer JSON');

      const formPayload = new URLSearchParams({
        nome: 'Ana Form',
        telefone: '71991702563',
        email: 'ana@empresa.com.br',
        pillar_interest: 'crm-b2b',
      }).toString();

      const formStrReq = createMockReq({
        method: 'POST',
        headers: {
          origin: 'https://metrys.com.br',
          'content-type': 'application/x-www-form-urlencoded;charset=UTF-8',
        },
        body: formPayload,
      });
      const formStrRes = createMockRes();
      await leadHandler(formStrReq, formStrRes);
      assert.equal(formStrRes.statusCode, 200);
      assert.equal(fetchCalls[2].body.nome, 'Ana Form');
      assert.equal(fetchCalls[2].body.pillar_interest, 'crm-b2b');

      const formBufReq = createMockReq({
        method: 'POST',
        headers: {
          origin: 'https://metrys.com.br',
          'content-type': 'application/x-www-form-urlencoded',
        },
        body: Buffer.from(formPayload, 'utf8'),
      });
      const formBufRes = createMockRes();
      await leadHandler(formBufReq, formBufRes);
      assert.equal(formBufRes.statusCode, 200);
      assert.equal(fetchCalls[3].body.nome, 'Ana Form');
    });
  });

  describe('Primary-Down Fault Injection', () => {
    it('returns 503 simulated_primary_outage with fault_injected: true and 0 fetch calls when secret matches', async () => {
      process.env.HEALTH_CHECK_SECRET = 'super-secret-diag-token';
      seedSupabaseEnv();
      const fetchCalls = installFetchStub(() => {
        throw new Error('fetch should not run during fault injection');
      });

      const req = createMockReq({
        method: 'POST',
        headers: {
          origin: 'https://metrys.com.br',
          'x-metrys-fault-inject': 'primary-down',
          'x-metrys-diagnostic-secret': 'super-secret-diag-token',
        },
        body: {
          nome: 'Teste Fault',
          telefone: '71991702563',
        },
      });
      const res = createMockRes();

      await leadHandler(req, res);

      assert.equal(res.statusCode, 503);
      assert.equal(res.body.retryable, true);
      assert.equal(res.body.code, 'simulated_primary_outage');
      assert.equal(res.body.fault_injected, true);
      assert.equal(fetchCalls.length, 0);
    });

    it('does NOT trigger fault injection when diagnostic secret is wrong or missing', async () => {
      process.env.HEALTH_CHECK_SECRET = 'super-secret-diag-token';

      for (const secretHeader of [undefined, '', 'wrong-secret', 'super-secret-diag-tokex']) {
        const headers = {
          origin: 'https://metrys.com.br',
          'x-metrys-fault-inject': 'primary-down',
        };
        if (secretHeader !== undefined) {
          headers['x-metrys-diagnostic-secret'] = secretHeader;
        }
        const req = createMockReq({
          method: 'POST',
          headers,
          body: { nome: 'Teste Sem Segredo', telefone: '71991702563' },
        });
        const res = createMockRes();

        await leadHandler(req, res);

        assert.equal(res.statusCode, 503);
        assert.equal(res.body.code, 'missing_env');
        assert.equal(res.body.fault_injected, undefined);
      }
    });
  });

  describe('Forward Mode (METRYS_CRM_WEBHOOK_URL)', () => {
    it('forwards full attribution and UTMs and returns 200 primary response', async () => {
      process.env.METRYS_CRM_WEBHOOK_URL = 'https://forward.stub.local/api/lead';
      const fetchCalls = installFetchStub(async () =>
        createJsonResponse(200, { data: { lead_id: 'fwd-lead-901' } })
      );

      const req = createMockReq({
        method: 'POST',
        headers: { origin: 'https://metrys.com.br' },
        body: {
          nome: 'João Silva',
          telefone: '71991702563',
          email: 'joao@empresa.com.br',
          empresa: 'Construtora Silva',
          mensagem: 'Quero integrar ERP',
          landing_page: '/solucoes/automacoes-integracoes-erp',
          initial_referrer: 'https://google.com',
          pillar_interest: 'automacoes-erp',
          external_id: 'ext-fwd-001',
          utm_source: 'google',
          utm_medium: 'cpc',
          utm_campaign: 'fase2',
          utm_term: 'erp',
          utm_content: 'hero',
        },
      });
      const res = createMockRes();

      await leadHandler(req, res);

      assert.equal(res.statusCode, 200);
      assert.deepEqual(res.body, {
        data: {
          lead_id: 'fwd-lead-901',
          mode: 'primary',
        },
      });
      assert.equal(fetchCalls.length, 1);
      assert.equal(fetchCalls[0].url, 'https://forward.stub.local/api/lead');
      assert.equal(fetchCalls[0].method, 'POST');
      assert.equal(fetchCalls[0].body.external_id, 'ext-fwd-001');
      assert.equal(fetchCalls[0].body.landing_page, '/solucoes/automacoes-integracoes-erp');
      assert.equal(fetchCalls[0].body.initial_referrer, 'https://google.com');
      assert.equal(fetchCalls[0].body.pillar_interest, 'automacoes-erp');
      assert.equal(fetchCalls[0].body.utm_source, 'google');
      assert.equal(fetchCalls[0].body.utm_medium, 'cpc');
      assert.equal(fetchCalls[0].body.utm_campaign, 'fase2');
      assert.equal(fetchCalls[0].body.utm_term, 'erp');
      assert.equal(fetchCalls[0].body.utm_content, 'hero');
      assert.match(fetchCalls[0].body.mensagem, /\[Interesse: automacoes-erp\]/);
      assert.match(fetchCalls[0].body.mensagem, /\[Página: \/solucoes\/automacoes-integracoes-erp\]/);
      assert.match(fetchCalls[0].body.mensagem, /\[Referrer: https:\/\/google\.com\]/);
    });

    it('retries on upstream 5xx and returns 503 retryable: true', async () => {
      process.env.METRYS_CRM_WEBHOOK_URL = 'https://forward.stub.local/api/lead';
      const fetchCalls = installFetchStub(async () =>
        createJsonResponse(502, { error: 'Bad Gateway' })
      );

      const req = createMockReq({
        method: 'POST',
        headers: { origin: 'https://metrys.com.br' },
        body: { nome: 'Erro Forward', telefone: '71991702563' },
      });
      const res = createMockRes();

      await leadHandler(req, res);

      assert.equal(fetchCalls.length, 3);
      assert.equal(res.statusCode, 503);
      assert.equal(res.body.code, 'upstream_5xx');
      assert.equal(res.body.retryable, true);
    });
  });

  describe('Supabase Mode, Attribution & Resilience', () => {
    it('executes full Supabase sequence with E.164 phone formatting, attribution propagation, telemetry, and Kanban sync', async () => {
      seedSupabaseEnv({ KANBAN_CRM_WEBHOOK_URL: undefined });
      const fetchCalls = installFetchStub(async (call) => {
        if (call.url.includes('/rest/v1/webhook_sources?') && call.method === 'GET') {
          return createJsonResponse(200, [
            {
              id: 'src-1',
              name: 'Site Oficial',
              organization_id: 'org-1',
              default_pipeline_id: 'pipe-1',
              default_stage_id: 'stage-1',
            },
          ]);
        }
        if (call.url.includes('/rest/v1/contacts?') && call.method === 'GET') {
          return createJsonResponse(200, []);
        }
        if (call.url.endsWith('/rest/v1/contacts') && call.method === 'POST') {
          return createJsonResponse(201, [{ id: 'contact-101' }]);
        }
        if (call.url.endsWith('/rest/v1/crm_leads') && call.method === 'POST') {
          return createJsonResponse(201, [{ id: 'lead-501' }]);
        }
        if (call.url.endsWith('/rest/v1/webhook_lead_captures') && call.method === 'POST') {
          return createJsonResponse(201, [{ id: 'cap-1' }]);
        }
        if (call.url.includes('/rest/v1/webhook_sources?id=eq.src-1') && call.method === 'PATCH') {
          return createJsonResponse(200, [{ id: 'src-1' }]);
        }
        if (call.url === 'https://novo-crm-vercel.vercel.app/api/api/v1/leads' && call.method === 'POST') {
          return createJsonResponse(200, { ok: true });
        }
        throw new Error(`Unexpected fetch URL in test: ${call.method} ${call.url}`);
      });

      const req = createMockReq({
        method: 'POST',
        headers: {
          origin: 'https://metrys.com.br',
          'user-agent': 'MetrysTestSuite/1.0',
        },
        body: {
          nome: 'Fernanda Costa',
          telefone: '(71) 9170-2563',
          email: 'Fernanda@Clinica.com.br',
          empresa: 'Clínica Vida',
          mensagem: 'Precisamos de agente WhatsApp e voz',
          landing_page: '/blog/agentes-ia-voz-whatsapp-atendimento-b2b',
          initial_referrer: 'https://www.google.com/',
          pillar_interest: 'agentes-ia-whatsapp-voz',
          external_id: 'ext-sb-001',
          utm_source: 'linkedin',
          utm_medium: 'organic',
          utm_campaign: 'geo-fase2',
          utm_term: 'voz-ia',
          utm_content: 'artigo-7',
        },
      });
      const res = createMockRes();

      await leadHandler(req, res);

      assert.equal(res.statusCode, 200);
      assert.deepEqual(res.body, {
        data: {
          lead_id: 'lead-501',
          mode: 'primary',
        },
      });
      assert.equal(fetchCalls.length, 7);

      const contactGet = fetchCalls[1];
      assert.match(contactGet.url, /phone_number=eq\.%2B5571991702563/);

      const contactPost = fetchCalls[2];
      assert.equal(contactPost.body.phone_number, '+5571991702563');
      assert.equal(contactPost.body.email, 'fernanda@clinica.com.br');

      const leadPost = fetchCalls[3];
      assert.equal(leadPost.body.external_id, 'ext-sb-001');
      assert.equal(leadPost.body.contact_id, 'contact-101');
      assert.equal(leadPost.body.source_metadata.landing_page, '/blog/agentes-ia-voz-whatsapp-atendimento-b2b');
      assert.equal(leadPost.body.source_metadata.initial_referrer, 'https://www.google.com/');
      assert.equal(leadPost.body.source_metadata.pillar_interest, 'agentes-ia-whatsapp-voz');
      assert.equal(leadPost.body.source_metadata.utm_source, 'linkedin');
      assert.equal(leadPost.body.source_metadata.utm_content, 'artigo-7');
      assert.equal(leadPost.body.custom_fields.empresa, 'Clínica Vida');
      assert.equal(leadPost.body.custom_fields.landing_page, '/blog/agentes-ia-voz-whatsapp-atendimento-b2b');

      const capturePost = fetchCalls[4];
      assert.equal(capturePost.body.lead_id, 'lead-501');
      assert.equal(capturePost.body.captured_phone, '+5571991702563');
      assert.equal(capturePost.body.utm.utm_campaign, 'geo-fase2');

      const kanbanPost = fetchCalls[6];
      assert.equal(kanbanPost.url, 'https://novo-crm-vercel.vercel.app/api/api/v1/leads');
      assert.equal(kanbanPost.body.phone, '+5571991702563');
      assert.equal(kanbanPost.body.landing_page, '/blog/agentes-ia-voz-whatsapp-atendimento-b2b');
      assert.equal(kanbanPost.body.pillar_interest, 'agentes-ia-whatsapp-voz');
      assert.equal(kanbanPost.body.utm_term, 'voz-ia');
    });

    it('normalizes 10-digit landline and 13-digit BR phone numbers to E.164', async () => {
      seedSupabaseEnv();
      const recordedPhones = [];
      installFetchStub(async (call) => {
        if (call.url.includes('/rest/v1/webhook_sources?') && call.method === 'GET') {
          return createJsonResponse(200, [
            { id: 'src-1', organization_id: 'org-1', default_pipeline_id: 'p-1', default_stage_id: 's-1' },
          ]);
        }
        if (call.url.includes('/rest/v1/contacts?') && call.method === 'GET') {
          return createJsonResponse(200, []);
        }
        if (call.url.endsWith('/rest/v1/contacts') && call.method === 'POST') {
          recordedPhones.push(call.body.phone_number);
          return createJsonResponse(201, [{ id: 'c-1' }]);
        }
        if (call.url.endsWith('/rest/v1/crm_leads') && call.method === 'POST') {
          return createJsonResponse(201, [{ id: 'l-1' }]);
        }
        return createJsonResponse(200, {});
      });

      for (const rawPhone of ['(71) 3333-4444', '5511988887777', '+5521999998888']) {
        const req = createMockReq({
          method: 'POST',
          headers: { origin: 'https://metrys.com.br' },
          body: { nome: 'Telefone Teste', telefone: rawPhone },
        });
        const res = createMockRes();
        await leadHandler(req, res);
        assert.equal(res.statusCode, 200);
      }

      assert.deepEqual(recordedPhones, ['+557133334444', '+5511988887777', '+5521999998888']);
    });

    it('handles 409 idempotency on crm_leads by fetching existing lead by external_id and returning 200', async () => {
      seedSupabaseEnv();
      const fetchCalls = installFetchStub(async (call) => {
        if (call.url.includes('/rest/v1/webhook_sources?') && call.method === 'GET') {
          return createJsonResponse(200, [
            { id: 'src-1', organization_id: 'org-1', default_pipeline_id: 'p-1', default_stage_id: 's-1' },
          ]);
        }
        if (call.url.includes('/rest/v1/contacts?') && call.method === 'GET') {
          return createJsonResponse(200, [{ id: 'contact-existing' }]);
        }
        if (call.url.endsWith('/rest/v1/crm_leads') && call.method === 'POST') {
          return createJsonResponse(409, { message: 'duplicate external_id' });
        }
        if (call.url.includes('/rest/v1/crm_leads?') && call.method === 'GET') {
          return createJsonResponse(200, [{ id: 'lead-idempotent-777' }]);
        }
        return createJsonResponse(200, {});
      });

      const req = createMockReq({
        method: 'POST',
        headers: { origin: 'https://metrys.com.br' },
        body: {
          nome: 'Reenvio Idempotente',
          telefone: '71991702563',
          external_id: 'dup-ext-777',
        },
      });
      const res = createMockRes();

      await leadHandler(req, res);

      assert.equal(res.statusCode, 200);
      assert.deepEqual(res.body, {
        data: {
          lead_id: 'lead-idempotent-777',
          mode: 'primary',
        },
      });
      const lookupCall = fetchCalls.find(
        (c) => c.method === 'GET' && c.url.includes('/rest/v1/crm_leads?')
      );
      assert.ok(lookupCall, 'Expected GET lookup on crm_leads after 409 conflict');
      assert.match(lookupCall.url, /external_id=eq\.dup-ext-777/);
    });

    it('recovers from 409 conflict on contacts creation by re-querying contact', async () => {
      seedSupabaseEnv();
      let contactGetCount = 0;
      installFetchStub(async (call) => {
        if (call.url.includes('/rest/v1/webhook_sources?') && call.method === 'GET') {
          return createJsonResponse(200, [
            { id: 'src-1', organization_id: 'org-1', default_pipeline_id: 'p-1', default_stage_id: 's-1' },
          ]);
        }
        if (call.url.includes('/rest/v1/contacts?') && call.method === 'GET') {
          contactGetCount += 1;
          return createJsonResponse(200, contactGetCount === 1 ? [] : [{ id: 'contact-race-1' }]);
        }
        if (call.url.endsWith('/rest/v1/contacts') && call.method === 'POST') {
          return createJsonResponse(409, { message: 'duplicate phone' });
        }
        if (call.url.endsWith('/rest/v1/crm_leads') && call.method === 'POST') {
          assert.equal(call.body.contact_id, 'contact-race-1');
          return createJsonResponse(201, [{ id: 'lead-after-contact-409' }]);
        }
        return createJsonResponse(200, {});
      });

      const req = createMockReq({
        method: 'POST',
        headers: { origin: 'https://metrys.com.br' },
        body: { nome: 'Race Contact', telefone: '71991702563' },
      });
      const res = createMockRes();

      await leadHandler(req, res);

      assert.equal(res.statusCode, 200);
      assert.equal(res.body.data.lead_id, 'lead-after-contact-409');
      assert.equal(contactGetCount, 2);
    });

    it('still returns 200 when non-blocking telemetry and Kanban webhook fail', async () => {
      seedSupabaseEnv();
      installFetchStub(async (call) => {
        if (call.url.includes('/rest/v1/webhook_sources?') && call.method === 'GET') {
          return createJsonResponse(200, [
            { id: 'src-1', organization_id: 'org-1', default_pipeline_id: 'p-1', default_stage_id: 's-1' },
          ]);
        }
        if (call.url.includes('/rest/v1/contacts?') && call.method === 'GET') {
          return createJsonResponse(200, [{ id: 'contact-1' }]);
        }
        if (call.url.endsWith('/rest/v1/crm_leads') && call.method === 'POST') {
          return createJsonResponse(201, [{ id: 'lead-resilient-200' }]);
        }
        if (call.url.endsWith('/rest/v1/webhook_lead_captures')) {
          throw new Error('Telemetry network failure');
        }
        if (call.url.includes('/rest/v1/webhook_sources?id=eq.src-1') && call.method === 'PATCH') {
          return createJsonResponse(500, { error: 'PATCH error' });
        }
        if (call.url.includes('kanban.stub.local')) {
          const timeoutErr = new Error('The operation was aborted due to timeout');
          timeoutErr.name = 'TimeoutError';
          throw timeoutErr;
        }
        throw new Error(`Unexpected call: ${call.method} ${call.url}`);
      });

      const req = createMockReq({
        method: 'POST',
        headers: { origin: 'https://metrys.com.br' },
        body: { nome: 'Resiliente', telefone: '71991702563' },
      });
      const res = createMockRes();

      await leadHandler(req, res);

      assert.equal(res.statusCode, 200);
      assert.deepEqual(res.body, {
        data: {
          lead_id: 'lead-resilient-200',
          mode: 'primary',
        },
      });
    });

    it('returns 503 missing_env (retryable: true) when Supabase env vars are missing', async () => {
      const req = createMockReq({
        method: 'POST',
        headers: { origin: 'https://metrys.com.br' },
        body: { nome: 'Sem Env', telefone: '71991702563' },
      });
      const res = createMockRes();

      await leadHandler(req, res);

      assert.equal(res.statusCode, 503);
      assert.equal(res.body.code, 'missing_env');
      assert.equal(res.body.retryable, true);
    });

    it('returns 503 missing_active_source (retryable: true) when webhook_sources returns empty array', async () => {
      seedSupabaseEnv();
      installFetchStub(async () => createJsonResponse(200, []));

      const req = createMockReq({
        method: 'POST',
        headers: { origin: 'https://metrys.com.br' },
        body: { nome: 'Sem Fonte', telefone: '71991702563' },
      });
      const res = createMockRes();

      await leadHandler(req, res);

      assert.equal(res.statusCode, 503);
      assert.equal(res.body.code, 'missing_active_source');
      assert.equal(res.body.retryable, true);
    });

    it('returns 503 auth_error (retryable: true) on 401/403 from Supabase', async () => {
      seedSupabaseEnv();
      for (const status of [401, 403]) {
        const fetchCalls = installFetchStub(async () =>
          createJsonResponse(status, { message: 'Invalid JWT' })
        );
        const req = createMockReq({
          method: 'POST',
          headers: { origin: 'https://metrys.com.br' },
          body: { nome: 'Auth Fail', telefone: '71991702563' },
        });
        const res = createMockRes();

        await leadHandler(req, res);

        assert.equal(res.statusCode, 503);
        assert.equal(res.body.code, 'auth_error');
        assert.equal(res.body.retryable, true);
        assert.equal(fetchCalls.length, 1);
      }
    });

    it('retries 3 times and returns 503 rate_limited on 429 and upstream_5xx on 500', async () => {
      seedSupabaseEnv();
      for (const scenario of [
        { status: 429, expectedCode: 'rate_limited' },
        { status: 500, expectedCode: 'upstream_5xx' },
      ]) {
        const fetchCalls = installFetchStub(async () =>
          createJsonResponse(scenario.status, { error: 'transient' })
        );
        const req = createMockReq({
          method: 'POST',
          headers: { origin: 'https://metrys.com.br' },
          body: { nome: 'Retry Test', telefone: '71991702563' },
        });
        const res = createMockRes();

        await leadHandler(req, res);

        assert.equal(fetchCalls.length, 3);
        assert.equal(res.statusCode, 503);
        assert.equal(res.body.code, scenario.expectedCode);
        assert.equal(res.body.retryable, true);
      }
    });

    it('retries 3 times and returns 503 timeout or dns_error on network failures', async () => {
      seedSupabaseEnv();

      const timeoutCalls = installFetchStub(async () => {
        const err = new Error('The operation was aborted due to timeout');
        err.name = 'TimeoutError';
        throw err;
      });
      const timeoutRes = createMockRes();
      await leadHandler(
        createMockReq({
          method: 'POST',
          headers: { origin: 'https://metrys.com.br' },
          body: { nome: 'Timeout Test', telefone: '71991702563' },
        }),
        timeoutRes
      );
      assert.equal(timeoutCalls.length, 3);
      assert.equal(timeoutRes.statusCode, 503);
      assert.equal(timeoutRes.body.code, 'timeout');
      assert.equal(timeoutRes.body.retryable, true);

      const dnsCalls = installFetchStub(async () => {
        const err = new Error('fetch failed');
        err.cause = { code: 'ENOTFOUND' };
        throw err;
      });
      const dnsRes = createMockRes();
      await leadHandler(
        createMockReq({
          method: 'POST',
          headers: { origin: 'https://metrys.com.br' },
          body: { nome: 'DNS Test', telefone: '71991702563' },
        }),
        dnsRes
      );
      assert.equal(dnsCalls.length, 3);
      assert.equal(dnsRes.statusCode, 503);
      assert.equal(dnsRes.body.code, 'dns_error');
      assert.equal(dnsRes.body.retryable, true);
    });
  });

  describe('api/health.js', () => {
    it('returns 200 status ok for GET and empty 200 for HEAD when active source exists', async () => {
      seedSupabaseEnv();
      const fetchCalls = installFetchStub(async (call) => {
        assert.match(call.url, /\/rest\/v1\/webhook_sources\?/);
        return createJsonResponse(200, [
          { id: 'src-1', last_received_at: '2026-11-28T15:00:00.000Z' },
        ]);
      });

      const getRes = createMockRes();
      await healthHandler(createMockReq({ method: 'GET' }), getRes);
      assert.equal(getRes.statusCode, 200);
      assert.equal(getRes.getHeader('cache-control'), 'no-store, no-cache, must-revalidate');
      assert.equal(getRes.body.status, 'ok');
      assert.equal(getRes.body.active_source, true);
      assert.equal(getRes.body.last_received_at, '2026-11-28T15:00:00.000Z');
      assert.equal(typeof getRes.body.db_latency_ms, 'number');

      const headRes = createMockRes();
      await healthHandler(createMockReq({ method: 'HEAD' }), headRes);
      assert.equal(headRes.statusCode, 200);
      assert.equal(headRes.rawEnded, true);
      assert.equal(headRes.body, undefined);
      assert.equal(fetchCalls.length, 2);
    });

    it('rejects POST with 405 and Allow: GET, HEAD', async () => {
      const res = createMockRes();
      await healthHandler(createMockReq({ method: 'POST' }), res);

      assert.equal(res.statusCode, 405);
      assert.equal(res.getHeader('allow'), 'GET, HEAD');
      assert.deepEqual(res.body, { status: 'error', error: 'Method not allowed' });
    });

    it('returns 503 missing_env when Supabase credentials are missing', async () => {
      const res = createMockRes();
      await healthHandler(createMockReq({ method: 'GET' }), res);

      assert.equal(res.statusCode, 503);
      assert.equal(res.body.status, 'down');
      assert.equal(res.body.reason, 'missing_env');
    });

    it('returns 503 missing_active_source when webhook_sources returns empty array', async () => {
      seedSupabaseEnv();
      installFetchStub(async () => createJsonResponse(200, []));

      const res = createMockRes();
      await healthHandler(createMockReq({ method: 'GET' }), res);

      assert.equal(res.statusCode, 503);
      assert.equal(res.body.status, 'down');
      assert.equal(res.body.reason, 'missing_active_source');
      assert.equal(res.body.active_source, false);
    });

    it('returns 503 auth_error, upstream_5xx, and timeout on upstream failures', async () => {
      seedSupabaseEnv();
      installFetchStub(async () => createJsonResponse(401, { error: 'Unauthorized' }));

      const resAuth = createMockRes();
      await healthHandler(createMockReq({ method: 'GET' }), resAuth);
      assert.equal(resAuth.statusCode, 503);
      assert.equal(resAuth.body.status, 'down');
      assert.equal(resAuth.body.reason, 'auth_error');

      installFetchStub(async () => createJsonResponse(503, { error: 'unavailable' }));

      const res5xx = createMockRes();
      await healthHandler(createMockReq({ method: 'GET' }), res5xx);
      assert.equal(res5xx.statusCode, 503);
      assert.equal(res5xx.body.status, 'down');
      assert.equal(res5xx.body.reason, 'upstream_5xx');

      installFetchStub(async () => {
        const err = new Error('Timeout');
        err.name = 'TimeoutError';
        throw err;
      });
      const resTimeout = createMockRes();
      await healthHandler(createMockReq({ method: 'GET' }), resTimeout);
      assert.equal(resTimeout.statusCode, 503);
      assert.equal(resTimeout.body.status, 'down');
      assert.equal(resTimeout.body.reason, 'timeout');
    });
  });
});
