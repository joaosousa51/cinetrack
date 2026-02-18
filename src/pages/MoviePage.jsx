import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Star, Clock, Calendar, DollarSign, Play } from 'lucide-react'
import {
  getMovieDetails,
  getMovieCredits,
  getMovieVideos,
  getMovieRecommendations,
  getBackdropUrl,
  getImageUrl,
} from '../services/tmdb'
import {
  formatRating,
  getRatingColor,
  getRatingBg,
  formatDate,
  formatRuntime,
  formatCurrency,
  getYear,
} from '../utils/helpers'
import FavoriteButton from '../components/FavoriteButton'
import CastList from '../components/CastList'
import TrailerModal from '../components/TrailerModal'
import MovieCard from '../components/MovieCard'
import LoadingSpinner from '../components/LoadingSpinner'

export default function MoviePage() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])
  const [trailerKey, setTrailerKey] = useState(null)
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showTrailer, setShowTrailer] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)

        // Buscar tudo em paralelo
        const [movieData, creditsData, videosData, recsData] = await Promise.all([
          getMovieDetails(id),
          getMovieCredits(id),
          getMovieVideos(id),
          getMovieRecommendations(id),
        ])

        setMovie(movieData)
        setCast(creditsData.cast || [])
        setRecommendations(recsData.results?.slice(0, 6) || [])

        // Procurar trailer oficial
        const trailer = videosData.results?.find(
          (v) => v.type === 'Trailer' && v.site === 'YouTube'
        ) || videosData.results?.[0]

        setTrailerKey(trailer?.key || null)
      } catch (err) {
        setError('Erro ao carregar detalhes do filme.')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
    window.scrollTo(0, 0)
  }, [id])

  if (loading) return <LoadingSpinner text="Carregando filme..." />
  if (error) return (
    <div className="text-center py-20">
      <p className="text-red-400">{error}</p>
      <Link to="/" className="text-accent-400 text-sm mt-2 inline-block hover:underline">
        Voltar ao início
      </Link>
    </div>
  )
  if (!movie) return null

  const backdropUrl = getBackdropUrl(movie.backdrop_path)
  const posterUrl = getImageUrl(movie.poster_path, 'w500')

  return (
    <div>
      {/* Backdrop */}
      <div className="relative h-[50vh] sm:h-[60vh] overflow-hidden">
        {backdropUrl ? (
          <img
            src={backdropUrl}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-dark-900" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950/80 to-transparent" />

        {/* Back button */}
        <Link
          to="/"
          className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-2 bg-black/50 backdrop-blur-sm rounded-xl text-sm text-white/80 hover:text-white transition-colors"
        >
          <ArrowLeft size={16} />
          Voltar
        </Link>

        {/* Trailer button */}
        {trailerKey && (
          <button
            onClick={() => setShowTrailer(true)}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-16 h-16 bg-accent-500/90 hover:bg-accent-500 rounded-full flex items-center justify-center shadow-2xl shadow-accent-500/30 transition-all hover:scale-110"
          >
            <Play size={28} fill="white" className="text-white ml-1" />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 -mt-32 relative z-10">
        <div className="flex flex-col sm:flex-row gap-6 animate-slideUp">
          {/* Poster */}
          <div className="flex-shrink-0">
            <div className="w-40 sm:w-52 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 mx-auto sm:mx-0">
              {posterUrl ? (
                <img src={posterUrl} alt={movie.title} className="w-full" />
              ) : (
                <div className="w-full aspect-[2/3] bg-dark-800 flex items-center justify-center text-5xl opacity-30">
                  🎬
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {movie.title}
                </h1>
                {movie.tagline && (
                  <p className="text-sm text-gray-400 italic mt-1">"{movie.tagline}"</p>
                )}
              </div>
              <FavoriteButton movie={movie} size="md" />
            </div>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 mt-4">
              {/* Rating */}
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border ${getRatingBg(movie.vote_average)}`}>
                <Star size={14} className="text-amber-400" fill="currentColor" />
                <span className={`text-sm font-bold ${getRatingColor(movie.vote_average)}`}>
                  {formatRating(movie.vote_average)}
                </span>
                <span className="text-xs text-gray-400">
                  ({movie.vote_count?.toLocaleString()})
                </span>
              </div>

              {movie.runtime > 0 && (
                <div className="flex items-center gap-1.5 text-sm text-gray-400">
                  <Clock size={14} />
                  {formatRuntime(movie.runtime)}
                </div>
              )}

              <div className="flex items-center gap-1.5 text-sm text-gray-400">
                <Calendar size={14} />
                {getYear(movie.release_date)}
              </div>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mt-4">
              {movie.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-gray-300"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            {/* Overview */}
            {movie.overview && (
              <div className="mt-6">
                <h3 className="text-sm font-semibold text-gray-300 mb-2">Sinopse</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {movie.overview}
                </p>
              </div>
            )}

            {/* Extra Info */}
            <div className="flex flex-wrap gap-6 mt-6 text-sm">
              {movie.budget > 0 && (
                <div>
                  <span className="text-gray-500 block text-xs mb-0.5">Orçamento</span>
                  <span className="text-white font-medium flex items-center gap-1">
                    <DollarSign size={14} className="text-emerald-400" />
                    {formatCurrency(movie.budget)}
                  </span>
                </div>
              )}
              {movie.revenue > 0 && (
                <div>
                  <span className="text-gray-500 block text-xs mb-0.5">Receita</span>
                  <span className="text-white font-medium flex items-center gap-1">
                    <DollarSign size={14} className="text-emerald-400" />
                    {formatCurrency(movie.revenue)}
                  </span>
                </div>
              )}
              {movie.release_date && (
                <div>
                  <span className="text-gray-500 block text-xs mb-0.5">Lançamento</span>
                  <span className="text-white font-medium">{formatDate(movie.release_date)}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Cast */}
        <div className="mt-10">
          <CastList cast={cast} />
        </div>

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <div className="mt-10">
            <h3 className="text-lg font-bold mb-4">Filmes Recomendados</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {recommendations.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Trailer Modal */}
      {showTrailer && (
        <TrailerModal videoKey={trailerKey} onClose={() => setShowTrailer(false)} />
      )}
    </div>
  )
}
