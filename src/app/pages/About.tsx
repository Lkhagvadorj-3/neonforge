import { ButtonLink, Container, Reveal } from '../components/ui'

const principles = [
  ['01', 'Fit before sale', 'We will not sell an implant we would not fit ourselves. Every unit is calibrated to the buyer before it leaves the bay.'],
  ['02', 'Nothing off the books', 'Serial, technician and stress log ship with every unit. If it breaks, we know who built it and when.'],
  ['03', 'Quiet by default', 'No telemetry, no cloud dependency, no back door. Whatever the unit records belongs to the person wearing it.'],
]

export function About() {
  return (
    <Container className="pt-10 sm:pt-16">
      <div className="max-w-4xl">
        <p className="hud flex items-center gap-2 text-accent"><span className="size-1.5 bg-accent" />The dossier</p>
        <h1 className="font-display mt-4 text-balance text-[44px] leading-[0.9] sm:text-[72px]">Four bays. Ten units. No shortcuts.</h1>
        <p className="mt-6 max-w-2xl text-pretty text-[16px] leading-relaxed text-muted">
          Neonforge is a private atelier and showroom in Sector 07. We build, fit and warrant cybernetic hardware for people who need it to work the first time — and every time after that.
        </p>
      </div>

      <Reveal className="relative mt-12 aspect-[16/9] overflow-hidden border border-line">
        <img src="/images/atelier.jpg" alt="The Neonforge atelier floor with robotic assembly arms" className="size-full object-cover" />
        <span className="hud absolute left-4 top-4 border border-line bg-bg/80 px-2 py-1.5 text-accent backdrop-blur">Atelier · Bay 04 · 03:12</span>
        <span className="hud absolute bottom-4 right-4 text-faint">Build log // 2,411 units</span>
      </Reveal>

      <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          <p className="font-display text-[30px] leading-[1.02]">Chrome is a promise. We treat it like one.</p>
          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6">
            {[
              ['2,411', 'Units delivered'],
              ['0.4%', 'Warranty claims'],
              ['04', 'Build bays'],
              ['$1.0M', 'Clearance / order'],
            ].map(([value, label]) => (
              <div key={label}>
                <dd className="font-mono text-[22px] text-fg">{value}</dd>
                <dt className="hud mt-1 text-faint">{label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-5 text-[15px] leading-relaxed text-muted">
          <p>
            We started in 2087 as a repair bench behind a noodle bar, fixing other people's bad installs. Word travelled faster than we could keep up with. Four bays later, the rule has not changed: nothing leaves the atelier without a signature and a test log.
          </p>
          <p>
            Our catalogue is deliberately small. Ten units, each one held for a full 96-hour stress cycle before listing — thermal, impact, signal and pressure. If a batch does not clear, it does not go on the shelf, and we say so on the listing.
          </p>
          <p>
            Procurement runs to $1,000,000 per authorised manifest. Security firms, agencies and private clients can clear multiple units in one order; our office handles escrow, customs and fitting.
          </p>
          <ButtonLink to="/shop" className="mt-2 self-start">
            Enter the vault
          </ButtonLink>
        </Reveal>
      </div>

      <section className="mt-20 border-t border-line pt-10">
        <h2 className="hud text-faint">Operating principles</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {principles.map(([code, title, body], i) => (
            <Reveal key={code} delay={i * 0.07}>
              <div className="h-full border border-line bg-surface/40 p-5">
                <p className="font-mono text-[11px] text-accent">{code}</p>
                <p className="mt-4 font-display text-[22px] leading-none">{title}</p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-4 border border-line bg-surface/40 p-6 sm:grid-cols-2 sm:p-8">
        <div>
          <p className="hud text-accent-2">Procurement office</p>
          <h2 className="font-display mt-3 text-[28px] leading-none">Bulk manifests, handled quietly</h2>
        </div>
        <div className="text-[14px] leading-relaxed text-muted">
          <p>Single-order clearance to $1,000,000. Escrow, customs and fitting included. Response within one cycle.</p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-faint">procurement@neonforge.network · Sector 07</p>
        </div>
      </section>
    </Container>
  )
}
