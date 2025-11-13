import React from 'react'
import { fetchPopular, posterUrl } from '../lib/tmdb'
import MovieRow from '../components/MovieRow'
import Image from 'next/image'
import { Movie } from '../types/tmdb'

export default async function HomePage() {
  const movies: Movie[] = await fetchPopular()
  const hero = movies[0]

  // simple filters for demo - top 3 different slices
  const top10 = movies.slice(0, 10)
  const next10 = movies.slice(10, 20)
  const top5 = movies.slice(0, 5)

  return (
    <div className="pt-20">
      {hero && (
        <div className="relative h-80 rounded-lg overflow-hidden mb-6">
          <Image src={posterUrl(hero.backdrop_path, 'w780')} alt={hero.title} fill priority sizes="(max-width: 1024px) 100vw, 1200px" />
          <div className="absolute bottom-4 left-6">
            <h1 className="text-3xl font-bold">{hero.title}</h1>
            <p className="max-w-xl text-sm mt-2">{hero.overview}</p>
          </div>
        </div>
      )}

      <MovieRow movies={top10} categoryTitle="Popular Now" />
      <MovieRow movies={next10} categoryTitle="Trending" />
      <MovieRow movies={top5} categoryTitle="Top Picks" />
    </div>
  )
}
