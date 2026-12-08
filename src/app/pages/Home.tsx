import { motion } from 'motion/react'
import { ArrowRight, Crosshair, Fingerprint, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router'

import { categories, featured, newArrivals, PROCUREMENT_LIMIT } from '../../data/products'
import { ProductCard } from '../components/ProductCard'
import { ButtonLink, Container, Reveal, SectionTitle } from '../components/ui'

const ease = [0.22, 1, 0.36, 1] as const

const guarantees = [
  { icon: Crosshair, title: 'Drone delivery', body: 'Sealed, tracked and on your roof in 72 hours.' },
  { icon: ShieldCheck, title: '30-cycle warranty', body: 'Parts, labour and firmware, no fine print.' },
  { icon: Fingerprint, title: 'Encrypted escrow', body: 'Funds release only when the unit is fitted.' },
]

export function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <img src="/images/hero.jpg" alt="" className="absolute inset-0 size-full object-cover opacity-60" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/90 to-bg/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/50" />
        <div className="bg-grid absolute inset-0 opacity-30" />
        <span className="absolute right-6 top-6 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-accent/70 lg:block">36.2048° N / 138.2529° E<br />Sector 07 · rain 14°C</span>

        <Container className="relative py-20 sm:py-28 lg:py-36">
          <div className="max-w-[880px]">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="hud inline-flex items-center gap-2 border border-accent/30 bg-bg/60 px-3 py-2 text-accent backdrop-blur"
            >
              <span className="size-1.5 animate-blink bg-accent" />
              Neonforge · clearance ${(PROCUREMENT_LIMIT / 1_000_000).toFixed(1)}M
            </motion.div>

            <h1 className="font-display mt-6 text-[52px] leading-[0.86] tracking-[-0.035em] sm:text-[84px] lg:text-[104px]">
              {['Chrome for', 'the coming', 'century'].map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="block"
                    initial={{ y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.1 + i * 0.09, ease }}
                  >
                    {i === 0 ? (
                      <>
                        <span className="text-accent glow-cyan">Chrome</span> for
                      </>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45, ease }} className="mt-7 max-w-xl text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">
              A private showroom of cybernetic hardware. Optics, implants, exoframes and orbital uplinks — built in small batches, fitted by people who sign their work.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55, ease }} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="/shop" size="lg" className="w-full sm:w-auto">
                Enter the vault
                <ArrowRight />
              </ButtonLink>
              <ButtonLink to="/about" size="lg" variant="secondary" className="w-full sm:w-auto">
                Read the dossier
              </ButtonLink>
            </motion.div>

            <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.7 }} className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6">
              {[
                ['10', 'Units in vault'],
                ['$1.0M', 'Clearance / order'],
                ['72h', 'Drone delivery'],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="hud text-faint">{label}</dt>
                  <dd className="mt-1.5 font-mono text-[18px] tracking-tight text-fg">{value}</dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </Container>

        <Link to="/product/halo-cortical-implant" className="group absolute bottom-6 right-6 hidden w-[240px] border border-line bg-bg/80 p-3 backdrop-blur transition-colors hover:border-accent/60 xl:block">
          <div className="flex gap-3">
            <span className="image-frame size-14 shrink-0 border border-line">
              <img src="/images/halo.jpg" alt="" className="size-full object-cover" />
            </span>
            <span className="min-w-0">
              <span className="hud block text-accent-2">Flagship</span>
              <span className="mt-1 block truncate text-[13px] font-medium">Halo implant</span>
              <span className="font-mono text-[11px] text-muted">$145,000</span>
            </span>
          </div>
          <span className="hud mt-3 flex items-center justify-between border-t border-line pt-2 text-faint transition-colors group-hover:text-accent">
            Inspect unit
            <ArrowRight className="size-3" />
          </span>
        </Link>
      </section>

      {/* Disciplines */}
      <section className="border-b border-line">
        <Container className="py-10">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {categories.map((c, i) => (
              <Reveal key={c.key} delay={i * 0.05}>
                <Link to={`/shop?category=${c.key}`} className="group relative block aspect-[4/5] overflow-hidden border border-line">
                  <img src={c.image} alt="" className="size-full object-cover opacity-55 transition-[opacity,transform] duration-700 group-hover:scale-105 group-hover:opacity-80" />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent" />
                  <div className="absolute inset-x-3 bottom-3">
                    <p className="hud text-accent">{c.code}</p>
                    <p className="font-display mt-1 text-[20px] leading-none">{c.label}</p>
                    <p className="mt-1 hidden text-[12px] text-muted sm:block">{c.blurb}</p>
                  </div>
                  <span className="absolute right-3 top-3 grid size-7 place-items-center border border-line-strong text-faint transition-colors group-hover:border-accent group-hover:text-accent">
                    <ArrowRight className="size-3.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-b border-line py-5">
        <div className="flex w-max animate-marquee">
          {Array.from({ length: 2 }).map((_, copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {['Optics', 'Implants', 'Hardware', 'Aerial', 'Apparel'].map((word) => (
                <span key={`${copy}-${word}`} className="flex shrink-0 items-center gap-8 pr-8 font-display text-[38px] uppercase leading-none text-transparent [-webkit-text-stroke:1px_#29334c] sm:text-[52px]">
                  {word}
                  <span className="size-1.5 bg-accent" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* New intake */}
      <section className="pt-20 sm:pt-28">
        <Container>
          <Reveal>
            <SectionTitle
              eyebrow="Fresh intake"
              title="New to the vault"
              action={
                <Link to="/shop" className="hud inline-flex items-center gap-2 text-muted transition-colors hover:text-accent">
                  View all units
                  <ArrowRight className="size-3.5" />
                </Link>
              }
            />
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {newArrivals.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} priority={i < 2} />
            ))}
          </div>
        </Container>
      </section>

      {/* Atelier */}
      <section className="pt-20 sm:pt-28">
        <Container>
          <div className="grid items-stretch gap-4 border border-line bg-surface/40 p-4 lg:grid-cols-2 lg:gap-10 lg:p-6">
            <Reveal className="image-frame relative aspect-[4/3] border border-line">
              <img src="/images/atelier.jpg" alt="Robotic arms assembling cybernetic hardware in the Neonforge atelier" className="size-full object-cover" loading="lazy" />
              <span className="hud absolute left-3 top-3 border border-line bg-bg/80 px-2 py-1.5 text-accent">Atelier · Bay 04</span>
            </Reveal>
            <Reveal delay={0.1} className="flex flex-col justify-center py-4 lg:py-8 lg:pr-10">
              <p className="hud flex items-center gap-2 text-accent"><span className="size-1.5 bg-accent" />The atelier</p>
              <h2 className="font-display mt-4 text-balance text-[36px] leading-[0.95] sm:text-[46px]">Assembled by hand. Audited by machine.</h2>
              <p className="mt-5 text-pretty text-[15px] leading-relaxed text-muted">
                Every unit passes a four-bay build and a 96-hour stress cycle before it is listed. We publish the serial, the technician and the test log for each one. Nothing leaves the atelier without a signature.
              </p>
              <div className="mt-7 grid grid-cols-3 gap-4 border-t border-line pt-6">
                {[
                  ['96h', 'Stress cycle'],
                  ['1:1', 'Technician / unit'],
                  ['04', 'Build bays'],
                ].map(([value, label]) => (
                  <div key={label}>
                    <p className="font-mono text-[20px] text-fg">{value}</p>
                    <p className="hud mt-1 text-faint">{label}</p>
                  </div>
                ))}
              </div>
              <ButtonLink to="/about" variant="secondary" className="mt-7 self-start">
                Inside the atelier
              </ButtonLink>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Vault picks */}
      <section className="pt-20 sm:pt-28">
        <Container>
          <Reveal>
            <SectionTitle eyebrow="Curated by procurement" title="Vault picks" />
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {featured.slice(0, 6).map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* Procurement */}
      <section className="pt-20 sm:pt-28">
        <Container>
          <Reveal>
            <div className="clip-notch relative overflow-hidden border border-line bg-surface p-6 sm:p-10">
              <div className="bg-grid absolute inset-0 opacity-20" />
              <div className="absolute -right-24 -top-24 size-72 rounded-full bg-accent/10 blur-3xl" />
              <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <div className="max-w-xl">
                  <p className="hud flex items-center gap-2 text-accent-2"><span className="size-1.5 bg-accent-2" />Procurement office</p>
                  <h2 className="font-display mt-4 text-[34px] leading-[0.95] sm:text-[44px]">Single-order clearance to one million</h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted">
                    Agencies, security firms and private clients can clear up to ${PROCUREMENT_LIMIT.toLocaleString('en-US')} in one authorised manifest. Escrow, customs and fitting are handled by our office.
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-4">
                  <p className="font-mono text-[44px] leading-none tracking-tight text-accent sm:text-[56px]">$1,000,000</p>
                  <ButtonLink to="/shop" size="lg">
                    Start a manifest
                    <ArrowRight />
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Guarantees */}
      <section className="pt-20 sm:pt-28">
        <Container>
          <ul className="grid gap-6 border-y border-line py-10 sm:grid-cols-3">
            {guarantees.map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 0.06}>
                <li className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center border border-line-strong text-accent">
                    <Icon className="size-4.5" />
                  </span>
                  <div>
                    <p className="hud text-fg">{title}</p>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
