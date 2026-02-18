import { getImageUrl } from '../services/tmdb'

export default function CastList({ cast }) {
  if (!cast || cast.length === 0) return null

  const displayCast = cast.slice(0, 12)

  return (
    <div>
      <h3 className="text-lg font-bold mb-4">Elenco Principal</h3>
      <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
        {displayCast.map((person) => {
          const photoUrl = getImageUrl(person.profile_path, 'w185')
          return (
            <div
              key={person.id}
              className="flex-shrink-0 w-24 text-center"
            >
              <div className="w-20 h-20 mx-auto rounded-full overflow-hidden bg-dark-800 mb-2">
                {photoUrl ? (
                  <img
                    src={photoUrl}
                    alt={person.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-2xl opacity-30">
                    👤
                  </div>
                )}
              </div>
              <p className="text-xs font-medium text-white truncate">{person.name}</p>
              <p className="text-[10px] text-gray-500 truncate">{person.character}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
