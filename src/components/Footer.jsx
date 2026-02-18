export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-8 text-center">
        <p className="text-sm text-gray-500">
          CineTrack © {new Date().getFullYear()} — Dados fornecidos por{' '}
          <a
            href="https://www.themoviedb.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-400 hover:underline"
          >
            TMDB
          </a>
        </p>
        <p className="text-xs text-gray-600 mt-1">
          Este produto usa a API do TMDB mas não é endossado ou certificado pelo TMDB.
        </p>
      </div>
    </footer>
  )
}
