# Governança Contínua & Escala Externa — Fase 4 (METRYS Tecnologia)

Este diretório consolida os artefatos internos de execução e medição contínua da **Fase 4** (fora da pasta `public/`, não indexados pelo site):

- [matriz-20-prompts-geo.md](./matriz-20-prompts-geo.md): Auditoria mensal padronizada com **20 prompts BoFu/MoFu B2B em PT-BR** (5 por pilar) nos 4 motores de IA (**ChatGPT Search**, **Perplexity AI**, **Gemini AI Overviews** e **Claude Search**).
- [digital-pr-pautas.md](./digital-pr-pautas.md): **6 pautas técnicas prontas** para envio a veículos de tecnologia e negócios no Brasil (*Baguete, IT Forum, TI Inside, Startups.com.br, Portal ERP, E-Commerce Brasil*).
- [diretorios-e-sameas-checklist.md](./diretorios-e-sameas-checklist.md): Checklist de diretórios de ecossistema (*Omie, Bling, RD Station, n8n*) e perfis oficiais para alimentação futura de `sameAs` (mantendo `sameAs: []` no código até retorno `HTTP 200` real).

## Cadência Operacional Fixa
1. **Semanal:** Publicação de novos guias técnicos em `src/content/blog/` + validação automática via `.github/workflows/seo-geo-healthcheck.yml` + disparo automático de **IndexNow** no deploy de produção (`.github/workflows/indexnow-on-deploy.yml`).
2. **Quinzenal:** Revisão no **Google Search Console** (Cobertura, Sitemaps, CWV) e **Bing Webmaster Tools** (IndexNow logs, impressões, cliques) + checagem de conformidade LGPD/ANATEL e Tier B CDC/CONAR.
3. **Mensal:** Execução completa da **Matriz de 20 Prompts** nos 4 motores de IA e cruzamento com leads atribuídos em `crm_leads` (Supabase) e Kanban CRM.
