# Checklist de Diretórios de Ecossistema, Marca & `sameAs` (Fase 4)

> **Regra obrigatória de código:** Manter `ENTITY_CONFIG.socials` (`sameAs: []`) vazio em `src/config/entity.ts` até que cada URL abaixo seja criada com dados reais da METRYS Tecnologia e retorne `HTTP 200 OK`.

## 1. Portão Jurídico & Dados da Entidade
- [ ] **Pesquisa e Protocolo de Marca (Classes Nice 9, 35 e 42):** checar anterioridade (`METRYS`, `METRY`, `METRIES`) contra colisão com `metry.cc` / `metries.com.br` e protocolar pedido oficial; ao obter o número oficial, publicar na página `/sobre`.
- [ ] **Dados Corporativos Completos (opcional / quando aplicável):** Razão Social, CNPJ e Cidade/UF em `src/config/entity.ts`, `/sobre`, `/privacidade`, `/termos` e JSON-LD.

## 2. Perfis Oficiais Prioritários (Para habilitar `sameAs` e Knowledge Graph)
- [ ] **LinkedIn Company Page** (`METRYS Tecnologia`) com site `https://metrys.com.br`, descrição dos 4 pilares e vínculo com os fundadores/engenheiros *(impacto alto no Bing e ChatGPT Search)*.
- [ ] **Google Business Profile (GBP)** como *Service Area Business* (Brasil) ou endereço comercial, categoria *"Empresa de software"*, WhatsApp `+55 (71) 99170-2563` e link `https://metrys.com.br` *(impacto alto no Google Brasil e Gemini)*.
- [ ] **YouTube (`@metrys_tecnologia`)**: 6 vídeos curtos de demonstração (CRM, IA WhatsApp/Voz, TOTVS/Omie, Sob Medida, LGPD) com transcrição em PT-BR + futura adição de `VideoObject`.
- [ ] **GitHub Organization (`metrys-tecnologia`)**: 2–3 repositórios utilitários abertos (ex.: blueprint de webhook HMAC/LGPD, conector n8n, guia RAG Zero-Data-Leak) apontando para `https://metrys.com.br`.

## 3. Diretórios B2B & Avaliações Verificadas
- [ ] **B2B Stack** (`b2bstack.com.br`): cadastrar **METRYS CRM** e **METRYS AI** e solicitar avaliações reais de clientes.
- [ ] **G2** e **Capterra Brasil**: cadastrar fichas em PT-BR/EN; após 10+ avaliações verificadas, avaliar habilitação de `aggregateRating` no Schema.
- [ ] **Crunchbase** & **Reclame Aqui** *(preventivo)*: consolidar desambiguação da marca nacional e internacional.

## 4. Diretórios de Ecossistema (Integradores & Parceiros)
- [ ] **Omie Store / Parceiros Integradores:** listar conector METRYS Automações (`https://metrys.com.br/integracoes/whatsapp-omie-bling`).
- [ ] **Bling Marketplace / Integradores:** listar integração WhatsApp + CRM + NF-e (`https://metrys.com.br/integracoes/whatsapp-omie-bling`).
- [ ] **RD Station App Store / Parceiros:** listar integração de atribuição e CRM (`https://metrys.com.br/integracoes/sap-hubspot-rd-station`).
- [ ] **Comunidade n8n PT-BR & Templates:** publicar templates de fluxo com webhook assinado + DLQ apontando para `https://metrys.com.br/integracoes/whatsapp-totvs-protheus`.
