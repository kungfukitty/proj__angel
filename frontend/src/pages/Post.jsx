import React from 'react'
import SEO from '../components/SEO.jsx'
import { useParams } from 'react-router-dom'
import { posts } from '../data/posts.js'
import { marked } from 'marked'

export default function Post() {
  const { slug } = useParams()
  const post = posts.find(p => p.slug === slug)
  if (!post) return <div className="max-w-3xl mx-auto px-4 py-16">Post not found.</div>

  return (
    <>
      <SEO title={post.title} description={post.excerpt} url={`/blog/${post.slug}`} />
      <article className="prose prose-invert max-w-3xl mx-auto px-4 py-16">
        <h1 className="font-serif">{post.title}</h1>
        <div className="text-sm text-zinc-400">{new Date(post.date).toLocaleDateString()}</div>
        <div className="mt-6" dangerouslySetInnerHTML={{ __html: marked(post.content) }} />
      </article>
    </>
  )
}