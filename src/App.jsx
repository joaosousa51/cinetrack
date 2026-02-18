import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import MoviePage from './pages/MoviePage'
import FavoritesPage from './pages/FavoritesPage'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/buscar" element={<SearchPage />} />
          <Route path="/filme/:id" element={<MoviePage />} />
          <Route path="/favoritos" element={<FavoritesPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
