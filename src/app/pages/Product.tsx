import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, Check, Minus, Plus, ShieldCheck, Truck } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router'

import { bySlug, products } from '../../data/products'
import { ProductCard } from '../components/ProductCard'
import { Button, Container, Stepper } from '../components/ui'
import { money, useCart } from '../lib/cart'
import { cx } from '../lib/cx'

export function Product() {
  const { slug } = useParams()
  const product = slug ? bySlug(slug) : undefined
  const cart = useCart()
  const [option, setOption] = useState<string | undefined>(product?.options?.values[0])
  const [quantity, setQuantity] = useState(1)
  const [view, setView] = useState(0)
  const [added, setAdded] = useState(false)
  const [open, setOpen] = useState<number | null>(0)

  useEffect(() => {
    setOption(product?.options?.values[0])
    setQuantity(1)
    setView(0)
    window.scrollTo({ top: 0 })
  }, [product])

  if (!product) return <Navigate to="/shop" replace />

  // One render, three framings: a full view and two closer crops read as a
  // small gallery until real detail shots exist.
  const views = [
    { label: 'Unit', style: {} },
    { label: 'Detail', style: { transform: 'scale(1.75)', transformOrigin: '50% 38%' } },
    { label: 'Finish', style: { transform: 'scale(2.3)', transformOrigin: '52% 68%' } },
  ]
  const related = products.filter((p) => p.slug !== product.slug && (p.category === product.category || p.featured)).slice(0, 4)

  const sections: { title: string; content: ReactNode }[] = [
    {
      title: 'Build notes',
      content: (
        <ul className="flex flex-col gap-2 pb-5 text-[13.5px] leading-relaxed text-muted">
          {product.details.map((line) => (
            <li key={line} className="flex gap-2.5">
              <span className="mt-1.5 size-1 shrink-0 bg-accent" />
              {line}
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: 'Specifications',
      content: (
        <dl className="mb-5 divide-y divide-line border-t border-line text-[13px]">
          {product.specs.map(([key, value]) => (
            <div key={key} className="flex items-start justify-between gap-6 py-2.5">
              <dt className="hud pt-0.5 text-faint">{key}</dt>
              <dd className="text-right text-muted">{value}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      title: 'Delivery & escrow',
      content: (
        <ul className="mb-5 flex flex-col gap-3 text-[13.5px] leading-relaxed text-muted">
          <li className="flex gap-2.5">
            <Truck className="mt-0.5 size-4 shrink-0 text-accent" />
            Sealed drone delivery in {product.leadTime}. Free over $5,000, otherwise $120.
          </li>
          <li className="flex gap-2.5">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-accent" />
            Funds held in encrypted escrow until the unit is delivered and fitted. 30-cycle warranty on parts and firmware.
          </li>
        </ul>
      ),
    },
  ]

  function add() {
    cart.add(product!, option, quantity)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <Container className="pt-6 sm:pt-10">
      <nav className="flex items-center gap-2">
        <Link to="/shop" className="hud inline-flex h-8 items-center gap-1.5 text-muted transition-colors hover:text-accent">
          <ArrowLeft className="size-3.5" />
          Vault
        </Link>
        <span className="hud text-faint">/</span>
        <span className="hud text-faint">{product.category}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-16">
        <div className="grid grid-cols-[56px_1fr] gap-3 sm:grid-cols-[68px_1fr] sm:gap-4">
          <div className="flex flex-col gap-3">
            {views.map((v, i) => (
              <button
                key={v.label}
                type="button"
                aria-label={v.label}
                onClick={() => setView(i)}
                className={cx('image-frame aspect-[3/4] border transition-colors', view === i ? 'border-accent' : 'border-line hover:border-line-strong')}
              >
                <img src={product.image} alt="" className="size-full object-cover" style={v.style} />
              </button>
            ))}
          </div>
          <div className="image-frame relative aspect-[3/4] border border-line">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={view}
                src={product.image}
                alt={product.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 size-full object-cover"
                style={views[view].style}
              />
            </AnimatePresence>
            <span className="hud absolute left-3 top-3 border border-line bg-bg/80 px-2 py-1.5 text-faint backdrop-blur">
              Serial NF-{product.slug.slice(0, 3).toUpperCase()}-{String(product.stock).padStart(3, '0')}
            </span>
            {product.badge && (
              <span
                className={cx(
                  'hud absolute right-3 top-3 border px-2 py-1.5 backdrop-blur',
                  product.badge === 'Low stock' ? 'border-accent-2/40 bg-accent-2/10 text-accent-2' : product.badge === 'New' ? 'border-accent/40 bg-accent/10 text-accent' : 'border-line-strong bg-bg/80 text-fg',
                )}
              >
                {product.badge}
              </span>
            )}
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-line bg-bg/70 px-3 py-2 backdrop-blur">
              <span className="hud text-faint">{views[view].label} view</span>
              <span className="hud text-accent">In stock · {product.stock}</span>
            </div>
          </div>
        </div>

        <div className="lg:pt-2">
          <div className="flex items-center justify-between gap-4">
            <p className="hud text-faint">{product.category} / unit</p>
            <div className="flex items-center gap-2">
              <span className="text-[13px] tracking-[0.14em] text-accent">
                {'★'.repeat(Math.round(product.rating))}
                <span className="text-line-strong">{'★'.repeat(5 - Math.round(product.rating))}</span>
              </span>
              <span className="font-mono text-[11px] text-faint">
                {product.rating} / {product.reviews}
              </span>
            </div>
          </div>
          <h1 className="font-display mt-3 text-[38px] leading-[0.92] sm:text-[52px]">{product.name}</h1>
          <div className="mt-5 flex items-end gap-3">
            <p className="font-mono text-[24px] tabular-nums">{money(product.price)}</p>
            {product.compareAt && <p className="font-mono text-[14px] text-faint line-through">{money(product.compareAt)}</p>}
            <span className="hud mb-1 text-faint">USD</span>
          </div>
          <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-faint">
            Or {money(Math.round(product.price / 12))} / cycle for 12 cycles · escrow
          </p>

          <p className="mt-6 text-pretty text-[15px] leading-relaxed text-muted">{product.description}</p>

          {product.options && (
            <div className="mt-8">
              <p className="hud text-faint">
                {product.options.name} <span className="ml-2 text-fg">{option}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.options.values.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setOption(v)}
                    aria-pressed={option === v}
                    className={cx(
                      'h-10 rounded-[3px] border px-4 text-[13px] transition-colors',
                      option === v ? 'border-accent bg-accent-soft text-accent' : 'border-line-strong text-muted hover:border-fg hover:text-fg',
                    )}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 grid grid-cols-[140px_1fr] gap-3">
            <Stepper value={quantity} onChange={setQuantity} />
            <Button size="md" onClick={add} className={cx('h-12 w-full', added && 'bg-acid')}>
              {added ? (
                <>
                  <Check />
                  Added
                </>
              ) : (
                `Add to manifest · ${money(product.price * quantity)}`
              )}
            </Button>
          </div>
          <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-faint">
            Ships in {product.leadTime} · {product.stock} units in vault
          </p>

          <ul className="mt-9 divide-y divide-line border-y border-line">
            {sections.map((s, i) => {
              const isOpen = open === i
              return (
                <li key={s.title}>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} className="flex h-14 w-full items-center justify-between text-left">
                    <span className="hud text-fg">{s.title}</span>
                    {isOpen ? <Minus className="size-4 text-accent" /> : <Plus className="size-4 text-muted" />}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                        {s.content}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>

          <p className="mt-5 text-[12.5px] leading-relaxed text-faint">{product.materials}</p>
        </div>
      </div>

      <section className="pt-20 sm:pt-28">
        <div className="flex items-end justify-between gap-4 border-b border-line pb-5">
          <h2 className="font-display text-[32px] sm:text-[40px]">Also in the vault</h2>
          <Link to="/shop" className="hud text-muted transition-colors hover:text-accent">
            All units
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {related.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </section>
    </Container>
  )
}
