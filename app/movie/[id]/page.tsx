import React from 'react'
import { fetchMovieById, posterUrl } from '../../../lib/tmdb'
import Image from 'next/image'
import { notFound } from 'next/navigation'

interface Props {
  params: { id: string }
}

export default async function MoviePage({ params }: Props) {
  try {
    const movie = await fetchMovieById(params.id)
    return (
      <div className="pt-20">
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
          <div className="relative h-96 md:h-[480px] rounded-lg overflow-hidden md:col-span-1">
            {movie.poster_path && (
              <Image src={posterUrl(movie.poster_path, 'w500')} alt={movie.title} fill sizes="(max-width: 768px) 100vw, 400px" />
            )}
          </div>
          <div className="md:col-span-2">
            <h1 className="text-3xl font-bold">{movie.title}</h1>
            <p className="mt-4 text-sm">{movie.overview}</p>
            <div className="mt-6">
              <strong>Release:</strong> {movie.release_date || '—'}
            </div>
            <div className="mt-2">
              <strong>Rating:</strong> {movie.vote_average ?? '—'}
            </div>
          </div>
        </div>
      </div>
    )
  } catch (e) {
    return notFound()
  }
}
