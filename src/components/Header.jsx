import { Link, useLocation } from 'react-router-dom'
import { Film, Heart, Search, Home } from 'lucide-react'
import { useFavorites } from '../contexts/FavoritesContext'

export default function Header() {
  const { pathname } = useLocation()
  const { favorites } = useFavorites()

  const navItems = [
    { to: '/', icon: Home, label: 'Início' },
    { to: '/buscar', icon: Search, label: 'Buscar' },
    { to: '/favoritos', icon: Heart, label: 'Favoritos', badge: favorites.length },
  ]

  return (
    <header className="sticky top-0 z-50 bg-dark-950/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 bg-accent-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
            <Film size={18} className="text-white" />
          </div>
          <span className="text-lg font-extrabold tracking-tight">
            Cine<span className="text-accent-400">Track</span>
          </span>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-1">
          {navItems.map(({ to, icon: Icon, label, badge }) => {
            const active = pathname === to
            return (
              <Link
                key={to}
                to={to}
                className={`relative flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'bg-white/10 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={18} />
                <span className="hidden sm:inline">{label}</span>
                {badge > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {badge > 99 ? '99+' : badge}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
