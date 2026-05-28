import { Save, X } from 'lucide-react'
import { FIELD_GROUPS } from '../data/fields'

export function RecordForm({ record, readOnly, onChange, onCancel, onSubmit }) {
  return (
    <form className="record-form" onSubmit={onSubmit}>
      <div className="form-header">
        <div>
          <h2>{record.id ? 'Conferencia de frete' : 'Novo registro de frete'}</h2>
          <p>Campos baseados na aba BD da planilha Conferencia de Fretes v2.</p>
        </div>
        <button className="icon-button" onClick={onCancel} title="Fechar" type="button">
          <X size={18} />
        </button>
      </div>

      <div className="form-scroll">
        {FIELD_GROUPS.map((group) => (
          <section className="form-section" key={group.title}>
            <h3>{group.title}</h3>
            <div className="form-grid">
              {group.fields.map((field) => (
                <FieldControl
                  field={field}
                  key={field.name}
                  readOnly={readOnly}
                  value={record[field.name] ?? ''}
                  onChange={(value) => onChange(field.name, value)}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="form-actions">
        <button className="btn btn-secondary" onClick={onCancel} type="button">Cancelar</button>
        {!readOnly ? (
          <button className="btn btn-primary" type="submit">
            <Save size={16} />
            Salvar registro
          </button>
        ) : null}
      </div>
    </form>
  )
}

function FieldControl({ field, value, readOnly, onChange }) {
  const commonProps = {
    id: field.name,
    name: field.name,
    value,
    disabled: readOnly,
    required: field.required,
    onChange: (event) => onChange(event.target.value),
  }

  return (
    <label className={`field ${field.type === 'textarea' ? 'field-wide' : ''}`} htmlFor={field.name}>
      <span>{field.label}{field.required ? ' *' : ''}</span>
      {field.type === 'select' ? (
        <select {...commonProps}>
          <option value="">Selecionar</option>
          {field.options.filter(Boolean).map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      ) : field.type === 'textarea' ? (
        <textarea {...commonProps} rows={4} />
      ) : (
        <input {...commonProps} step={field.type === 'number' ? '0.01' : undefined} type={field.type} />
      )}
    </label>
  )
}
