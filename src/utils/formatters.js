export function formatCurrency(value) {
  const number = Number(value || 0)
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(number)
}

export function formatPercent(value) {
  const number = Number(value || 0)
  return `${number.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}%`
}

export function formatDate(value) {
  if (!value) return '-'
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('pt-BR').format(date)
}

export function roleLabel(role) {
  const labels = { read: 'Leitura', write: 'Leitura e escrita', power: 'Power user' }
  return labels[role] || role
}
