/**
 * Formata a nota do filme (0-10) para exibição
 */
export const formatRating = (rating) => {
  if (!rating) return 'N/A'
  return rating.toFixed(1)
}

/**
 * Retorna a cor da nota baseada no valor
 */
export const getRatingColor = (rating) => {
  if (rating >= 7) return 'text-emerald-400'
  if (rating >= 5) return 'text-amber-400'
  return 'text-red-400'
}

/**
 * Retorna a cor de fundo da nota
 */
export const getRatingBg = (rating) => {
  if (rating >= 7) return 'bg-emerald-500/20 border-emerald-500/30'
  if (rating >= 5) return 'bg-amber-500/20 border-amber-500/30'
  return 'bg-red-500/20 border-red-500/30'
}

/**
 * Formata data para PT-BR
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return 'Data desconhecida'
  return new Date(dateStr).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

/**
 * Formata o ano de lançamento
 */
export const getYear = (dateStr) => {
  if (!dateStr) return '—'
  return new Date(dateStr).getFullYear()
}

/**
 * Formata duração em minutos para horas
 */
export const formatRuntime = (minutes) => {
  if (!minutes) return '—'
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return `${h}h ${m}min`
}

/**
 * Formata valor monetário
 */
export const formatCurrency = (value) => {
  if (!value) return '—'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

/**
 * Trunca texto com reticências
 */
export const truncate = (text, maxLength = 150) => {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '...'
}
