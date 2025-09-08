import React from 'react'
import SEO from '../components/SEO.jsx'
import { Link } from 'react-router-dom'
import { posts } from '../data/posts.js'

export default function Blog() {
  return (
    <>
      <SEO title="Blog" description="Articles and updates from Angel Kellogg." url="/blog" />
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-serif font-bold">Blog</h1>
        <div className="mt-8 grid gap-6">
          {posts.map(p => (
            <article key={p.slug} className="card">
              <h2 className="text-2xl font-semibold"><Link to={`/blog/${p.slug}`} className="hover:underline">{p.title}</Link></h2>
              <div className="text-sm text-zinc-400 mt-1">{new Date(p.date).toLocaleDateString()}</div>
              <p className="mt-3 text-zinc-300">{p.excerpt}</p>
              <Link to={`/blog/${p.slug}`} className="mt-4 inline-block text-gold hover:underline">Read more →</Link>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}