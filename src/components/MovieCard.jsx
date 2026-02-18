import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import { getImageUrl } from '../services/tmdb'
import { formatRating, getRatingColor, getYear, truncate } from '../utils/helpers'
import FavoriteButton from './FavoriteButton'

export default function MovieCard({ movie }) {
  const posterUrl = getImageUrl(movie.poster_path, 'w342')

  return (
    <Link
      to={`/filme/${movie.id}`}
      className="group block rounded-2xl overflow-hidden bg-dark-900 card-hover"
    >
      {/* Poster */}
      <div className="relative aspect-[2/3] overflow-hidden">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-dark-800 flex items-center justify-center">
            <span className="text-4xl opacity-30">🎬</span>
          </div>
        )}

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Rating badge */}
        {movie.vote_average > 0 && (
          <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/70 backdrop-blur-sm rounded-lg px-2 py-1">
            <Star size={12} className="text-amber-400" fill="currentColor" />
            <span className={`text-xs font-bold ${getRatingColor(movie.vote_average)}`}>
              {formatRating(movie.vote_average)}
            </span>
          </div>
        )}

        {/* Favorite button */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <FavoriteButton movie={movie} size="sm" />
        </div>

        {/* Hover overview */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <p className="text-[11px] text-gray-300 leading-relaxed line-clamp-3">
            {truncate(movie.overview, 120)}
          </p>
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <h3 className="text-sm font-semibold text-white truncate group-hover:text-accent-400 transition-colors">
          {movie.title}
        </h3>
        <p className="text-xs text-gray-500 mt-1">
          {getYear(movie.release_date)}
        </p>
      </div>
    </Link>
  )
}
