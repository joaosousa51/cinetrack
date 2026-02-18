import { Heart, Trash2 } from 'lucide-react'
import { useFavorites } from '../contexts/FavoritesContext'
import MovieGrid from '../components/MovieGrid'

export default function FavoritesPage() {
  const { favorites, removeFavorite } = useFavorites()

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8 animate-fadeIn">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-accent-500/20 rounded-xl flex items-center justify-center">
            <Heart size={20} className="text-accent-400" fill="currentColor" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Meus <span className="text-accent-400">Favoritos</span>
          </h1>
        </div>
        <p className="text-gray-400 text-sm">
          {favorites.length > 0
            ? `${favorites.length} filme${favorites.length !== 1 ? 's' : ''} salvo${favorites.length !== 1 ? 's' : ''}`
            : 'Nenhum filme salvo ainda'}
        </p>

        {/* Clear all */}
        {favorites.length > 0 && (
          <button
            onClick={() => {
              if (window.confirm('Remover todos os favoritos?')) {
                favorites.forEach((m) => removeFavorite(m.id))
              }
            }}
            className="flex items-center gap-2 mt-3 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-xl text-xs font-medium text-red-400 hover:bg-red-500/20 transition-colors"
          >
            <Trash2 size={14} />
            Limpar todos
          </button>
        )}
      </div>

      {/* Grid */}
      <MovieGrid
        movies={favorites}
        loading={false}
        emptyMessage="Você ainda não salvou nenhum filme. Explore e toque no ❤️ para salvar!"
      />
    </div>
  )
}
