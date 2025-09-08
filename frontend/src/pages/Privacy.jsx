import React from 'react'
import SEO from '../components/SEO.jsx'

export default function Privacy() {
  return (
    <>
      <SEO title="Privacy Policy" description="Privacy policy." url="/privacy" />
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-serif font-bold">Privacy Policy</h1>
        <p className="mt-4 text-zinc-300">We respect your privacy. This site collects only the data you choose to share via forms.</p>
      </section>
    </>
  )
}