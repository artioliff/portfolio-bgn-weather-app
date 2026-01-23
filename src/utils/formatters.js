// Converte a temperatura base (C) para a unidade atual.
export function formatTemperature(valueC, unit) {
  if (valueC === null || valueC === undefined) return '--'
  const value =
    unit === 'f' ? Math.round(valueC * 1.8 + 32) : Math.round(valueC)
  return `${value}°${unit.toUpperCase()}`
}

// Converte vento de km/h para mph quando necessário.
export function formatWindSpeed(valueKmh, unit) {
  if (valueKmh === null || valueKmh === undefined) return '--'
  if (unit === 'f') {
    const mph = Math.round(valueKmh * 0.621371)
    return `${mph} mph`
  }
  return `${Math.round(valueKmh)} km/h`
}

// Formata datas em pt-BR para rótulos curtos (ex.: "seg., 22 jan.").
export function formatDayLabel(dateString) {
  const date = new Date(`${dateString}T00:00:00`)
  return date.toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  })
}
