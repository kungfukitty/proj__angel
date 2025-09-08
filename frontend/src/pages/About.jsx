import React from 'react'
import SEO from '../components/SEO.jsx'

export default function About() {
  return (
    <>
      <SEO title="About" description="About Angel Kellogg." url="/about" />
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-serif font-bold">About</h1>
        <p className="mt-6 text-zinc-300">
          Angel Kellogg crafts experiences and systems that blend luxury with street energy,
          bringing communities together through technology, culture, and design.
        </p>
      </section>
    </>
  )
}