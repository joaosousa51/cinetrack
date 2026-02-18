import axios from 'axios'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'
const IMAGE_BASE = 'https://image.tmdb.org/t/p'

// Instância do Axios configurada
const tmdb = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'pt-BR',
  },
})

// ====== IMAGENS ======

export const getImageUrl = (path, size = 'w500') => {
  if (!path) return null
  return `${IMAGE_BASE}/${size}${path}`
}

export const getBackdropUrl = (path) => {
  if (!path) return null
  return `${IMAGE_BASE}/w1280${path}`
}

// ====== FILMES ======

/**
 * Buscar filmes populares
 */
export const getPopularMovies = async (page = 1) => {
  const { data } = await tmdb.get('/movie/popular', { params: { page } })
  return data
}

/**
 * Buscar filmes em cartaz
 */
export const getNowPlayingMovies = async (page = 1) => {
  const { data } = await tmdb.get('/movie/now_playing', { params: { page } })
  return data
}

/**
 * Buscar filmes mais bem avaliados
 */
export const getTopRatedMovies = async (page = 1) => {
  const { data } = await tmdb.get('/movie/top_rated', { params: { page } })
  return data
}

/**
 * Buscar filmes por título
 */
export const searchMovies = async (query, page = 1) => {
  const { data } = await tmdb.get('/search/movie', { params: { query, page } })
  return data
}

/**
 * Buscar detalhes de um filme
 */
export const getMovieDetails = async (movieId) => {
  const { data } = await tmdb.get(`/movie/${movieId}`)
  return data
}

/**
 * Buscar elenco de um filme
 */
export const getMovieCredits = async (movieId) => {
  const { data } = await tmdb.get(`/movie/${movieId}/credits`)
  return data
}

/**
 * Buscar trailers de um filme
 */
export const getMovieVideos = async (movieId) => {
  const { data } = await tmdb.get(`/movie/${movieId}/videos`, {
    params: { language: 'pt-BR' },
  })
  // Se não encontrar em PT, buscar em EN
  if (data.results.length === 0) {
    const { data: enData } = await tmdb.get(`/movie/${movieId}/videos`, {
      params: { language: 'en-US' },
    })
    return enData
  }
  return data
}

/**
 * Buscar filmes recomendados
 */
export const getMovieRecommendations = async (movieId, page = 1) => {
  const { data } = await tmdb.get(`/movie/${movieId}/recommendations`, { params: { page } })
  return data
}

/**
 * Buscar lista de gêneros
 */
export const getGenres = async () => {
  const { data } = await tmdb.get('/genre/movie/list')
  return data.genres
}

/**
 * Descobrir filmes por gênero
 */
export const discoverByGenre = async (genreId, page = 1) => {
  const { data } = await tmdb.get('/discover/movie', {
    params: {
      with_genres: genreId,
      sort_by: 'popularity.desc',
      page,
    },
  })
  return data
}

export default tmdb
