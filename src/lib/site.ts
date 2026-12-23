export const SITE_NAME = "GuitarCaseFitGuide";
export const SITE_DOMAIN = "GuitarCaseFitGuide.com";
export const SITE_URL = "https://guitarcasefitguide.com";
export const SITE_TAGLINE =
  "Exact Guitar Case & Gig Bag Fit Finder — Search by Model or Instrument Dimensions";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const INFO_PER_HUB_PAGE = 35;
export const MAX_PROJECT_IMAGES = 20;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
  imageTarget: number;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "electric-standard-strat-tele-prs-cases",
    name: "Standard Solid-Body Electric Cases (Strat, Tele, Superstrat & PRS)",
    shortName: "Strat, Tele & PRS",
    eyebrow: "Flat & Contoured Solid-Body Fit",
    description:
      "Manufacturer-confirmed molded ABS cases, rectangular tolex hardshells, and hybrid gig bags for Stratocaster, Telecaster, PRS Custom 24/SE, Ibanez RG, and Jackson Dinky models.",
    transactionalTarget: 110,
    informationalTarget: 160,
    imageTarget: 2,
  },
  {
    id: "single-cut-sg-archtop-angled-headstock-cases",
    name: "Les Paul, SG & 17° Angled-Headstock Electric Cases",
    shortName: "Les Paul & SG",
    eyebrow: "Neck Cradle & Carved-Top Protection",
    description:
      "Elevated neck-support cases built for 14°–17° pitched headstocks and carved archtop bodies on Gibson/Epiphone Les Paul, SG, ESP LTD EC-1000, and single-cut electrics.",
    transactionalTarget: 100,
    informationalTarget: 150,
    imageTarget: 2,
  },
  {
    id: "offset-semi-hollow-hollowbody-cases",
    name: "Offset, Semi-Hollow & Jazz Hollowbody Cases (Jazzmaster, ES-335, Gretsch)",
    shortName: "Offset & Hollowbody",
    eyebrow: "Extended Length & 16\"–17\" Bouts",
    description:
      "Verified fit guides for longer offset electrics (Jazzmaster, Jaguar, Mustang), ES-335/339 semi-hollows, and deep 16\"–17\" Gretsch/Ibanez archtop hollowbodies with Bigsby clearance.",
    transactionalTarget: 100,
    informationalTarget: 150,
    imageTarget: 2,
  },
  {
    id: "extreme-shapes-extended-range-headless-cases",
    name: "Extreme Shapes (V, Explorer, Kelly), Baritone, 7/8-String & Headless Cases",
    shortName: "Extreme & Headless",
    eyebrow: "Non-Standard Footprints & 27\"–30\" Scale",
    description:
      "Oversized rectangular, custom foam-block, and compact headless cases engineered for Flying V, Rhoads, Explorer, Firebird, 27\"–30\" baritones, multiscale 8-strings, and Strandberg models.",
    transactionalTarget: 95,
    informationalTarget: 135,
    imageTarget: 2,
  },
  {
    id: "dreadnought-jumbo-12-string-acoustic-cases",
    name: "Dreadnought, Slope-Shoulder, Jumbo & 12-String Acoustic Cases",
    shortName: "Dreadnought & Jumbo",
    eyebrow: "15.75\"–17\" Bouts & Deep-Body Clearance",
    description:
      "Full-size acoustic hardshell and hybrid fit specs for Martin D-28, Yamaha FG800, Gibson J-45 slope-shoulders, 17\" SJ-200 jumbos, and extended-headstock 12-string guitars.",
    transactionalTarget: 110,
    informationalTarget: 165,
    imageTarget: 2,
  },
  {
    id: "om-auditorium-concert-parlor-travel-acoustic-cases",
    name: "Grand Auditorium, OM, 000, Concert, Parlor & 3/4 Travel Acoustic Cases",
    shortName: "OM, Parlor & Travel",
    eyebrow: "Zero-Rattle Small & Mid-Body Fit",
    description:
      "Precision cavity sizing for Taylor Grand Auditorium (214ce/314ce), Martin 000/OM, Yamaha FS800, Parlor guitars, Taylor GS Mini, and Little Martin LX1 travel acoustics.",
    transactionalTarget: 105,
    informationalTarget: 155,
    imageTarget: 2,
  },
  {
    id: "classical-flamenco-nylon-crossover-cases",
    name: "Classical 4/4, Flamenco, Crossover Nylon & Fractional Size Cases",
    shortName: "Classical & Nylon",
    eyebrow: "52 mm Neck Channels & Slotted Headstocks",
    description:
      "Fit charts for traditional 4/4 Spanish classicals (Cordoba C5/C7, Yamaha C40), flamenco bodies, thin-body crossovers (Cordoba Stage, TOD10N), and 3/4 or 1/2 student sizes.",
    transactionalTarget: 85,
    informationalTarget: 125,
    imageTarget: 2,
  },
  {
    id: "bass-guitar-short-scale-acoustic-bass-cases",
    name: "Electric Bass (P/J, 5/6-String), 30\" Short-Scale & Acoustic Bass Cases",
    shortName: "Bass Guitar Cases",
    eyebrow: "30\" Short-Scale to 37\" Multiscale Fit",
    description:
      "Full-length 46\"–49\" hardshell and gig bag compatibility for Fender Precision/Jazz Bass, Music Man StingRay, Thunderbird, Hofner Violin Bass, Mustang 30\" short-scale, and acoustic basses.",
    transactionalTarget: 105,
    informationalTarget: 155,
    imageTarget: 2,
  },
  {
    id: "flight-ata-tsa-double-gig-bag-cases",
    name: "ATA 300 / TSA Airline Flight Cases, Dual Cases & Hybrid Gig Bags",
    shortName: "Flight & Dual Cases",
    eyebrow: "Air Travel, Touring & Multi-Guitar Carry",
    description:
      "Injection-molded waterproof TSA flight cases, FAA overhead-bin gig bag rules, dual electric/acoustic double cases, and 20–30 mm padded hybrid bags for touring guitarists.",
    transactionalTarget: 100,
    informationalTarget: 145,
    imageTarget: 2,
  },
  {
    id: "guitar-measurement-fit-modification-storage-guides",
    name: "Guitar Measurement Guides, Custom Foam Inserts, Humidity & Case Storage",
    shortName: "Measure & Care",
    eyebrow: "Calipers, Shims, 45–55% RH & Nitro Safety",
    description:
      "Step-by-step guitar measurement protocols, closed-cell Kaizen foam shimming, two-way case humidifiers, nitrocellulose lacquer safety, and multi-case studio storage racks.",
    transactionalTarget: 90,
    informationalTarget: 160,
    imageTarget: 2,
  },
];

export function getClusterById(id: string): ClusterDef | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
