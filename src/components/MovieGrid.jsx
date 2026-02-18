import MovieCard from './MovieCard'
import { Loader } from 'lucide-react'

export default function MovieGrid({ movies, loading, loadingMore, hasMore, onLoadMore, emptyMessage }) {
  if (!loading && movies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <span className="text-5xl mb-4 opacity-40">🎬</span>
        <p className="text-gray-400 text-center">
          {emptyMessage || 'Nenhum filme encontrado'}
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {movies.map((movie, index) => (
          <div
            key={`${movie.id}-${index}`}
            className="animate-fadeIn"
            style={{ animationDelay: `${(index % 12) * 40}ms` }}
          >
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>

      {/* Load more */}
      {hasMore && onLoadMore && (
        <div className="flex justify-center mt-10">
          <button
            onClick={onLoadMore}
            disabled={loadingMore}
            className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium transition-all disabled:opacity-50"
          >
            {loadingMore ? (
              <>
                <Loader size={16} className="animate-spin" />
                Carregando...
              </>
            ) : (
              'Carregar mais'
            )}
          </button>
        </div>
      )}
    </div>
  )
}
