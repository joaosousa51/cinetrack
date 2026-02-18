import { useState, useEffect, useCallback } from 'react'

/**
 * Hook genérico para buscar filmes de qualquer endpoint
 * Gerencia loading, erro e paginação
 */
export function useMovies(fetchFn, deps = []) {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState(null)

  // Busca inicial
  const fetchMovies = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchFn(1)
      setMovies(data.results || [])
      setTotalPages(data.total_pages || 1)
      setPage(1)
    } catch (err) {
      setError(err.response?.data?.status_message || 'Erro ao carregar filmes.')
      setMovies([])
    } finally {
      setLoading(false)
    }
  }, deps)

  // Carregar mais (paginação)
  const loadMore = useCallback(async () => {
    if (loadingMore || page >= totalPages) return

    try {
      setLoadingMore(true)
      const nextPage = page + 1
      const data = await fetchFn(nextPage)
      setMovies((prev) => [...prev, ...(data.results || [])])
      setPage(nextPage)
    } catch (err) {
      setError('Erro ao carregar mais filmes.')
    } finally {
      setLoadingMore(false)
    }
  }, [fetchFn, page, totalPages, loadingMore])

  useEffect(() => {
    fetchMovies()
  }, [fetchMovies])

  return {
    movies,
    loading,
    loadingMore,
    error,
    loadMore,
    hasMore: page < totalPages,
    refresh: fetchMovies,
  }
}
