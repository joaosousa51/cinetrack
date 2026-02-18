export default function LoadingSpinner({ text = 'Carregando...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-10 h-10 border-3 border-dark-700 border-t-accent-500 rounded-full animate-spin mb-4"
        style={{ borderWidth: '3px' }}
      />
      <p className="text-sm text-gray-500">{text}</p>
    </div>
  )
}

export function MovieCardSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden">
      <div className="skeleton w-full aspect-[2/3]" />
      <div className="p-3 space-y-2">
        <div className="skeleton h-4 w-3/4" />
        <div className="skeleton h-3 w-1/2" />
      </div>
    </div>
  )
}

export function MovieGridSkeleton({ count = 12 }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <MovieCardSkeleton key={i} />
      ))}
    </div>
  )
}
