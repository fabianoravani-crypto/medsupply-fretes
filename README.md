# MedSupply Fretes

Painel React/Vite para conferencia de fretes, auditoria de cobrancas de CTEs, acompanhamento de SLA e simulacao de integracao com Supabase e Power BI.

## Funcionalidades

- Dashboard com KPIs de gasto total, divergencias financeiras, conformidade e atrasos de SLA.
- CRUD local de registros de frete com calculo automatico de diferenca e status.
- Filtros por CTE, destinatario, transportadora, conformidade e SLA.
- Simulacao de importacao historica via CSV.
- Controle de permissao por perfil: leitor, editor e administrador.
- Tela de configuracao para URL Supabase e link de embed Power BI.
- Persistencia local via `localStorage` para uso em modo demo.

## Requisitos

- Node.js instalado.
- Dependencias instaladas com `npm install`.

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Desenvolvimento

Para iniciar o app localmente:

```bash
npm run dev
```

O Vite normalmente abre em:

```text
http://127.0.0.1:5173
```

## Supabase

O arquivo `src/lib/supabase.js` le as variaveis:

```text
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
```

Sem essas variaveis, o app continua em modo demo.
