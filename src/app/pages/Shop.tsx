import { AnimatePresence, motion } from 'motion/react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'

import { categories, products, type Category } from '../../data/products'
import { ProductCard } from '../components/ProductCard'
import { Button, Container } from '../components/ui'
import { cx } from '../lib/cx'

const categoryOptions: { key: Category; label: string; code: string }[] = categories.map((c) => ({ key: c.key, label: c.label, code: c.code }))

const priceOptions = [
  { key: '', label: 'Any price' },
  { key: '0-5000', label: 'Under $5,000' },
  { key: '5000-25000', label: '$5,000 – $25,000' },
  { key: '25000-', label: '$25,000 and above' },
]
const sortOptions = [
  { key: 'featured', label: 'Featured' },
  { key: 'new', label: 'Newest' },
  { key: 'price-asc', label: 'Price · low to high' },
  { key: 'price-desc', label: 'Price · high to low' },
]

export function Shop() {
  const [params, setParams] = useSearchParams()
  const [mobileOpen, setMobileOpen] = useState(false)
  const category = params.get('category') ?? ''
  const price = params.get('price') ?? ''
  const sort = params.get('sort') ?? 'featured'
  const query = params.get('q') ?? ''

  function update(next: Record<string, string>) {
    const merged = new URLSearchParams(params)
    for (const [k, v] of Object.entries(next)) v ? merged.set(k, v) : merged.delete(k)
    setParams(merged, { replace: true })
  }

  const list = useMemo(() => {
    let items = products.filter((p) => !category || p.category === category)
    if (price) {
      const [min, max] = price.split('-').map((v) => (v === '' ? undefined : Number(v)))
      items = items.filter((p) => (min === undefined || p.price >= min) && (max === undefined || p.price < max))
    }
    const q = query.trim().toLowerCase()
    if (q) {
      items = items.filter((p) => [p.name, p.short, p.description, p.category, ...p.specs.flat()].join(' ').toLowerCase().includes(q))
    }
    if (sort === 'price-asc') items = [...items].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') items = [...items].sort((a, b) => b.price - a.price)
    if (sort === 'new') items = [...items].sort((a, b) => (b.badge === 'New' ? 1 : 0) - (a.badge === 'New' ? 1 : 0))
    if (sort === 'featured') items = [...items].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    return items
  }, [category, price, sort, query])

  const title = categoryOptions.find((c) => c.key === category)?.label ?? 'All units'
  const activeCount = (category ? 1 : 0) + (price ? 1 : 0) + (query ? 1 : 0)

  const filters = (
    <div className="flex flex-col gap-8">
      <FilterGroup label="Discipline">
        {[{ key: '', label: 'Everything', code: 'ALL' }, ...categoryOptions].map((c) => (
          <FilterOption key={c.key} active={category === c.key} onClick={() => update({ category: c.key })}>
            <span className="truncate">{c.label}</span>
            <span className="ml-auto font-mono text-[10.5px] tabular-nums text-faint">
              {c.key ? products.filter((p) => p.category === c.key).length : products.length}
            </span>
          </FilterOption>
        ))}
      </FilterGroup>
      <FilterGroup label="Price band">
        {priceOptions.map((p) => (
          <FilterOption key={p.key} active={price === p.key} onClick={() => update({ price: p.key })}>
            <span className="truncate">{p.label}</span>
          </FilterOption>
        ))}
      </FilterGroup>
      <div className="border border-line p-4">
        <p className="hud text-accent-2">Procurement</p>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">Need more than one unit? Single-order clearance runs to $1,000,000.</p>
      </div>
    </div>
  )

  return (
    <Container className="pt-10 sm:pt-14">
      <div className="hud flex items-center gap-2 text-faint">
        <span className="text-accent">Vault</span>
        <span>/</span>
        <span>{title}</span>
      </div>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[42px] leading-[0.9] sm:text-[56px]">{title}</h1>
          <p className="hud mt-3 text-faint">Records // {String(list.length).padStart(2, '0')} units</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" className="lg:hidden" onClick={() => setMobileOpen(true)}>
            <SlidersHorizontal />
            Filters{activeCount > 0 && ` (${activeCount})`}
          </Button>
          <label className="relative">
            <span className="sr-only">Sort</span>
            <select
              value={sort}
              onChange={(e) => update({ sort: e.target.value })}
              className="h-10 appearance-none rounded-[3px] border border-line-strong bg-transparent pl-3.5 pr-9 font-mono text-[11px] uppercase tracking-[0.08em] focus:border-accent focus:outline-none"
            >
              {sortOptions.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
            <svg className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </label>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative flex-1 sm:max-w-sm">
          <span className="sr-only">Search the vault</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-faint" />
          <input
            type="search"
            value={query}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="Search optics, implants, blades…"
            className="h-10 w-full rounded-[3px] border border-line-strong bg-surface/60 pl-10 pr-3 text-[13px] placeholder:text-faint focus:border-accent focus:outline-none"
          />
        </label>
        <div className="flex flex-wrap items-center gap-2">
          {category && (
            <Chip onClear={() => update({ category: '' })}>{categoryOptions.find((c) => c.key === category)?.label}</Chip>
          )}
          {price && <Chip onClear={() => update({ price: '' })}>{priceOptions.find((p) => p.key === price)?.label}</Chip>}
          {query && <Chip onClear={() => update({ q: '' })}>“{query}”</Chip>}
          {activeCount > 0 && (
            <button type="button" onClick={() => setParams(new URLSearchParams(), { replace: true })} className="hud px-2 text-faint underline-offset-4 hover:text-accent hover:underline">
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-14">
        <aside className="hidden lg:block">
          <div className="sticky top-24">{filters}</div>
        </aside>
        <div>
          <motion.div layout className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((p, i) => (
                <motion.div key={p.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <ProductCard product={p} index={i} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          {list.length === 0 && (
            <div className="border border-line py-24 text-center">
              <p className="font-display text-[28px]">No matching units</p>
              <p className="mt-2 text-[14px] text-muted">Widen the band, or ask procurement for a custom build.</p>
              <Button variant="secondary" className="mt-6" onClick={() => setParams(new URLSearchParams(), { replace: true })}>
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)}>
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-2 bottom-2 border border-line bg-bg p-6 clip-notch"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <p className="font-display text-[26px]">Filters</p>
                <button type="button" aria-label="Close" onClick={() => setMobileOpen(false)} className="grid size-10 place-items-center rounded-control text-muted hover:text-fg">
                  <X className="size-5" />
                </button>
              </div>
              <div className="mt-6 max-h-[60vh] overflow-y-auto scrollbar-none">{filters}</div>
              <Button className="mt-8 w-full" onClick={() => setMobileOpen(false)}>
                Show {list.length} {list.length === 1 ? 'unit' : 'units'}
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Container>
  )
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="hud text-faint">{label}</p>
      <ul className="mt-3 flex flex-col gap-0.5">{children}</ul>
    </div>
  )
}

function FilterOption({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className={cx(
          'flex h-9 w-full items-center gap-2 border-l-2 px-2.5 text-left text-[13.5px] transition-colors',
          active ? 'border-accent bg-accent-soft/60 text-accent' : 'border-transparent text-muted hover:text-fg',
        )}
      >
        {children}
      </button>
    </li>
  )
}

function Chip({ children, onClear }: { children: React.ReactNode; onClear: () => void }) {
  return (
    <span className="inline-flex h-8 items-center gap-2 border border-accent/40 bg-accent-soft px-2.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-accent">
      {children}
      <button type="button" onClick={onClear} aria-label="Remove filter" className="text-accent/70 hover:text-accent">
        <X className="size-3" />
      </button>
    </span>
  )
}
