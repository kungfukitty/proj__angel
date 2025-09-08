import React, { useState } from 'react'
import SEO from '../components/SEO.jsx'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'Request failed')
      setStatus('success')
      setEmail('')
    } catch (err) {
      setStatus(err.message || 'error')
    }
  }

  return (
    <>
      <SEO title="Newsletter" description="Join the newsletter." url="/newsletter" />
      <section className="max-w-md mx-auto px-4 py-16">
        <h1 className="text-3xl font-serif font-bold">Join the Newsletter</h1>
        <form onSubmit={submit} className="mt-6 card space-y-3">
          <input type="email" required placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} className="w-full rounded-xl bg-black border border-zinc-700 px-3 py-2" />
          <button className="btn btn-gold w-full" disabled={status==='loading'}>Subscribe</button>
          {status==='success' && <div className="text-green-400 text-sm">Subscribed!</div>}
          {status && status!=='success' && status!=='loading' && <div className="text-red-400 text-sm">{String(status)}</div>}
        </form>
      </section>
    </>
  )
}