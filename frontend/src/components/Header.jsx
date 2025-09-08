import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Blog', path: '/blog' },
  { label: 'Community', path: '/community' },
  { label: 'Newsletter', path: '/newsletter' },
  { label: 'Contact', path: '/contact' },
  { label: 'Partnerships', path: '/partnerships' },
]

const moreLinks = [
  { label: 'Privacy', url: '/privacy' },   // keep internal for SEO if desired
  { label: 'External Resource', url: 'https://example.com' },
]

export default function Header() {
  const [showMore, setShowMore] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-black/80 backdrop-blur border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-2xl font-serif font-bold tracking-tight">
          <span className="bg-gradient-to-r from-gold to-yellow-400 bg-clip-text text-transparent">Angel Kellogg</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <NavLink
              key={l.label}
              to={l.path}
              className={({isActive}) => `px-3 py-2 rounded-xl hover:bg-zinc-800 transition ${isActive ? 'bg-zinc-800' : ''}`}
            >
              {l.label}
            </NavLink>
          ))}
          <div className="relative">
            <button
              className="px-3 py-2 rounded-xl hover:bg-zinc-800 transition flex items-center"
              onClick={() => setShowMore(s => !s)}
              onBlur={() => setTimeout(() => setShowMore(false), 150)}
            >
              More
              <svg className="ml-1 w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            {showMore && (
              <div className="absolute right-0 mt-2 w-56 bg-zinc-900 rounded-xl border border-zinc-800 shadow-2xl">
                {moreLinks.map(item => (
                  item.url.startsWith('http')
                    ? <a key={item.label} href={item.url} target="_blank" rel="noopener noreferrer" className="block px-4 py-2 hover:bg-zinc-800 rounded-xl">{item.label}</a>
                    : <Link key={item.label} to={item.url} className="block px-4 py-2 hover:bg-zinc-800 rounded-xl">{item.label}</Link>
                ))}
              </div>
            )}
          </div>
        </nav>
        <div className="md:hidden">
          {/* Minimal mobile menu button; can be extended */}
        </div>
      </div>
    </header>
  )
}