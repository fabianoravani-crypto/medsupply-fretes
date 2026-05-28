export function statusTone(value) {
  if (['Conforme', 'No prazo', 'Sim', 'Ativo'].includes(value)) return 'success'
  if (['Divergente', 'Atrasado', 'Nao', 'Inativo'].includes(value)) return 'danger'
  if (['Pendente', 'Coletado'].includes(value)) return 'warning'
  return 'neutral'
}
