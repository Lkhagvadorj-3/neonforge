import { AnimatePresence, motion } from 'motion/react'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { useCart } from '../lib/cart'
import { cx } from '../lib/cx'

const links = [
  { to: '/shop', label: 'All units' },
  { to: '/shop?category=optics', label: 'Optics' },
  { to: '/shop?category=implants', label: 'Implants' },
  { to: '/shop?category=aerial', label: 'Aerial' },
  { to: '/about', label: 'Atelier' },
]

const ticker = [
  'Free drone delivery over $5,000',
  'New intake — Halo cortical implant',
  'Procurement clearance to $1,000,000',
  'Encrypted escrow on every order',
  'Sector 07 · opens 24/7',
]

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cx('group inline-flex items-center gap-2.5', className)} aria-label="Neonforge home">
      <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
        <path d="M12 2.5 21 7.5v9L12 21.5 3 16.5v-9z" className="text-accent" />
        <path d="M9 9h6v6H9z" className="text-accent-2" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] tracking-[0.16em] transition-colors group-hover:text-accent">NEONFORGE</span>
        <span className="hud mt-1 text-[8px] text-faint">Cyberware / Sector 07</span>
      </span>
    </Link>
  )
}

function Ticker() {
  return (
    <div className="border-b border-line bg-surface/70">
      <div className="flex overflow-hidden py-2.5">
        <div className="flex w-max animate-marquee items-center">
          {[...ticker, ...ticker].map((item, i) => (
            <span key={i} className="hud flex shrink-0 items-center gap-3 pr-10 text-muted">
              <span className="size-1 bg-accent" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Nav() {
  const cart = useCart()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const here = location.pathname + location.search

  return (
    <>
      <Ticker />
      <header className={cx('sticky top-0 z-40 transition-[background-color,box-shadow,border-color] duration-300', scrolled ? 'border-b border-line bg-bg/85 backdrop-blur-xl' : 'bg-bg')}>
        <div className="mx-auto grid h-[68px] max-w-[1320px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8">
          <nav className="hidden items-center gap-0.5 lg:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={cx(
                  'hud inline-flex h-9 items-center rounded-[3px] px-3 transition-colors hover:text-accent',
                  here === l.to ? 'text-accent' : 'text-muted',
                )}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <button type="button" aria-label="Menu" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-control text-muted hover:text-fg lg:hidden">
            <Menu className="size-5" />
          </button>

          <Logo />

          <div className="flex items-center justify-end gap-3">
            <span className="hud hidden items-center gap-2 text-faint xl:flex">
              <span className="size-1.5 animate-blink bg-acid" />
              SYS online
            </span>
            <button
              type="button"
              aria-label={`Manifest, ${cart.count} items`}
              onClick={() => cart.setOpen(true)}
              className="relative inline-flex h-10 items-center gap-2 rounded-control border border-line-strong px-3.5 text-[12px] uppercase tracking-[0.1em] transition-colors hover:border-accent hover:text-accent"
            >
              <ShoppingBag className="size-4" />
              <span className="hidden sm:inline">Bag</span>
              <AnimatePresence>
                {cart.count > 0 && (
                  <motion.span
                    key={cart.count}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    className="grid min-w-5 place-items-center rounded-[2px] bg-accent px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-[#04070b]"
                  >
                    {cart.count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.nav
              initial={{ x: -24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -24, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-2 left-2 flex w-[300px] flex-col border border-line bg-bg p-5 clip-notch"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="grid size-10 place-items-center rounded-control text-muted hover:text-fg">
                  <X className="size-5" />
                </button>
              </div>
              <ul className="mt-8 flex flex-col gap-1">
                {links.map((l, i) => (
                  <li key={l.to}>
                    <Link to={l.to} className="flex h-12 items-center gap-3 rounded-control px-3 font-display text-[24px] hover:text-accent">
                      <span className="hud text-faint">{String(i + 1).padStart(2, '0')}</span>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="hud mt-auto border-t border-line pt-4 text-faint">Clearance limit $1,000,000</p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
