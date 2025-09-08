import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-black/80">
      <div className="max-w-7xl mx-auto px-4 py-10 grid gap-6 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold">Angel Kellogg</h3>
          <p className="text-sm text-zinc-400 mt-2">Community-rooted experiences and insights.</p>
        </div>
        <div>
          <h4 className="font-semibold">Explore</h4>
          <ul className="mt-2 space-y-1 text-zinc-300">
            <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link to="/community" className="hover:text-white">Community</Link></li>
            <li><Link to="/partnerships" className="hover:text-white">Partnerships</Link></li>
          </ul>
        </div>
        <div className="text-sm text-zinc-400">
          <div>© {new Date().getFullYear()} Angel Kellogg</div>
          <div className="mt-2">Built with Vite, React, and Tailwind.</div>
        </div>
      </div>
    </footer>
  )
}