'use client'
import Link from 'next/link'
import React from 'react'

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-black/60 backdrop-blur z-40">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-yellow-400 rounded-md flex items-center justify-center font-bold">SD</div>
          <span className="font-semibold">StreamDash</span>
        </Link>
        <nav className="hidden md:flex gap-4">
          <Link href="/">Home</Link>
          <a href="#" onClick={(e)=>e.preventDefault()}>My List</a>
          <a href="#" onClick={(e)=>e.preventDefault()}>Browse</a>
        </nav>
      </div>
    </header>
  )
}
