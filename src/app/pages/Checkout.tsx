import { Check, ShieldCheck } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router'

import { FREE_SHIPPING_AT, PROCUREMENT_LIMIT } from '../../data/products'
import { Button, ButtonLink, Container, inputClass } from '../components/ui'
import { money, useCart } from '../lib/cart'

const ORDERS_KEY = 'neonforge-orders'
const PROMOS: Record<string, number> = { NEON10: 0.1, MIRA25: 0.25 }

export interface OrderItem {
  slug: string
  name: string
  option?: string
  quantity: number
  price: number
  image: string
}

export interface OrderRecord {
  reference: string
  email: string
  name: string
  city: string
  items: OrderItem[]
  subtotal: number
  discount: number
  shipping: number
  total: number
  placedAt: string
}

function readOrders(): OrderRecord[] {
  try {
    return JSON.parse(localStorage.getItem(ORDERS_KEY) ?? '[]') as OrderRecord[]
  } catch {
    return []
  }
}

function Field({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={className}>
      <span className="hud mb-2 block text-faint">{label}</span>
      {children}
    </label>
  )
}

export function Checkout() {
  const cart = useCart()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [street, setStreet] = useState('')
  const [city, setCity] = useState('')
  const [zone, setZone] = useState('Sector 07 · Neo-Kyoto')
  const [postal, setPostal] = useState('')
  const [payment, setPayment] = useState('escrow')
  const [promo, setPromo] = useState('')
  const [discountRate, setDiscountRate] = useState(0)
  const [promoError, setPromoError] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'error'>('idle')
  const [error, setError] = useState('')

  if (cart.items.length === 0) return <Navigate to="/shop" replace />

  const shipping = cart.subtotal >= FREE_SHIPPING_AT ? 0 : 120
  const discount = Math.round(cart.subtotal * discountRate)
  const total = cart.subtotal - discount + shipping

  function applyPromo() {
    const code = promo.trim().toUpperCase()
    if (PROMOS[code]) {
      setDiscountRate(PROMOS[code])
      setPromoError('')
    } else {
      setDiscountRate(0)
      setPromoError('Code not recognised on the network.')
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    setState('sending')
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, items: cart.items.map((i) => ({ id: i.slug, option: i.option, quantity: i.quantity })) }),
      })
      const body = (await response.json()) as { reference?: string; error?: string }
      if (!response.ok || !body.reference) throw new Error(body.error ?? 'The vault rejected the manifest.')

      const order: OrderRecord = {
        reference: body.reference,
        email,
        name,
        city,
        items: cart.items.map((i) => ({ slug: i.slug, name: i.product.name, option: i.option, quantity: i.quantity, price: i.product.price, image: i.product.image })),
        subtotal: cart.subtotal,
        discount,
        shipping,
        total,
        placedAt: new Date().toISOString(),
      }
      localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...readOrders()].slice(0, 20)))
      cart.clear()
      navigate(`/order/${body.reference}`, { state: order })
    } catch (err) {
      setState('error')
      setError(err instanceof Error ? err.message : 'The vault rejected the manifest.')
    }
  }

  return (
    <Container className="pt-10 sm:pt-14">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="hud flex items-center gap-2 text-accent"><span className="size-1.5 bg-accent" />Secure channel</p>
          <h1 className="font-display mt-3 text-[42px] leading-[0.9] sm:text-[54px]">Checkout</h1>
        </div>
        <p className="hud text-faint">Encrypted · escrow · clearance ${PROCUREMENT_LIMIT.toLocaleString('en-US')}</p>
      </div>

      <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_420px] lg:gap-20">
        <form onSubmit={submit} className="flex flex-col gap-9">
          <section>
            <h2 className="hud text-fg">01 / Contact</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Field label="Email">
                <input type="email" required className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="runner@network.io" />
              </Field>
              <Field label="Full name">
                <input required className={inputClass} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="V. Kovacs" />
              </Field>
            </div>
          </section>

          <section>
            <h2 className="hud text-fg">02 / Delivery</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Field label="Street / landing pad" className="sm:col-span-2">
                <input required className={inputClass} value={street} onChange={(e) => setStreet(e.target.value)} autoComplete="street-address" placeholder="Level 41, Block C, Kanda" />
              </Field>
              <Field label="City">
                <input required className={inputClass} value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" placeholder="Neo-Kyoto" />
              </Field>
              <Field label="Postal code">
                <input required className={inputClass} value={postal} onChange={(e) => setPostal(e.target.value)} autoComplete="postal-code" placeholder="07-4102" />
              </Field>
              <Field label="Zone" className="sm:col-span-2">
                <select value={zone} onChange={(e) => setZone(e.target.value)} className={inputClass}>
                  {['Sector 07 · Neo-Kyoto', 'Night City · Westbrook', 'Shanghai Arcology', 'Berlin Sprawl · Mitte', 'Orbital Ring · Dock 3'].map((z) => (
                    <option key={z} value={z}>
                      {z}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
          </section>

          <section>
            <h2 className="hud text-fg">03 / Payment</h2>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {[
                { key: 'escrow', title: 'Encrypted escrow', body: 'Funds release on delivery' },
                { key: 'credit', title: 'Corporate credit', body: 'Net 30 · invoice to entity' },
              ].map((method) => (
                <button
                  key={method.key}
                  type="button"
                  onClick={() => setPayment(method.key)}
                  aria-pressed={payment === method.key}
                  className={`border p-4 text-left transition-colors ${payment === method.key ? 'border-accent bg-accent-soft/50' : 'border-line hover:border-line-strong'}`}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="text-[14px] font-medium">{method.title}</span>
                    <span className={`grid size-4 place-items-center rounded-full border ${payment === method.key ? 'border-accent' : 'border-line-strong'}`}>
                      {payment === method.key && <span className="size-2 rounded-full bg-accent" />}
                    </span>
                  </span>
                  <span className="mt-1 block font-mono text-[10.5px] uppercase tracking-[0.1em] text-faint">{method.body}</span>
                </button>
              ))}
            </div>
            <p className="mt-3 flex items-start gap-2 border border-line bg-surface/50 p-4 text-[12.5px] leading-relaxed text-muted">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-accent" />
              Demo checkout. No payment is taken, no card is collected and no unit ships. A reference is issued so you can see the flow.
            </p>
          </section>

          {state === 'error' && <p className="border border-accent-2/40 bg-accent-2/5 p-3 text-[13px] text-accent-2">{error}</p>}

          <Button type="submit" size="lg" loading={state === 'sending'} className="w-full sm:w-auto">
            Authorise manifest · {money(total)}
          </Button>
        </form>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="border border-line bg-surface/60">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="hud text-fg">Manifest</h2>
              <span className="hud text-faint">{cart.count} units</span>
            </div>
            <ul className="divide-y divide-line px-5">
              {cart.items.map((item) => (
                <li key={`${item.slug}-${item.option ?? ''}`} className="flex items-center gap-4 py-4">
                  <span className="image-frame relative size-14 shrink-0 border border-line">
                    <img src={item.product.image} alt="" className="size-full object-cover" />
                    <span className="absolute -right-1.5 -top-1.5 grid min-w-5 place-items-center bg-accent px-1 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-[#04070b]">{item.quantity}</span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13.5px] font-medium">{item.product.name}</span>
                    {item.option && <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-faint">{item.option}</span>}
                  </span>
                  <span className="font-mono text-[12px] tabular-nums">{money(item.product.price * item.quantity)}</span>
                </li>
              ))}
            </ul>

            <div className="border-t border-line px-5 py-4">
              <div className="flex gap-2">
                <label className="flex-1">
                  <span className="sr-only">Promo code</span>
                  <input value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="Promo code" className="h-10 w-full rounded-[3px] border border-line-strong bg-bg px-3 font-mono text-[11px] uppercase tracking-[0.08em] placeholder:text-faint focus:border-accent focus:outline-none" />
                </label>
                <button type="button" onClick={applyPromo} className="h-10 rounded-[3px] border border-line-strong px-3 font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted transition-colors hover:border-accent hover:text-accent">
                  Apply
                </button>
              </div>
              {promoError ? <p className="mt-2 text-[12px] text-accent-2">{promoError}</p> : discountRate > 0 ? <p className="mt-2 text-[12px] text-acid">Code applied · {Math.round(discountRate * 100)}% cleared</p> : <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-faint">Try NEON10</p>}
            </div>

            <dl className="flex flex-col gap-2 border-t border-line px-5 py-4 text-[13.5px]">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="font-mono tabular-nums">{money(cart.subtotal)}</dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-acid">
                  <dt>Clearance</dt>
                  <dd className="font-mono tabular-nums">−{money(discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-muted">Drone delivery</dt>
                <dd className="font-mono tabular-nums">{shipping === 0 ? 'Free' : money(shipping)}</dd>
              </div>
              <div className="mt-2 flex justify-between border-t border-line pt-3 text-[16px]">
                <dt className="hud pt-1 text-fg">Total</dt>
                <dd className="font-mono tabular-nums">{money(total)}</dd>
              </div>
            </dl>
            <div className="border-t border-line px-5 py-3">
              <p className="hud flex items-center justify-between text-faint">
                Clearance remaining
                <span className="text-muted">{money(PROCUREMENT_LIMIT - total)}</span>
              </p>
            </div>
          </div>
        </aside>
      </div>
    </Container>
  )
}

export function OrderConfirmed() {
  const { reference } = useParams()
  const { state } = useLocation() as { state?: OrderRecord }
  const order = state ?? readOrders().find((o) => o.reference === reference)

  return (
    <Container className="pt-16 sm:pt-24">
      <div className="mx-auto max-w-xl">
        <div className="border border-line bg-surface/50 p-6 sm:p-8">
          <span className="grid size-12 place-items-center border border-accent bg-accent-soft text-accent">
            <Check className="size-5" />
          </span>
          <p className="hud mt-5 text-accent">Manifest authorised</p>
          <h1 className="font-display mt-2 text-[38px] leading-[0.92] sm:text-[48px]">Transaction complete</h1>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            Demo reference <span className="font-mono text-fg">{reference}</span>. No payment was taken and no unit ships — this is the full checkout flow running locally.
          </p>

          {order ? (
            <>
              <dl className="mt-6 divide-y divide-line border-y border-line">
                {order.items.map((item) => (
                  <div key={`${item.slug}-${item.option ?? ''}`} className="flex items-center gap-3 py-3">
                    <span className="image-frame size-12 shrink-0 border border-line">
                      <img src={item.image} alt="" className="size-full object-cover" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13.5px]">{item.name}</p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
                        ×{item.quantity}
                        {item.option ? ` · ${item.option}` : ''}
                      </p>
                    </div>
                    <p className="font-mono text-[12px] tabular-nums">{money(item.price * item.quantity)}</p>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex items-center justify-between">
                <span className="hud text-faint">Total cleared</span>
                <span className="font-mono text-[16px] tabular-nums">{money(order.total)}</span>
              </div>
              <p className="hud mt-2 text-faint">Delivery to {order.city || 'your zone'} · escrow held</p>
            </>
          ) : (
            <p className="mt-6 border border-line bg-bg p-4 text-[13px] text-muted">This receipt was stored in another browser session, so its line items are not shown.</p>
          )}

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/shop" size="md" className="flex-1">
              Back to the vault
            </ButtonLink>
            <ButtonLink to="/" size="md" variant="secondary" className="flex-1">
              Home
            </ButtonLink>
          </div>
        </div>
        <p className="mt-6 text-center font-mono text-[10.5px] uppercase tracking-[0.12em] text-faint">
          Questions? <Link to="/about" className="text-muted underline underline-offset-4 hover:text-accent">Open a channel</Link>
        </p>
      </div>
    </Container>
  )
}
