import React from 'react'
import SEO from '../components/SEO.jsx'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <SEO title="Home" description="Welcome to the official site of Angel Kellogg." url="/" />
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold leading-tight">
              Luxury + Street. <span className="text-gold">Angel Kellogg</span>.
            </h1>
            <p className="mt-6 text-lg text-zinc-300">
              Strategy, culture, and community—designed for impact.
            </p>
            <div className="mt-8 flex gap-3">
              <Link to="/blog" className="btn btn-gold">Read the Blog</Link>
              <Link to="/newsletter" className="btn bg-zinc-800 hover:bg-zinc-700">Join Newsletter</Link>
            </div>
          </div>
          <div className="card">
            <h3 className="text-xl font-semibold">What’s inside</h3>
            <ul className="mt-3 space-y-2 text-zinc-300">
              <li>• Community insights</li>
              <li>• Crypto culture + tools</li>
              <li>• Events and partnerships</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}