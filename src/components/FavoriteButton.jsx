import { Heart } from 'lucide-react'
import { useFavorites } from '../contexts/FavoritesContext'

export default function FavoriteButton({ movie, size = 'sm', className = '' }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorited = isFavorite(movie.id)

  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  }

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 22,
  }

  return (
    <button
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleFavorite(movie)
      }}
      className={`${sizes[size]} rounded-full flex items-center justify-center transition-all duration-200 ${
        favorited
          ? 'bg-accent-500 text-white shadow-lg shadow-accent-500/30 hover:bg-accent-600'
          : 'bg-black/60 backdrop-blur-sm text-white/70 hover:text-white hover:bg-black/80'
      } ${className}`}
      title={favorited ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
    >
      <Heart
        size={iconSizes[size]}
        fill={favorited ? 'currentColor' : 'none'}
      />
    </button>
  )
}
