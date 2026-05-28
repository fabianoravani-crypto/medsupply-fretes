# Importacao e deploy

## Supabase

1. Crie um projeto gratuito no Supabase.
2. Abra `SQL Editor`.
3. Execute o arquivo `supabase/schema.sql`.
4. Importe `supabase/freight_records_import_clean.csv` na tabela `freight_records`.
5. O CSV limpo corrige valores numericos invalidos vindos da planilha e deixa `NULL` nos campos problemáticos.
6. Se gerar um novo CSV depois, mantenha os nomes de colunas em snake_case conforme `schema.sql`.

## Variaveis do frontend

Copie `.env.example` para `.env.local` e preencha:

```text
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon-publica
```

Sem essas variaveis o app roda em modo demo/local.

## Deploy Vercel

1. Envie o projeto para um repositorio Git.
2. Importe o repositorio na Vercel.
3. Configure as variaveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.
4. Use o build command `npm run build`.
5. Use output directory `dist`.

## Observacao de seguranca

O login atual e demo. Antes de uso amplo com dados reais, implemente Supabase Auth e RLS.

