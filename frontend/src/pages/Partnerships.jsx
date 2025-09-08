import React, { useState } from 'react'
import SEO from '../components/SEO.jsx'

export default function Partnerships() {
  const [form, setForm] = useState({ name: '', email: '', company: '', website: '', message: '' })
  const [status, setStatus] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/partnerships`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'Request failed')
      setStatus('success')
      setForm({ name: '', email: '', company: '', website: '', message: '' })
    } catch (err) {
      setStatus(err.message || 'error')
    }
  }

  return (
    <>
      <SEO title="Partnerships" description="Partnership opportunities with Angel Kellogg." url="/partnerships" />
      <section className="max-w-2xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-serif font-bold">Partnerships</h1>
        <form onSubmit={submit} className="mt-6 card space-y-3">
          <input type="text" required placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl bg-black border border-zinc-700 px-3 py-2" />
          <input type="email" required placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl bg-black border border-zinc-700 px-3 py-2" />
          <input type="text" placeholder="Company" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} className="w-full rounded-xl bg-black border border-zinc-700 px-3 py-2" />
          <input type="url" placeholder="Website" value={form.website} onChange={e => setForm({ ...form, website: e.target.value })} className="w-full rounded-xl bg-black border border-zinc-700 px-3 py-2" />
          <textarea required placeholder="Tell us about your partnership idea" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="w-full rounded-xl bg-black border border-zinc-700 px-3 py-2 h-32" />
          <button className="btn btn-gold" disabled={status==='loading'}>Submit</button>
          {status==='success' && <div className="text-green-400 text-sm">Request sent!</div>}
          {status && status!=='success' && status!=='loading' && <div className="text-red-400 text-sm">{String(status)}</div>}
        </form>
      </section>
    </>
  )
}