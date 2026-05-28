import { Edit3, Plus, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Badge } from '../components/Badge'
import { RecordForm } from '../components/RecordForm'
import { EMPTY_RECORD } from '../data/fields'
import { calculateRecordFields } from '../utils/calculations'
import { formatCurrency, formatDate } from '../utils/formatters'
import { statusTone } from '../utils/status'

const PAGE_SIZE = 8

export function FreightRecords({ records, canWrite, onSave }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('Todos')
  const [page, setPage] = useState(1)
  const [editing, setEditing] = useState(null)

  const filtered = useMemo(() => {
    const text = query.toLowerCase()
    return records.filter((record) => {
      const matchesText = [record.partner_name, record.invoice_number, record.carrier, record.cte_number]
        .join(' ')
        .toLowerCase()
        .includes(text)
      const matchesStatus = status === 'Todos' || record.conference_status === status
      return matchesText && matchesStatus
    })
  }, [records, query, status])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function updateEditing(field, value) {
    setEditing((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSave(calculateRecordFields(editing))
    setEditing(null)
  }

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <p className="eyebrow">Formularios</p>
          <h1>Registros e conferencia</h1>
        </div>
        {canWrite ? (
          <button className="btn btn-primary" onClick={() => setEditing({ ...EMPTY_RECORD })} type="button">
            <Plus size={16} />
            Novo registro
          </button>
        ) : null}
      </header>

      <section className="panel">
        <div className="toolbar">
          <label className="search-field">
            <Search size={16} />
            <input onChange={(event) => { setQuery(event.target.value); setPage(1) }} placeholder="Buscar parceiro, NFe, CTe ou transportadora" value={query} />
          </label>
          <select onChange={(event) => { setStatus(event.target.value); setPage(1) }} value={status}>
            <option>Todos</option>
            <option>Conforme</option>
            <option>Divergente</option>
            <option>Pendente</option>
          </select>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Data</th>
                <th>Parceiro</th>
                <th>NFe</th>
                <th>Transportadora</th>
                <th>CTe</th>
                <th>Vlr CTe</th>
                <th>Conf.</th>
                <th>Entrega</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {visible.map((record) => (
                <tr key={record.id}>
                  <td>{formatDate(record.date)}</td>
                  <td><strong>{record.partner_name}</strong><span>{record.partner_code}</span></td>
                  <td>{record.invoice_number}</td>
                  <td>{record.carrier}</td>
                  <td>{record.cte_number || '-'}</td>
                  <td>{formatCurrency(record.cte_value)}</td>
                  <td><Badge tone={statusTone(record.conference_status)}>{record.conference_status || 'Pendente'}</Badge></td>
                  <td><Badge tone={statusTone(record.delivery_status)}>{record.delivery_status || 'Pendente'}</Badge></td>
                  <td>
                    <button className="icon-button" onClick={() => setEditing(record)} title={canWrite ? 'Editar' : 'Visualizar'} type="button">
                      <Edit3 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <span>{filtered.length.toLocaleString('pt-BR')} registros filtrados</span>
          <div>
            <button className="btn btn-secondary" disabled={page === 1} onClick={() => setPage((value) => value - 1)} type="button">Anterior</button>
            <strong>{page} / {totalPages}</strong>
            <button className="btn btn-secondary" disabled={page === totalPages} onClick={() => setPage((value) => value + 1)} type="button">Proxima</button>
          </div>
        </div>
      </section>

      {editing ? (
        <div className="drawer-backdrop">
          <RecordForm
            onCancel={() => setEditing(null)}
            onChange={updateEditing}
            onSubmit={handleSubmit}
            readOnly={!canWrite}
            record={editing}
          />
        </div>
      ) : null}
    </div>
  )
}
