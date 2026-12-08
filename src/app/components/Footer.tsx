import { ArrowRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'

import { Container, inputClass } from './ui'
import { Logo } from './Nav'

const columns = [
  {
    title: 'Catalogue',
    links: [
      ['All units', '/shop'],
      ['Optics', '/shop?category=optics'],
      ['Implants', '/shop?category=implants'],
      ['Aerial', '/shop?category=aerial'],
      ['Apparel', '/shop?category=apparel'],
    ],
  },
  {
    title: 'Support',
    links: [
      ['Delivery', '/about'],
      ['Warranty', '/about'],
      ['Escrow', '/about'],
      ['Fitting', '/about'],
      ['Contact', '/about'],
    ],
  },
  {
    title: 'Network',
    links: [
      ['Atelier', '/about'],
      ['Journal', '/about'],
      ['Stockists', '/about'],
      ['Careers', '/about'],
    ],
  },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')

  async function submit(e: FormEvent) {
    e.preventDefault()
    setState('sending')
    try {
      const response = await fetch('/api/newsletter', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email }) })
      setState(response.ok ? 'done' : 'error')
    } catch {
      setState('error')
    }
  }

  return (
    <footer className="mt-24 border-t border-line bg-surface/40">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="max-w-md">
            <p className="hud flex items-center gap-2 text-accent"><span className="size-1.5 bg-accent" />Encrypted channel</p>
            <h2 className="font-display mt-4 text-[34px] leading-[0.98]">Join the frequency</h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted">Drops, restocks and quiet clearances, once a cycle. Demo form — nothing is stored or sent.</p>
            {state === 'done' ? (
              <p className="mt-6 inline-flex h-12 items-center rounded-control border border-accent/40 bg-accent-soft px-5 text-[13px] text-accent">Subscribed. Welcome to the channel.</p>
            ) : (
              <form onSubmit={submit} className="mt-6 flex gap-2">
                <label className="sr-only" htmlFor="newsletter">
                  Email
                </label>
                <input id="newsletter" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@network.io" className={inputClass} />
                <button type="submit" aria-label="Subscribe" disabled={state === 'sending'} className="grid size-12 shrink-0 place-items-center rounded-control bg-accent text-[#04070b] transition-colors hover:bg-white disabled:opacity-50">
                  <ArrowRight className="size-4" />
                </button>
              </form>
            )}
            {state === 'error' && <p className="mt-2 text-[13px] text-accent-2">Signal rejected. Check the address and retry.</p>}
          </div>
          <div className="grid grid-cols-3 gap-6">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="hud text-faint">{col.title}</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map(([label, to]) => (
                    <li key={label}>
                      <Link to={to} className="text-[14px] text-muted transition-colors hover:text-accent">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="hud text-faint">© {new Date().getFullYear()} Neonforge Industries · Sector 07</p>
          <Logo className="text-muted" />
        </div>
      </Container>
    </footer>
  )
}
