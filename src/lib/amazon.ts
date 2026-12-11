export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  fitStatus: "Manufacturer-Confirmed Fit" | "Dimensional Match" | "Universal Fit Accessory";
  interiorSummary: string;
  features: string[];
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  ctaLabel: string;
  priceRange: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - Spain / Europe (ES): amazon.es with tag=charlielingan-21
 * - USA / Americas / Rest of World (US): amazon.com with tag=charlielingan-20
 */
export function buildAmazonUrl(
  input: { asinUS?: string; asinES?: string; queryUS: string; queryES: string },
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (input.asinES) {
      return `https://www.amazon.es/dp/${input.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(input.queryES)}&tag=${AMAZON_TAG_ES}`;
  }

  if (input.asinUS) {
    return `https://www.amazon.com/dp/${input.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(input.queryUS)}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the user should route to Amazon.es (Spain/Europe) or Amazon.com (USA/Global).
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") return "US";
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const GUITAR_CASE_CATALOG: Record<string, AmazonProductRecommendation> = {
  GATOR_GTSA_GTRELEC: {
    id: "gator-gtsa-gtrelec",
    badge: "Best TSA Molded Solid-Body",
    title: "Gator GTSA-GTRELEC ATA Molded Electric Guitar Case",
    subtitle: "Military-grade polyethylene shell with TSA latches and universal rectangular electric foam cradle.",
    fitStatus: "Manufacturer-Confirmed Fit",
    interiorSummary: "40.2\" L × 12.6\" Lower Bout × 2.5\" Depth",
    features: [
      "Confirmed fit for Fender Stratocaster, Telecaster, PRS Custom 24, and Ibanez RG bodies",
      "Extended-reach protective neck cradle keeps flat and slight-angle headstocks off the floor",
      "TSA-accepted locking center latch + continuous aluminum valance for gate-check durability",
    ],
    queryUS: "Gator GTSA-GTRELEC ATA molded electric guitar case",
    queryES: "Gator GTSA-GTRELEC estuche guitarra electrica TSA",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$169 – $189",
  },
  GATOR_GTSA_GTRLPS: {
    id: "gator-gtsa-gtrlps",
    badge: "Best 17° Angled-Headstock Protection",
    title: "Gator GTSA-GTRLPS ATA Molded Les Paul Guitar Case",
    subtitle: "Form-fitted EPS cavity engineered specifically for carved-top single-cut guitars with angled headstocks.",
    fitStatus: "Manufacturer-Confirmed Fit",
    interiorSummary: "40.4\" L × 13.0\" Lower Bout × 3.25\" Depth",
    features: [
      "Elevated neck cradle suspends 14°–17° Gibson/Epiphone headstocks cleanly above cavity base",
      "Contoured lid arch clears carved maple tops and Tune-o-Matic bridge height without pressure",
      "Impact-resistant molded polyethylene outer shell with red plush tricot interior",
    ],
    queryUS: "Gator GTSA-GTRLPS molded Les Paul guitar case",
    queryES: "Gator GTSA-GTRLPS estuche guitarra Les Paul",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$179 – $199",
  },
  GATOR_GTSA_GTR335: {
    id: "gator-gtsa-gtr335",
    badge: "Best Semi-Hollow 16\" Bout Case",
    title: "Gator GTSA-GTR335 ATA Molded Semi-Hollow Guitar Case",
    subtitle: "Wide 16.5\" lower-bout cavity and deep archtop clearance for ES-335, Casino, and Artcore guitars.",
    fitStatus: "Manufacturer-Confirmed Fit",
    interiorSummary: "42.5\" L × 16.5\" Lower Bout × 4.0\" Depth",
    features: [
      "Accommodates full 16\" semi-hollow lower bouts that physically jam standard electric cases",
      "Deep interior height clears archtop bridges, stop-tailpieces, and folded Bigsby vibrato arms",
      "TSA-approved center latch and Ergo-Grip injection-molded carry handle",
    ],
    queryUS: "Gator GTSA-GTR335 semi hollow electric guitar case",
    queryES: "Gator GTSA-GTR335 estuche guitarra semi hueca 335",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$189 – $219",
  },
  GATOR_GW_EXTREME: {
    id: "gator-gw-extreme",
    badge: "Best Extreme Shape Custom-Block Case",
    title: "Gator GW-EXTREME Wood Case for Flying V, Explorer & Radical Shapes",
    subtitle: "Oversized plywood vault with repositionable hook-and-loop foam blocks for angular wings and horns.",
    fitStatus: "Dimensional Match",
    interiorSummary: "47.75\" L × 17.5\" W × 3.0\" Depth",
    features: [
      "Movable plush foam blocks lock Flying V, Jackson Rhoads, Explorer, Kelly, and Warlock wings",
      "Heavy-duty 5-ply wood construction resists wing-tip crushing during van transport",
      "Extra 47.75\" internal length easily accommodates 27\"–28\" baritone & extended headstocks",
    ],
    queryUS: "Gator GW-EXTREME wood case Flying V Explorer",
    queryES: "Gator GW-EXTREME estuche guitarra Flying V Explorer",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$179 – $209",
  },
  GATOR_GTSA_GTRDREAD: {
    id: "gator-gtsa-gtrdread",
    badge: "Best Dreadnought Acoustic Hardshell",
    title: "Gator GTSA-GTRDREAD ATA Molded Dreadnought Acoustic Case",
    subtitle: "Crushed-plush EPS interior shaped to full-depth 6- and 12-string steel-string dreadnought guitars.",
    fitStatus: "Manufacturer-Confirmed Fit",
    interiorSummary: "42.1\" L × 16.0\" Lower Bout × 5.2\" Depth",
    features: [
      "Confirmed fit for Martin D-18/D-28, Yamaha FG800, Taylor 110e/210e, and Fender CD-60S",
      "Full 5.2\" body-depth cavity prevents lid compression on arched backs and high acoustic saddles",
      "Surface-mounted impact diversion housing protects TSA latches during baggage handling",
    ],
    queryUS: "Gator GTSA-GTRDREAD dreadnought acoustic guitar case",
    queryES: "Gator GTSA-GTRDREAD estuche guitarra acustica dreadnought",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$189 – $209",
  },
  CROSSROCK_OM_GA_CASE: {
    id: "crossrock-om-ga-case",
    badge: "Best OM / 000 & Grand Auditorium Fit",
    title: "Crossrock Relief Series Contoured OM / 000 & Auditorium Hardshell Case",
    subtitle: "Snug 15.2\"–16.0\" sculpted acoustic cavity that eliminates dangerous lateral rattle on mid-size bodies.",
    fitStatus: "Manufacturer-Confirmed Fit",
    interiorSummary: "41.5\" L × 15.6\" Lower Bout × 4.6\" Depth",
    features: [
      "Sized specifically for Martin 000/OM, Taylor x14ce Grand Auditorium, and Yamaha FS800 bodies",
      "High-density padded neck brace prevents downward headstock shock during drops",
      "Thick plush lining with lidded accessory compartment for hygrometer and 2-way humidity packs",
    ],
    queryUS: "Crossrock OM 000 Grand Auditorium acoustic guitar hardshell case",
    queryES: "Crossrock estuche guitarra acustica OM Auditorium",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$149 – $189",
  },
  CORDOBA_HUMICASE_CLASSICAL: {
    id: "cordoba-humicase-classical",
    badge: "Best 4/4 Classical & Slotted Headstock",
    title: "Cordoba Deluxe Hardshell / HumiCase for 4/4 Classical & Flamenco Guitars",
    subtitle: "Wide 52 mm neck channel and built-in humidification architecture for solid cedar and spruce tops.",
    fitStatus: "Manufacturer-Confirmed Fit",
    interiorSummary: "39.8\" L × 14.9\" Lower Bout × 4.3\" Depth",
    features: [
      "Accommodates wide 52 mm classical nuts and backward-angled slotted headstocks without binding",
      "Snug 14.9\" lower bout prevents classical bodies from sliding inside oversized dreadnought shells",
      "Tight gasketed rim helps stabilize 45%–55% relative humidity for thin classical soundboards",
    ],
    queryUS: "Cordoba classical guitar hardshell case 4/4",
    queryES: "Cordoba estuche rigido guitarra clasica 4/4",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$139 – $199",
  },
  GATOR_GTSA_GTRBASS: {
    id: "gator-gtsa-gtrbass",
    badge: "Best Long-Scale Electric Bass Vault",
    title: "Gator GTSA-GTRBASS ATA Molded Electric Bass Guitar Case",
    subtitle: "Full 48.0\" internal length for 34\" and 35\" scale 4- and 5-string electric basses.",
    fitStatus: "Manufacturer-Confirmed Fit",
    interiorSummary: "48.0\" L × 13.8\" Lower Bout × 2.5\" Depth",
    features: [
      "Confirmed fit for Fender Precision Bass, Jazz Bass, Music Man StingRay, and Ibanez SR models",
      "Long neck support channel stabilizes heavy 5-string bass headstocks against whip stress",
      "TSA-accepted locking center latch + heavy-duty aluminum valance",
    ],
    queryUS: "Gator GTSA-GTRBASS molded electric bass guitar case",
    queryES: "Gator GTSA-GTRBASS estuche rigido bajo electrico",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$189 – $219",
  },
  MONO_M80_VERTIGO: {
    id: "mono-m80-vertigo",
    badge: "Best Hybrid Touring Gig Bag",
    title: "MONO M80 Vertigo Top-Loading Hybrid Guitar Case",
    subtitle: "ABS-reinforced Headlock neck suspension and molded rubber Boot outperforming budget plywood cases.",
    fitStatus: "Dimensional Match",
    interiorSummary: "41.5\" L × 14.5\" Lower Bout × 3.0\" Depth",
    features: [
      "Automatic Headlock jaws clamp around the nut to protect both flat and 17° angled headstocks",
      "Waterproof Sharkskin outer shell + molded industrial rubber Boot absorbs vertical strap-pin drops",
      "Top-loading zip design lets you extract the guitar upright in cramped rehearsal rooms or cabins",
    ],
    queryUS: "MONO M80 Vertigo electric guitar hybrid case gig bag",
    queryES: "MONO M80 Vertigo funda semirrigida guitarra electrica",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$249 – $279",
  },
  DADDARIO_HUMIDIPAK_KIT: {
    id: "daddario-humidipak-kit",
    badge: "Best 2-Way Case Humidity Control",
    title: "D'Addario Humidipak Maintain Two-Way Guitar Case Humidification System",
    subtitle: "Maintenance-free Boveda 49% RH two-way packs that both add and absorb moisture inside closed cases.",
    fitStatus: "Universal Fit Accessory",
    interiorSummary: "Maintains 45%–50% RH inside any hardshell or hybrid case",
    features: [
      "Automatically releases or absorbs water vapor to prevent winter top cracks and summer belly bulge",
      "Soft mesh pouches drape safely across soundhole strings and headstock space with zero drips",
      "Safe for nitrocellulose lacquer finishes when paired with a digital case hygrometer",
    ],
    queryUS: "D'Addario Humidipak Maintain guitar case humidity system",
    queryES: "D'Addario Humidipak Maintain humidificador estuche guitarra",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$24 – $34",
  },
};

export function getClusterAmazonProduct(clusterId: string): AmazonProductRecommendation {
  const map: Record<string, AmazonProductRecommendation> = {
    "electric-standard-strat-tele-prs-cases": GUITAR_CASE_CATALOG.GATOR_GTSA_GTRELEC,
    "single-cut-sg-archtop-angled-headstock-cases": GUITAR_CASE_CATALOG.GATOR_GTSA_GTRLPS,
    "offset-semi-hollow-hollowbody-cases": GUITAR_CASE_CATALOG.GATOR_GTSA_GTR335,
    "extreme-shapes-extended-range-headless-cases": GUITAR_CASE_CATALOG.GATOR_GW_EXTREME,
    "dreadnought-jumbo-12-string-acoustic-cases": GUITAR_CASE_CATALOG.GATOR_GTSA_GTRDREAD,
    "om-auditorium-concert-parlor-travel-acoustic-cases": GUITAR_CASE_CATALOG.CROSSROCK_OM_GA_CASE,
    "classical-flamenco-nylon-crossover-cases": GUITAR_CASE_CATALOG.CORDOBA_HUMICASE_CLASSICAL,
    "bass-guitar-short-scale-acoustic-bass-cases": GUITAR_CASE_CATALOG.GATOR_GTSA_GTRBASS,
    "flight-ata-tsa-double-gig-bag-cases": GUITAR_CASE_CATALOG.MONO_M80_VERTIGO,
    "guitar-measurement-fit-modification-storage-guides": GUITAR_CASE_CATALOG.DADDARIO_HUMIDIPAK_KIT,
  };
  return map[clusterId] || GUITAR_CASE_CATALOG.GATOR_GTSA_GTRELEC;
}
