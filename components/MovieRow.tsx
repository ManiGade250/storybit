'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Movie } from '../types/tmdb'

export default function MovieRow({ movies, categoryTitle }: { movies: Movie[], categoryTitle: string }) {
  return (
    <section className="my-8">
      <h3 className="text-xl font-semibold mb-2">{categoryTitle}</h3>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {movies.map((m) => (
          <Link href={`/movie/${m.id}`} key={m.id} className="min-w-[150px] shrink-0">
            <div className="relative h-36 w-[150px] rounded-lg overflow-hidden bg-gray-800/40">
              {m.poster_path ? (
                <Image src={`https://image.tmdb.org/t/p/w342${m.poster_path}`} alt={m.title} fill priority sizes="150px" />
              ) : (
                <div className="flex items-center justify-center h-full">No Image</div>
              )}
            </div>
            <div className="mt-2 text-sm">{m.title}</div>
          </Link>
        ))}
      </div>
    </section>
  )
}
