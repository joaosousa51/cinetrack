import { useState, useCallback } from 'react'
import { searchMovies } from '../services/tmdb'
import { useDebounce } from '../hooks/useDebounce'
import { useMovies } from '../hooks/useMovies'
import SearchBar from '../components/SearchBar'
import MovieGrid from '../components/MovieGrid'
import { MovieGridSkeleton } from '../components/LoadingSpinner'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 400)

  const fetchFn = useCallback(
    (page) => searchMovies(debouncedQuery, page),
    [debouncedQuery]
  )

  const { movies, loading, loadingMore, hasMore, loadMore } = useMovies(
    fetchFn,
    [debouncedQuery]
  )

  const showResults = debouncedQuery.trim().length > 0

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8 animate-fadeIn">
        <h1 className="text-3xl font-extrabold tracking-tight text-center mb-6">
          Buscar <span className="text-accent-400">Filmes</span>
        </h1>
        <SearchBar value={query} onChange={setQuery} />
      </div>

      {/* Results */}
      {!showResults ? (
        <div className="text-center py-20 animate-fadeIn">
          <span className="text-6xl mb-4 block opacity-30">🔍</span>
          <p className="text-gray-400">
            Digite o nome de um filme para começar
          </p>
        </div>
      ) : loading ? (
        <div className="animate-fadeIn">
          <p className="text-sm text-gray-500 mb-4">
            Buscando por "<span className="text-white">{debouncedQuery}</span>"...
          </p>
          <MovieGridSkeleton count={8} />
        </div>
      ) : (
        <div className="animate-fadeIn">
          <p className="text-sm text-gray-500 mb-4">
            {movies.length > 0
              ? `Resultados para "${debouncedQuery}"`
              : `Nenhum resultado para "${debouncedQuery}"`}
          </p>
          <MovieGrid
            movies={movies}
            loading={loading}
            loadingMore={loadingMore}
            hasMore={hasMore}
            onLoadMore={loadMore}
            emptyMessage={`Nenhum filme encontrado para "${debouncedQuery}"`}
          />
        </div>
      )}
    </div>
  )
}
