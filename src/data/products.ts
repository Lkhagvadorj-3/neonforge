// The vault. Images live in public/images; edit this file to change the
// catalogue. Prices are in whole dollars.

export type Category = 'optics' | 'implants' | 'hardware' | 'aerial' | 'apparel'

export const categories: { key: Category; label: string; code: string; image: string; blurb: string }[] = [
  { key: 'optics', label: 'Optics', code: 'OPT', image: '/images/kage9.jpg', blurb: 'See what they cannot' },
  { key: 'implants', label: 'Implants', code: 'BIO', image: '/images/halo.jpg', blurb: 'Wetware, fitted clean' },
  { key: 'hardware', label: 'Hardware', code: 'HDW', image: '/images/nexus7.jpg', blurb: 'Decks, blades, uplinks' },
  { key: 'aerial', label: 'Aerial', code: 'AIR', image: '/images/spectre.jpg', blurb: 'Eyes above the sprawl' },
  { key: 'apparel', label: 'Apparel', code: 'APL', image: '/images/phantom.jpg', blurb: 'Armour you can wear' },
]

export interface Product {
  slug: string
  name: string
  price: number
  compareAt?: number
  category: Category
  image: string
  badge?: 'New' | 'Bestseller' | 'Low stock'
  short: string
  description: string
  details: string[]
  specs: [string, string][]
  materials: string
  options?: { name: string; values: string[] }
  rating: number
  reviews: number
  stock: number
  leadTime: string
  featured?: boolean
}

export const products: Product[] = [
  {
    slug: 'kage-9-optical-array',
    name: 'KAGE-9 Optical Array',
    price: 4850,
    category: 'optics',
    image: '/images/kage9.jpg',
    badge: 'New',
    short: '8K retinal overlay · thermal / LIDAR',
    description:
      'A second pair of eyes that never blinks. The KAGE-9 grafts an 8K retinal overlay onto a titanium temple frame, blending thermal, LIDAR and low-light channels into one clean field of view. Recording is local, encrypted and yours.',
    details: ['Fitted by a licensed ripperdoc in under 90 minutes', 'Five vision channels, switchable by jaw gesture', 'Local 4 TB encrypted buffer, no cloud uplink'],
    specs: [
      ['Sensor', 'Dual 8K retinal CMOS'],
      ['Channels', 'Thermal, LIDAR, low-light, UV, raw'],
      ['Latency', '0.7 ms end to end'],
      ['Mount', 'Grade-5 titanium temple frame'],
      ['Power', 'Inductive, 41 h runtime'],
    ],
    materials: 'Titanium frame, sapphire optic housing, medical-grade polymer seal. Sterile fitting kit included.',
    options: { name: 'Finish', values: ['Stealth', 'Chrome', 'Signal Red'] },
    rating: 4.9,
    reviews: 214,
    stock: 12,
    leadTime: '72 hours',
    featured: true,
  },
  {
    slug: 'oni-carbon-exosuit',
    name: 'ONI Carbon Exosuit',
    price: 28000,
    category: 'apparel',
    image: '/images/oni.jpg',
    badge: 'Bestseller',
    short: 'Ballistic exoframe · 4 h hard vacuum',
    description:
      'Twelve layers of carbon over a servo-assisted frame, cut to move like a second skin. The ONI carries its own atmosphere for four hours, shrugs off small-arms fire, and still fits under a coat.',
    details: ['Sealed for 4 hours of hard vacuum', 'Servo assistance rated at 180 kg lift', 'Field-repairable plate architecture'],
    specs: [
      ['Shell', '12-layer carbon / aramid weave'],
      ['Lift assist', '180 kg dynamic'],
      ['Seal rating', '4 h vacuum, IPX9'],
      ['Weight', '6.4 kg complete'],
      ['Interface', 'Spinal port, standard 6-pin'],
    ],
    materials: 'Carbon fibre, aramid, liquid-metal micro-servos, replaceable ceramic strike plates.',
    options: { name: 'Finish', values: ['Void Black', 'Gunmetal', 'Bone'] },
    rating: 4.8,
    reviews: 87,
    stock: 4,
    leadTime: '9 days',
    featured: true,
  },
  {
    slug: 'spectre-recon-drone',
    name: 'SPECTRE Recon Drone',
    price: 12400,
    category: 'aerial',
    image: '/images/spectre.jpg',
    short: 'Silent quad · 6 h loiter · swarm ready',
    description:
      'A 340-gram shadow with a military sensor stack and no interest in being heard. The SPECTRE loiters for six hours, maps a district in one pass, and links to a swarm of eight without a controller.',
    details: ['6 hour loiter, 40 minute recharge', 'Silent-mode rotors under 22 dB', 'Mesh swarm of up to eight units'],
    specs: [
      ['Frame', '340 g folded carbon'],
      ['Loiter', '6 h / 9 h with tether'],
      ['Sensor', '8K EO + thermal + LIDAR'],
      ['Range', '18 km encrypted mesh'],
      ['Noise', '21 dB in silent mode'],
    ],
    materials: 'Carbon monocoque, titanium gimbal, ceramic bearings.',
    options: { name: 'Configuration', values: ['Standard', 'Dark Ops', 'Survey Bundle'] },
    rating: 4.7,
    reviews: 133,
    stock: 9,
    leadTime: '5 days',
    featured: true,
  },
  {
    slug: 'nexus-7-neural-deck',
    name: 'NEXUS-7 Neural Deck',
    price: 9750,
    category: 'hardware',
    image: '/images/nexus7.jpg',
    badge: 'Low stock',
    short: 'Cold-storage deck · 40 PB · air-gapped',
    description:
      'A deck built for people who read systems for a living. The NEXUS-7 pairs a holographic output plane with 40 petabytes of cold storage and a physical air-gap switch that no daemon can cross.',
    details: ['Holographic 3-plane display', 'Air-gap switch with physical interlock', 'Hot-swappable shard bays'],
    specs: [
      ['Storage', '40 PB cold / 2 PB hot'],
      ['Display', 'Tri-plane volumetric, 4K per plane'],
      ['Ports', '8 shard bays, 2 spinal taps'],
      ['Security', 'Hardware air-gap, zero-trust kernel'],
      ['Power', '72 h internal cell'],
    ],
    materials: 'Anodised aluminium chassis, brass controls, sapphire glass output plane.',
    options: { name: 'Keymap', values: ['QWERTY', 'Dvorak', 'Custom'] },
    rating: 4.9,
    reviews: 61,
    stock: 3,
    leadTime: '6 days',
    featured: true,
  },
  {
    slug: 'ronin-monoblade',
    name: 'RONIN Monoblade',
    price: 7400,
    category: 'hardware',
    image: '/images/ronin.jpg',
    short: 'Mono-molecular edge · 60 cm',
    description:
      'One molecule thick at the edge, folded thirty-two times behind it. The RONIN is quiet, balanced to the gram and comes in a scabbard that reads your grip before the draw.',
    details: ['Mono-molecular edge, field replaceable', 'Grip-sensing scabbard with charge readout', 'Balanced 60 cm blade, 1.1 kg'],
    specs: [
      ['Blade', '60 cm mono-molecular laminate'],
      ['Edge', '0.3 nm at apex'],
      ['Balance', 'One-finger pivot'],
      ['Scabbard', 'Grip-sense, magnetic retention'],
      ['Warranty', '30 cycles, edge re-lamination included'],
    ],
    materials: 'Forged high-carbon laminate, ceramic edge, wrapped synthetic silk handle.',
    rating: 4.8,
    reviews: 44,
    stock: 7,
    leadTime: '4 days',
    featured: true,
  },
  {
    slug: 'halo-cortical-implant',
    name: 'HALO Cortical Implant',
    price: 145000,
    category: 'implants',
    image: '/images/halo.jpg',
    badge: 'New',
    short: 'Neural co-processor · 1.2 PFLOPs',
    description:
      'The flagship. HALO adds a 1.2 petaflop co-processor behind the skull, running thought-speed translation for languages, code and mathematics without a single visible tell. Fitted by our own surgical team.',
    details: ['Surgery and aftercare included in the price', '1.2 PFLOPs sustained, liquid-cooled', 'Zero-latency language and code translation'],
    specs: [
      ['Compute', '1.2 PFLOPs sustained'],
      ['Cooling', 'Closed-loop micro-fluid'],
      ['Interface', 'Cortical mesh, 4,096 channels'],
      ['Recovery', '3 days observed, 9 days rest'],
      ['Support', 'Concierge for 24 cycles'],
    ],
    materials: 'Medical ceramic housing, gold micro-circuitry, biocompatible polymer mesh.',
    rating: 5.0,
    reviews: 19,
    stock: 2,
    leadTime: '21 days',
    featured: true,
  },
  {
    slug: 'phantom-weave-jacket',
    name: 'PHANTOM Weave Jacket',
    price: 2750,
    category: 'apparel',
    image: '/images/phantom.jpg',
    short: 'Adaptive camo · climate cell',
    description:
      'Technical armour that reads as tailoring. The PHANTOM weave shifts tone to match the alley behind you, runs a climate cell at your core temperature, and stows into its own collar.',
    details: ['Adaptive camo across 16 million tones', 'Climate cell with 14 h battery', 'Packs into its own collar'],
    specs: [
      ['Fabric', 'Iridescent technical weave'],
      ['Camo', '16.7M tone adaptive'],
      ['Climate', '14 h active cell'],
      ['Weight', '1.3 kg'],
      ['Care', 'Solvent wash, no tumble'],
    ],
    materials: 'Technical polymer weave, memory-alloy zips, recycled thermal lining.',
    options: { name: 'Size', values: ['S', 'M', 'L', 'XL'] },
    rating: 4.6,
    reviews: 102,
    stock: 18,
    leadTime: '3 days',
  },
  {
    slug: 'aether-orbital-uplink',
    name: 'AETHER Orbital Uplink',
    price: 240000,
    category: 'hardware',
    image: '/images/aether.jpg',
    badge: 'Low stock',
    short: 'Direct orbital relay · 40 Tb/s',
    description:
      'Your own lane to orbit. The AETHER terminal locks a private relay on our low-orbit constellation, delivering 40 terabits a second with no terrestrial hop and no carrier to subpoena.',
    details: ['Private orbital relay, your encryption', '40 Tb/s down, 12 Tb/s up', 'Installed and calibrated by our field team'],
    specs: [
      ['Throughput', '40 Tb/s down / 12 Tb/s up'],
      ['Latency', '4 ms to orbit'],
      ['Constellation', 'Private relay slot, 7-year lease'],
      ['Terminal', 'Chrome sphere, 48 kg'],
      ['Install', 'Two-day site calibration included'],
    ],
    materials: 'Polished chrome alloy, sapphire aperture, phase-array ring.',
    rating: 4.9,
    reviews: 6,
    stock: 1,
    leadTime: '30 days',
  },
  {
    slug: 'voidstep-boots',
    name: 'VOIDSTEP Boots',
    price: 1980,
    category: 'apparel',
    image: '/images/voidstep.jpg',
    short: 'Mag-lock soles · silent tread',
    description:
      'Soles that lock to steel grating and let go without a sound. The VOIDSTEP carries a carbon shank, a silent tread and a cyan underglow you can switch off when the job asks for it.',
    details: ['Mag-lock soles, 240 kg hold', 'Silent tread compound', 'Switchable underglow, 30 h'],
    specs: [
      ['Upper', 'Carbon-reinforced technical leather'],
      ['Sole', 'Mag-lock, 240 kg hold'],
      ['Battery', '30 h underglow'],
      ['Weight', '620 g each'],
      ['Sizes', '39 to 44'],
    ],
    materials: 'Technical leather, carbon shank, magnetic sole array.',
    options: { name: 'Size', values: ['39', '40', '41', '42', '43', '44'] },
    rating: 4.7,
    reviews: 156,
    stock: 22,
    leadTime: '2 days',
  },
  {
    slug: 'kabuki-voice-modulator',
    name: 'KABUKI Voice Modulator',
    price: 1450,
    category: 'implants',
    image: '/images/kabuki.jpg',
    short: 'Sub-dermal · 400 voices',
    description:
      'Four hundred voices in a device the size of a coin, worn at the throat. KABUKI learns cadence, not just pitch, so the lie sounds like someone else entirely.',
    details: ['400 factory voices, unlimited custom captures', 'Sub-dermal adhesive mount', '24 h battery, inductive recharge'],
    specs: [
      ['Voices', '400 factory, unlimited custom'],
      ['Latency', '8 ms'],
      ['Mount', 'Sub-dermal adhesive'],
      ['Battery', '24 h'],
      ['Range', '3 m pickup'],
    ],
    materials: 'Black chrome shell, ceramic grille, medical adhesive pad.',
    rating: 4.5,
    reviews: 78,
    stock: 15,
    leadTime: '3 days',
  },
]

export const bySlug = (slug: string) => products.find((p) => p.slug === slug)
export const featured = products.filter((p) => p.featured)
export const newArrivals = [products[0], products[5], products[2], products[1]]

export const FREE_SHIPPING_AT = 5000
export const PROCUREMENT_LIMIT = 1_000_000
