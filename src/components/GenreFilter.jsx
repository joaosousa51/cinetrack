import { useState, useEffect } from 'react'
import { getGenres } from '../services/tmdb'

export default function GenreFilter({ selectedGenre, onSelectGenre }) {
  const [genres, setGenres] = useState([])

  useEffect(() => {
    getGenres().then(setGenres).catch(console.error)
  }, [])

  if (genres.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelectGenre(null)}
        className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
          !selectedGenre
            ? 'bg-accent-500 text-white'
            : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
        }`}
      >
        Todos
      </button>
      {genres.map((genre) => (
        <button
          key={genre.id}
          onClick={() => onSelectGenre(genre)}
          className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
            selectedGenre?.id === genre.id
              ? 'bg-accent-500 text-white'
              : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
          }`}
        >
          {genre.name}
        </button>
      ))}
    </div>
  )
}
