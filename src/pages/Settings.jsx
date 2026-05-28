import { CheckCircle2, Database, ExternalLink, ShieldAlert } from 'lucide-react'
import { isDemoMode } from '../lib/supabase'

export function Settings() {
  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <p className="eyebrow">Deploy e dados</p>
          <h1>Configuracoes</h1>
        </div>
      </header>

      <section className="content-grid">
        <article className="panel">
          <h2><Database size={18} /> Supabase</h2>
          <p>Status atual: <strong>{isDemoMode ? 'modo demo/local' : 'variaveis configuradas'}</strong></p>
          <div className="code-block">
            <code>VITE_SUPABASE_URL</code>
            <code>VITE_SUPABASE_ANON_KEY</code>
          </div>
          <p>Execute `supabase/schema.sql` no SQL Editor do Supabase e importe a planilha convertida para CSV na tabela `freight_records`.</p>
        </article>

        <article className="panel">
          <h2><ExternalLink size={18} /> Deploy recomendado</h2>
          <ol className="steps">
            <li>Criar projeto gratuito no Supabase.</li>
            <li>Rodar o schema SQL.</li>
            <li>Converter a aba BD da planilha para CSV e importar.</li>
            <li>Publicar o frontend na Vercel com as variaveis de ambiente.</li>
          </ol>
        </article>

        <article className="panel">
          <h2><ShieldAlert size={18} /> Segurança</h2>
          <p>O login atual e demo. Para liberar uso amplo com dados reais, a proxima etapa deve ativar Supabase Auth e politicas RLS.</p>
        </article>

        <article className="panel">
          <h2><CheckCircle2 size={18} /> Power BI</h2>
          <p>O Power BI deve conectar ao banco Supabase depois da carga inicial. A tabela principal foi modelada para leitura direta dos relatorios.</p>
        </article>
      </section>
    </div>
  )
}
