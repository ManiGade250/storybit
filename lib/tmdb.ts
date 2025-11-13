import { Movie } from '../types/tmdb'

const BASE = 'https://api.themoviedb.org/3'

function getKey() {
  const k = process.env.TMDB_API_KEY
  if (!k) throw new Error('TMDB_API_KEY not set in environment (server side only).')
  return k
}

export async function fetchPopular(): Promise<Movie[]> {
  const key = getKey()
  const res = await fetch(`${BASE}/movie/popular?api_key=${key}&language=en-US&page=1`, { next: { revalidate: 60 } })
  if (!res.ok) throw new Error('Failed to fetch popular movies')
  const data = await res.json()
  return data.results as Movie[]
}

export async function fetchMovieById(id: string): Promise<Movie> {
  const key = getKey()
  const res = await fetch(`${BASE}/movie/${id}?api_key=${key}&language=en-US`, { next: { revalidate: 60 } })
  if (!res.ok) throw new Error('Failed to fetch movie details')
  return await res.json() as Movie
}

export function posterUrl(path: string | null, size = 'w500') {
  if (!path) return ''
  return `https://image.tmdb.org/t/p/${size}${path}`
}
