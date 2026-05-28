export function calculateRecordFields(record) {
  const quoteValue = Number(record.quote_value || 0)
  const cteValue = Number(record.cte_value || 0)
  const difference = quoteValue && cteValue ? Number((cteValue - quoteValue).toFixed(2)) : record.difference_value
  const percent = quoteValue && cteValue ? Number(((difference / quoteValue) * 100).toFixed(2)) : record.conference_percent
  const delayDays = calculateDelay(record.delivery_forecast, record.delivery_date, record.delay_days)

  return {
    ...record,
    difference_value: difference,
    conference_percent: percent,
    delay_days: delayDays,
    conference_status: record.conference_status || inferConferenceStatus(difference),
    delivery_status: record.delivery_status || inferDeliveryStatus(delayDays, record.delivery_date),
  }
}

function calculateDelay(forecast, delivered, fallback) {
  if (!forecast || !delivered) return fallback || 0
  const forecastDate = new Date(`${forecast}T00:00:00`)
  const deliveredDate = new Date(`${delivered}T00:00:00`)
  if (Number.isNaN(forecastDate.getTime()) || Number.isNaN(deliveredDate.getTime())) return fallback || 0
  const diff = Math.ceil((deliveredDate - forecastDate) / 86400000)
  return Math.max(0, diff)
}

function inferConferenceStatus(difference) {
  if (difference === '' || difference === undefined || difference === null) return 'Pendente'
  return Math.abs(Number(difference)) > 0.01 ? 'Divergente' : 'Conforme'
}

function inferDeliveryStatus(delayDays, delivered) {
  if (!delivered) return 'Pendente'
  return Number(delayDays || 0) > 0 ? 'Atrasado' : 'No prazo'
}
