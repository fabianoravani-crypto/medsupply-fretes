export const FIELD_GROUPS = [
  {
    title: 'Nota e parceiro',
    fields: [
      { name: 'date', label: 'Data', type: 'date' },
      { name: 'partner_code', label: 'Cod. Parceiro', type: 'text' },
      { name: 'partner_name', label: 'Parceiro', type: 'text', required: true },
      { name: 'invoice_number', label: 'Nro NFe', type: 'text', required: true },
      { name: 'company', label: 'Emp.', type: 'text' },
      { name: 'direction', label: 'Entrada ou Saida?', type: 'select', required: true, options: ['Saida', 'Entrada'] },
      { name: 'invoice_value', label: 'Vlr NFe', type: 'number' },
    ],
  },
  {
    title: 'Transporte e cotacao',
    fields: [
      { name: 'carrier', label: 'Transportadora', type: 'text', required: true },
      { name: 'quote_value', label: 'Vlr da Cotacao', type: 'number' },
      { name: 'quote_number', label: 'Nro da Cotacao', type: 'text' },
      { name: 'fob_freight_included', label: 'Frete FOB Incluso na NFe', type: 'select', options: ['Sim', 'Nao', ''] },
      { name: 'weight', label: 'Peso', type: 'number' },
      { name: 'volumes', label: 'Volume(s)', type: 'number' },
      { name: 'quote_owner', label: 'Responsavel pela Cotacao', type: 'text' },
    ],
  },
  {
    title: 'Coleta e entrega',
    fields: [
      { name: 'pickup_date', label: 'Data da Coleta', type: 'date' },
      { name: 'pickup_status', label: 'Status da Coleta', type: 'select', options: ['Pendente', 'Coletado', 'Cancelado', ''] },
      { name: 'delivery_forecast', label: 'Previsao de Entrega', type: 'date' },
      { name: 'delivery_date', label: 'Data Entrega', type: 'date' },
      { name: 'result', label: 'Resultado', type: 'text' },
      { name: 'delivery_status', label: 'Status da Entrega', type: 'select', options: ['No prazo', 'Atrasado', 'Pendente', ''] },
      { name: 'delay_days', label: 'Dias de Atraso', type: 'number' },
    ],
  },
  {
    title: 'Conferencia financeira',
    fields: [
      { name: 'cte_number', label: 'Nro CTe', type: 'text' },
      { name: 'cte_value', label: 'Vlr CTe', type: 'number' },
      { name: 'conference_status', label: 'Conf.', type: 'select', options: ['Conforme', 'Divergente', 'Pendente', ''] },
      { name: 'conference_percent', label: '%', type: 'number' },
      { name: 'difference_value', label: 'Diferenca', type: 'number' },
      { name: 'divergence_resolved', label: 'Divergencia Resolvida', type: 'select', options: ['Sim', 'Nao', ''] },
      { name: 'notes', label: 'Observacao', type: 'textarea' },
    ],
  },
]

export const EMPTY_RECORD = FIELD_GROUPS.flatMap((group) => group.fields).reduce(
  (acc, field) => ({ ...acc, [field.name]: '' }),
  {},
)
