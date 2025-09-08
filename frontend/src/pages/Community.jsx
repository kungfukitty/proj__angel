import React from 'react'
import SEO from '../components/SEO.jsx'

export default function Community() {
  return (
    <>
      <SEO title="Community" description="Community features and events." url="/community" />
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-serif font-bold">Community</h1>
        <p className="mt-6 text-zinc-300">News, meetups, and collaboration spaces.</p>
      </section>
    </>
  )
}