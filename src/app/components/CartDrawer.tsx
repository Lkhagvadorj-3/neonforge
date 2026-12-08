import { AnimatePresence, motion } from 'motion/react'
import { ShoppingBag, X } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router'

import { FREE_SHIPPING_AT } from '../../data/products'
import { money, useCart } from '../lib/cart'
import { Button } from './ui'

export function CartDrawer() {
  const cart = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    if (!cart.open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && cart.setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [cart])

  const remaining = Math.max(0, FREE_SHIPPING_AT - cart.subtotal)
  const progress = Math.min(1, cart.subtotal / FREE_SHIPPING_AT)

  return (
    <AnimatePresence>
      {cart.open && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => e.target === e.currentTarget && cart.setOpen(false)}
        >
          <motion.aside
            role="dialog"
            aria-label="Your manifest"
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 40, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col border-l border-line bg-bg shadow-drawer"
          >
            <header className="flex h-[68px] items-center justify-between border-b border-line px-6">
              <div>
                <p className="hud text-faint">Manifest // {String(cart.count).padStart(2, '0')} units</p>
                <h2 className="font-display mt-1 text-[22px]">Your cart</h2>
              </div>
              <button type="button" aria-label="Close" onClick={() => cart.setOpen(false)} className="grid size-10 place-items-center rounded-control text-muted transition-colors hover:text-accent">
                <X className="size-5" />
              </button>
            </header>

            {cart.items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <ShoppingBag className="size-6 text-faint" />
                <p className="font-display mt-4 text-[26px]">Manifest empty</p>
                <p className="mt-1 text-[14px] text-muted">Nothing requisitioned. Yet.</p>
                <Button
                  variant="secondary"
                  className="mt-6"
                  onClick={() => {
                    cart.setOpen(false)
                    navigate('/shop')
                  }}
                >
                  Enter the vault
                </Button>
              </div>
            ) : (
              <>
                <div className="border-b border-line px-6 py-4">
                  <p className="hud text-muted">{remaining > 0 ? `${money(remaining)} to free drone delivery` : 'Free drone delivery unlocked'}</p>
                  <div className="mt-2 h-1 overflow-hidden bg-surface-2">
                    <motion.div className="h-full bg-accent" initial={false} animate={{ width: `${progress * 100}%` }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} />
                  </div>
                </div>

                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  <AnimatePresence initial={false}>
                    {cart.items.map((item) => (
                      <motion.li
                        key={`${item.slug}-${item.option ?? ''}`}
                        layout
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="flex gap-4 py-4">
                          <Link to={`/product/${item.slug}`} onClick={() => cart.setOpen(false)} className="image-frame size-[80px] shrink-0 border border-line">
                            <img src={item.product.image} alt="" className="size-full object-cover" />
                          </Link>
                          <div className="flex min-w-0 flex-1 flex-col">
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <p className="truncate text-[14px] font-medium">{item.product.name}</p>
                                {item.option && <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-faint">{item.option}</p>}
                              </div>
                              <p className="shrink-0 font-mono text-[12.5px] tabular-nums">{money(item.product.price * item.quantity)}</p>
                            </div>
                            <div className="mt-auto flex items-center justify-between pt-2">
                              <div className="grid h-8 grid-cols-[32px_30px_32px] items-center border border-line-strong font-mono text-[12px]">
                                <button type="button" aria-label="Decrease" onClick={() => cart.setQuantity(item.slug, item.option, item.quantity - 1)} className="h-full text-muted hover:text-accent">
                                  −
                                </button>
                                <span className="text-center tabular-nums">{item.quantity}</span>
                                <button type="button" aria-label="Increase" onClick={() => cart.setQuantity(item.slug, item.option, item.quantity + 1)} className="h-full text-muted hover:text-accent">
                                  +
                                </button>
                              </div>
                              <button type="button" onClick={() => cart.remove(item.slug, item.option)} className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-faint transition-colors hover:text-accent-2">
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <footer className="border-t border-line px-6 py-5">
                  <div className="flex items-center justify-between text-[14px]">
                    <span className="hud text-muted">Subtotal</span>
                    <span className="font-mono text-[15px] tabular-nums">{money(cart.subtotal)}</span>
                  </div>
                  <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-faint">Network fee and delivery calculated at checkout.</p>
                  <Button
                    size="lg"
                    className="mt-4 w-full"
                    onClick={() => {
                      cart.setOpen(false)
                      navigate('/checkout')
                    }}
                  >
                    Authorise checkout
                  </Button>
                  <p className="hud mt-3 text-center text-faint">Escrow protected · clearance limit $1,000,000</p>
                </footer>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
