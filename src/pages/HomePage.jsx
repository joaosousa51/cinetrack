import { useState, useCallback } from 'react'
import { TrendingUp, Clapperboard, Award } from 'lucide-react'
import { getPopularMovies, getNowPlayingMovies, getTopRatedMovies, discoverByGenre } from '../services/tmdb'
import { useMovies } from '../hooks/useMovies'
import MovieGrid from '../components/MovieGrid'
import GenreFilter from '../components/GenreFilter'
import { MovieGridSkeleton } from '../components/LoadingSpinner'

const tabs = [
  { id: 'popular', label: 'Populares', icon: TrendingUp },
  { id: 'now_playing', label: 'Em Cartaz', icon: Clapperboard },
  { id: 'top_rated', label: 'Mais Votados', icon: Award },
]

const fetchMap = {
  popular: getPopularMovies,
  now_playing: getNowPlayingMovies,
  top_rated: getTopRatedMovies,
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('popular')
  const [selectedGenre, setSelectedGenre] = useState(null)

  const fetchFn = useCallback(
    (page) => {
      if (selectedGenre) return discoverByGenre(selectedGenre.id, page)
      return fetchMap[activeTab](page)
    },
    [activeTab, selectedGenre]
  )

  const { movies, loading, loadingMore, hasMore, loadMore, error } = useMovies(
    fetchFn,
    [activeTab, selectedGenre]
  )

  const handleTabChange = (tabId) => {
    setActiveTab(tabId)
    setSelectedGenre(null)
  }

  const handleGenreSelect = (genre) => {
    setSelectedGenre(genre)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero */}
      <div className="mb-10 animate-fadeIn">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Explore <span className="text-accent-400">Filmes</span>
        </h1>
        <p className="text-gray-400 mt-2 text-sm">
          Descubra os melhores filmes do momento, explore por gênero e salve seus favoritos.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 animate-fadeIn" style={{ animationDelay: '100ms' }}>
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => handleTabChange(id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === id && !selectedGenre
                ? 'bg-accent-500 text-white shadow-lg shadow-accent-500/20'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Icon size={16} />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>

      {/* Genre Filter */}
      <div className="mb-8 animate-fadeIn" style={{ animationDelay: '150ms' }}>
        <GenreFilter selectedGenre={selectedGenre} onSelectGenre={handleGenreSelect} />
      </div>

      {/* Section Title */}
      {selectedGenre && (
        <div className="mb-6">
          <h2 className="text-xl font-bold">
            Gênero: <span className="text-accent-400">{selectedGenre.name}</span>
          </h2>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="text-center py-10">
          <p className="text-red-400 mb-2">{error}</p>
          <p className="text-sm text-gray-500">
            Verifique se sua API Key do TMDB está configurada no arquivo .env
          </p>
        </div>
      )}

      {/* Movies */}
      {loading ? (
        <MovieGridSkeleton />
      ) : (
        <MovieGrid
          movies={movies}
          loading={loading}
          loadingMore={loadingMore}
          hasMore={hasMore}
          onLoadMore={loadMore}
        />
      )}
    </div>
  )
}
