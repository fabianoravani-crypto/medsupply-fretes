import { AlertTriangle, CheckCircle2, Clock, FileText, Truck } from 'lucide-react'
import { Badge } from '../components/Badge'
import { formatCurrency, formatPercent } from '../utils/formatters'
import { statusTone } from '../utils/status'

export function Dashboard({ records }) {
  const stats = buildStats(records)

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <p className="eyebrow">Indicadores</p>
          <h1>Conferencia de fretes</h1>
        </div>
        <Badge tone="neutral">{records.length.toLocaleString('pt-BR')} registros</Badge>
      </header>

      <section className="metrics-grid">
        <Metric icon={FileText} label="Valor NFe" value={formatCurrency(stats.invoiceValue)} />
        <Metric icon={Truck} label="Valor CTe" value={formatCurrency(stats.cteValue)} />
        <Metric icon={AlertTriangle} label="Diferenca total" tone="danger" value={formatCurrency(stats.differenceValue)} />
        <Metric icon={Clock} label="Entregas atrasadas" tone="warning" value={stats.delayed} />
        <Metric icon={CheckCircle2} label="Resolvidas" tone="success" value={stats.resolved} />
        <Metric icon={AlertTriangle} label="% divergencias" tone="danger" value={formatPercent(stats.divergenceRate)} />
      </section>

      <section className="content-grid">
        <div className="panel">
          <h2>Ranking de transportadoras</h2>
          <div className="ranking-list">
            {stats.carriers.map((carrier) => (
              <div className="ranking-row" key={carrier.name}>
                <span>{carrier.name}</span>
                <strong>{carrier.count}</strong>
              </div>
            ))}
          </div>
        </div>
        <div className="panel">
          <h2>Status de conferencia</h2>
          <div className="status-list">
            {stats.statuses.map((status) => (
              <div className="ranking-row" key={status.name}>
                <Badge tone={statusTone(status.name)}>{status.name || 'Sem status'}</Badge>
                <strong>{status.count}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function Metric({ icon: Icon, label, value, tone = 'neutral' }) {
  return (
    <article className={`metric metric-${tone}`}>
      <Icon size={22} />
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  )
}

function buildStats(records) {
  const seed = {
    invoiceValue: 0,
    cteValue: 0,
    differenceValue: 0,
    delayed: 0,
    resolved: 0,
    divergences: 0,
    carrierMap: new Map(),
    statusMap: new Map(),
  }

  const totals = records.reduce((acc, record) => {
    acc.invoiceValue += Number(record.invoice_value || 0)
    acc.cteValue += Number(record.cte_value || 0)
    acc.differenceValue += Number(record.difference_value || 0)
    if (record.delivery_status === 'Atrasado' || Number(record.delay_days || 0) > 0) acc.delayed += 1
    if (record.divergence_resolved === 'Sim') acc.resolved += 1
    if (record.conference_status === 'Divergente') acc.divergences += 1
    acc.carrierMap.set(record.carrier || 'Sem transportadora', (acc.carrierMap.get(record.carrier || 'Sem transportadora') || 0) + 1)
    acc.statusMap.set(record.conference_status || 'Pendente', (acc.statusMap.get(record.conference_status || 'Pendente') || 0) + 1)
    return acc
  }, seed)

  return {
    ...totals,
    divergenceRate: records.length ? (totals.divergences / records.length) * 100 : 0,
    carriers: [...totals.carrierMap.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 6),
    statuses: [...totals.statusMap.entries()].map(([name, count]) => ({ name, count })),
  }
}
