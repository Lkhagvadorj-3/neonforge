import { motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router'

import { categories, type Product } from '../../data/products'
import { money, useCart } from '../lib/cart'
import { cx } from '../lib/cx'

export function ProductCard({ product, index = 0, priority }: { product: Product; index?: number; priority?: boolean }) {
  const cart = useCart()
  const [added, setAdded] = useState(false)
  const category = categories.find((c) => c.key === product.category)

  function quickAdd(e: React.MouseEvent) {
    e.preventDefault()
    cart.add(product, product.options?.values[0])
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative border border-line bg-surface/40 transition-colors duration-300 hover:border-line-strong"
    >
      <span className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
      <Link to={`/product/${product.slug}`} className="block">
        <div className="image-frame relative aspect-[3/4] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            loading={priority ? 'eager' : 'lazy'}
            className="size-full object-cover opacity-90 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045] group-hover:opacity-100"
          />
          <div className="hud absolute left-0 top-0 flex items-center gap-2 border-b border-r border-line bg-bg/80 px-2.5 py-1.5 text-faint backdrop-blur">
            {category?.code} / {String(index + 1).padStart(2, '0')}
          </div>
          {product.badge && (
            <span
              className={cx(
                'hud absolute right-2 top-2 px-2 py-1.5 backdrop-blur',
                product.badge === 'Low stock' ? 'border border-accent-2/40 bg-accent-2/10 text-accent-2' : product.badge === 'New' ? 'border border-accent/40 bg-accent/10 text-accent' : 'border border-line-strong bg-bg/80 text-fg',
              )}
            >
              {product.badge}
            </span>
          )}
          <button
            type="button"
            onClick={quickAdd}
            className={cx(
              'absolute inset-x-3 bottom-3 h-10 translate-y-2 border border-accent/50 bg-bg/85 text-[11px] font-medium uppercase tracking-[0.16em] text-accent opacity-0 backdrop-blur transition-[opacity,transform,background-color,color] duration-300 hover:bg-accent hover:text-[#04070b] group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100',
              added && 'translate-y-0 bg-accent text-[#04070b] opacity-100',
            )}
          >
            {added ? 'Added to manifest' : 'Quick add'}
          </button>
        </div>
        <div className="flex items-start justify-between gap-3 border-t border-line px-3.5 py-3.5">
          <div className="min-w-0">
            <h3 className="truncate text-[14px] font-medium tracking-tight">{product.name}</h3>
            <p className="mt-1 truncate font-mono text-[10.5px] uppercase tracking-[0.1em] text-faint">{product.short}</p>
          </div>
          <div className="shrink-0 text-right">
            <p className="font-mono text-[13px] tabular-nums text-fg">{money(product.price)}</p>
            {product.compareAt && <p className="font-mono text-[11px] text-faint line-through">{money(product.compareAt)}</p>}
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
