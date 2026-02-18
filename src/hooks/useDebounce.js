import { useState, useEffect } from 'react'

/**
 * Hook que atrasa a atualização de um valor
 * Útil para evitar requisições excessivas durante digitação
 */
export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    // Limpa o timer anterior se o valor mudar antes do delay
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}
