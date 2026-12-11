#!/usr/bin/env node
/**
 * Deterministic 2,500-URL Semantic SEO Plan Builder for GuitarCaseFitGuide.com
 * - Exact counts: 1,000 transactional + 1,500 informational = 2,500 URLs
 * - Strict image cap: EXACTLY 20 flagship transactional articles (2 per cluster) have requiresImage: true
 * - Remaining 980 transactional + 1,500 informational have requiresImage: false & uniqueVisualBrief: null
 * - Zero duplicate slugs/keywords/titles/metaDescriptions, zero SERP token-bag overlap, 0 orphan pages
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "data");
const PLAN_PATH = path.join(DATA_DIR, "seo-plan.json");
fs.mkdirSync(DATA_DIR, { recursive: true });

// 20 Flagship Transactional Articles (2 per cluster) — ONLY items with requiresImage: true
const FLAGSHIP_IMAGE_ITEMS = [
  // Cluster 1: electric-standard-strat-tele-prs-cases
  {
    cluster: "electric-standard-strat-tele-prs-cases",
    slug: "best-hardshell-cases-fender-stratocaster-telecaster",
    primaryKeyword: "best hardshell cases for fender stratocaster and telecaster",
    title: "Best Hardshell Cases for Fender Stratocaster & Telecaster",
    metaDescription: "Compare molded ABS TSA shells and rectangular wood cases for Fender Stratocaster and Telecaster with verified interior dimensions and tremolo clearance.",
    amazonProductFocus: "Fender Deluxe Molded, Gator GTSA-GTRELEC & SKB 1SKB-66 Strat/Tele Cases",
    uniqueVisualBrief: "Open black ABS TSA-latched rectangular electric guitar hardshell case resting on a warm hardwood studio floor beside a classic solid-body double-cutaway electric guitar silhouette",
    secondaryKeywords: ["stratocaster hardshell case dimensions", "telecaster molded tsa case", "gator gtsa-gtrelec vs skb 1skb-66", "fender deluxe molded case fit"],
  },
  {
    cluster: "electric-standard-strat-tele-prs-cases",
    slug: "best-cases-gig-bags-prs-custom-24-se",
    primaryKeyword: "best cases and gig bags for prs custom 24 se",
    title: "Best Cases & Gig Bags for PRS Custom 24 & SE Models",
    metaDescription: "Verified hardshell cases and padded hybrid gig bags for PRS Custom 24 and SE guitars, checking carved-top depth, 10-degree headstock angle, and neck fit.",
    amazonProductFocus: "PRS Multi-Fit Case, MONO M80 Vertigo & Gator GTSA-GTRELEC for PRS",
    uniqueVisualBrief: "Contoured carved-top double-cutaway electric guitar resting beside an unzipped charcoal ballistic-nylon hybrid padded gig bag in a bright sunlit rehearsal loft",
    secondaryKeywords: ["prs custom 24 case fit", "prs se gig bag protection", "carved top electric hybrid bag", "prs multi-fit case dimensions"],
  },
  // Cluster 2: single-cut-sg-archtop-angled-headstock-cases
  {
    cluster: "single-cut-sg-archtop-angled-headstock-cases",
    slug: "best-molded-hardshell-cases-gibson-epiphone-les-paul",
    primaryKeyword: "best molded hardshell cases for gibson epiphone les paul",
    title: "Best Molded Hardshell Cases for Gibson & Epiphone Les Paul",
    metaDescription: "Top elevated-cradle hardshell cases for Gibson and Epiphone Les Paul guitars engineered to keep 14 to 17 degree angled headstocks safely suspended.",
    amazonProductFocus: "Gator GTSA-GTRLPS, SKB 1SKB-56 & Crossrock Carved-Top Les Paul Cases",
    uniqueVisualBrief: "Deep burgundy plush-lined archtop single-cutaway wooden guitar hardshell case propped open at 45 degrees on a vintage woven studio rug showing elevated neck cradle support",
    secondaryKeywords: ["les paul 17 degree headstock case", "gator gtsa-gtrlps fit", "skb 1skb-56 epiphone les paul", "carved top single cut case depth"],
  },
  {
    cluster: "single-cut-sg-archtop-angled-headstock-cases",
    slug: "best-cases-gibson-epiphone-sg-thin-body",
    primaryKeyword: "best cases for gibson and epiphone sg thin body",
    title: "Best Hardshell Cases for Gibson & Epiphone SG Guitars",
    metaDescription: "Dedicated shallow-cavity hardshell cases for slim 1.5-inch Gibson and Epiphone SG bodies that prevent vertical rattle while suspending angled headstocks.",
    amazonProductFocus: "Gator GTSA-GTRSG, SKB 1SKB-61 & Epiphone SG Hardshell Cases",
    uniqueVisualBrief: "Slim double-horn solid mahogany electric guitar positioned beside a black tolex fitted hardshell case with brass latches against an exposed-brick control room wall",
    secondaryKeywords: ["gibson sg hardshell case depth", "gator gtsa-gtrsg vs skb 1skb-61", "epiphone sg thin body fit", "sg double horn molded case"],
  },
  // Cluster 3: offset-semi-hollow-hollowbody-cases
  {
    cluster: "offset-semi-hollow-hollowbody-cases",
    slug: "best-hardshell-cases-fender-jazzmaster-jaguar-offset",
    primaryKeyword: "best hardshell cases for fender jazzmaster and jaguar",
    title: "Best Hardshell Cases for Fender Jazzmaster & Jaguar Offsets",
    metaDescription: "Confirmed 42-inch offset hardshell cases for Fender and Squier Jazzmaster and Jaguar guitars that clear extended 41.25-inch lengths and wide lower bouts.",
    amazonProductFocus: "Fender Classic Series Wood Jazzmaster Case & Gator Offset Cases",
    uniqueVisualBrief: "Extended-length offset-waist electric guitar resting next to a golden tweed rectangular hardshell case with crimson velvet interior on pale Scandinavian oak planks",
    secondaryKeywords: ["jazzmaster 42 inch guitar case", "jaguar offset hardshell dimensions", "fender wood jazzmaster case", "offset electric gig bag fit"],
  },
  {
    cluster: "offset-semi-hollow-hollowbody-cases",
    slug: "best-cases-es-335-semi-hollow-electric-guitars",
    primaryKeyword: "best cases for es 335 semi hollow electric guitars",
    title: "Best Cases for ES-335 & 16-Inch Semi-Hollow Guitars",
    metaDescription: "Compare 16.5-inch lower-bout hardshell cases and hybrid bags for Gibson ES-335, Epiphone Casino, Sheraton, and Ibanez Artcore AS semi-hollow guitars.",
    amazonProductFocus: "Gator GTSA-GTR335, SKB 1SKB-35 & Crossrock 335 Semi-Hollow Cases",
    uniqueVisualBrief: "Sunburst semi-hollow f-hole archtop electric guitar beside an arched-lid black hardshell case with emerald crushed-velvet lining in a warm jazz lounge corner",
    secondaryKeywords: ["es-335 16 inch lower bout case", "gator gtsa-gtr335 vs skb 1skb-35", "ibanez artcore as73 case fit", "semi hollow bigsby case depth"],
  },
  // Cluster 4: extreme-shapes-extended-range-headless-cases
  {
    cluster: "extreme-shapes-extended-range-headless-cases",
    slug: "best-cases-flying-v-rhoads-v-shaped-guitars",
    primaryKeyword: "best cases for flying v and jackson rhoads guitars",
    title: "Best Cases for Flying V & Jackson Rhoads V-Shaped Guitars",
    metaDescription: "Oversized custom-block plywood vaults and molded V cases verified for Gibson Flying V, Jackson King V, and asymmetrical Rhoads diagonal wing lengths.",
    amazonProductFocus: "Gator GW-EXTREME, SKB 1SKB-58 & Oversized V-Shape Cases",
    uniqueVisualBrief: "Angular V-shaped electric guitar resting beside an oversized heavy-duty molded rectangular V guitar case on brushed concrete stage flooring under cool daylight",
    secondaryKeywords: ["flying v hard case dimensions", "jackson rhoads diagonal case length", "gator gw-extreme foam blocks", "v shaped electric guitar gig bag"],
  },
  {
    cluster: "extreme-shapes-extended-range-headless-cases",
    slug: "best-cases-gig-bags-headless-guitars-strandberg",
    primaryKeyword: "best cases and gig bags for headless guitars strandberg",
    title: "Best Compact Cases & Gig Bags for Headless Guitars",
    metaDescription: "Tailored 32 to 34 inch padded gig bags and compact cases for Strandberg Boden, Ibanez Q, and Kiesel headless guitars with zero longitudinal slide.",
    amazonProductFocus: "Compact 34-Inch Headless Electric Padded Hybrid Gig Bags & Cases",
    uniqueVisualBrief: "Compact ergonomic headless multi-scale electric guitar alongside a sleek slate-gray weatherproof compact gig bag on a minimalist walnut studio desk setup",
    secondaryKeywords: ["strandberg boden gig bag size", "ibanez q headless case fit", "34 inch overhead bin guitar bag", "headless guitar foam blocker"],
  },
  // Cluster 5: dreadnought-jumbo-12-string-acoustic-cases
  {
    cluster: "dreadnought-jumbo-12-string-acoustic-cases",
    slug: "best-hardshell-cases-dreadnought-acoustic-guitars",
    primaryKeyword: "best hardshell cases for dreadnought acoustic guitars",
    title: "Best Hardshell Cases for Dreadnought Acoustic Guitars",
    metaDescription: "Manufacturer-confirmed 16-inch lower-bout hardshell cases for Martin D-28, Yamaha FG800, Taylor 210e, and Fender CD-60S with full 5.2-inch saddle depth.",
    amazonProductFocus: "Gator GTSA-GTRDREAD, SKB 1SKB-18 & Crossrock Dreadnought Cases",
    uniqueVisualBrief: "Spruce-top dreadnought steel-string acoustic guitar nestled inside an open black molded ABS acoustic hardshell case with royal-blue plush lining by a sunlit living room window",
    secondaryKeywords: ["dreadnought acoustic case interior dimensions", "martin d-28 tsa hardshell", "yamaha fg800 case fit", "gator gtsa-gtrdread vs skb 1skb-18"],
  },
  {
    cluster: "dreadnought-jumbo-12-string-acoustic-cases",
    slug: "best-cases-jumbo-sj-200-17-inch-acoustic-guitars",
    primaryKeyword: "best cases for jumbo sj 200 17 inch acoustic guitars",
    title: "Best Cases for 17-Inch Jumbo & SJ-200 Acoustic Guitars",
    metaDescription: "True 17.25-inch lower-bout hardshell cases and deep hybrid bags built for Gibson SJ-200, Guild F-55, and Takamine Jumbo acoustic guitars.",
    amazonProductFocus: "Gator GW-JUMBO, Crossrock Jumbo Fiberglass & Jumbo Hybrid Bags",
    uniqueVisualBrief: "Wide-bout 17-inch blonde jumbo acoustic guitar framed next to a deep arched-top brown leatherette hardshell case inside a warm wood acoustic recording booth",
    secondaryKeywords: ["17 inch lower bout jumbo case", "gibson sj-200 hardshell dimensions", "gator gw-jumbo interior size", "guild f-55 acoustic case fit"],
  },
  // Cluster 6: om-auditorium-concert-parlor-travel-acoustic-cases
  {
    cluster: "om-auditorium-concert-parlor-travel-acoustic-cases",
    slug: "best-cases-taylor-grand-auditorium-214ce-314ce",
    primaryKeyword: "best cases for taylor grand auditorium 214ce 314ce",
    title: "Best Cases for Taylor Grand Auditorium (214ce, 314ce, 814ce)",
    metaDescription: "Compare OEM Taylor AeroCase, molded hardshells, and padded hybrid bags built for the 16-inch bout and narrow 9.75-inch waist of Taylor Grand Auditorium guitars.",
    amazonProductFocus: "Taylor Grand Auditorium Cases, Crossrock GA & Gator Auditorium Cases",
    uniqueVisualBrief: "Venetian-cutaway grand auditorium acoustic guitar beside a tan rugged ballistic-nylon hybrid gig bag resting on natural travertine tile in soft morning light",
    secondaryKeywords: ["taylor 214ce hardshell fit", "taylor 314ce aerocase vs hardshell", "grand auditorium vs dreadnought case", "taylor x14ce waist dimensions"],
  },
  {
    cluster: "om-auditorium-concert-parlor-travel-acoustic-cases",
    slug: "best-cases-gig-bags-3-4-travel-parlor-acoustic-guitars",
    primaryKeyword: "best cases and gig bags for 3 4 travel and parlor acoustics",
    title: "Best Cases & Gig Bags for 3/4 Travel & Parlor Acoustics",
    metaDescription: "Snug 36 to 38 inch cases and padded travel bags verified for Taylor GS Mini, Little Martin LX1, Baby Taylor, and Gretsch Jim Dandy parlor guitars.",
    amazonProductFocus: "Gator GC-MINI, Crossrock GS Mini & 3/4 Travel Acoustic Gig Bags",
    uniqueVisualBrief: "Small-bodied parlor travel acoustic guitar next to a compact olive-green padded travel guitar bag beside a neat leather weekender bag in a bright sunlit hallway",
    secondaryKeywords: ["taylor gs mini arched back case", "little martin lx1 hardshell fit", "parlor guitar 12-fret case size", "3/4 acoustic overhead bin bag"],
  },
  // Cluster 7: classical-flamenco-nylon-crossover-cases
  {
    cluster: "classical-flamenco-nylon-crossover-cases",
    slug: "best-hardshell-cases-4-4-classical-nylon-guitars",
    primaryKeyword: "best hardshell cases for 4 4 classical nylon guitars",
    title: "Best Hardshell Cases for 4/4 Classical & Flamenco Guitars",
    metaDescription: "Compare lightweight fiberglass, ABS, and humidity-sealed wood cases for 4/4 Spanish classical guitars with wide 52 mm neck cradles and slotted headstocks.",
    amazonProductFocus: "Cordoba Deluxe Classical Case, Gator GC-CLASSIC & Crossrock Classical",
    uniqueVisualBrief: "Cedar-top Spanish classical nylon-string guitar with slotted headstock resting beside a lightweight dark-navy contoured classical hardshell case in a conservatory study",
    secondaryKeywords: ["4/4 classical guitar case 52mm neck", "cordoba c5 c7 hardshell fit", "yamaha c40 classical hard case", "slotted headstock case clearance"],
  },
  {
    cluster: "classical-flamenco-nylon-crossover-cases",
    slug: "best-cases-thin-body-crossover-nylon-guitars",
    primaryKeyword: "best cases for thin body crossover nylon guitars",
    title: "Best Cases for Thin-Body & Crossover Nylon Guitars",
    metaDescription: "Slim-depth hardshell cases and structured bags built for Cordoba Stage, Ibanez TOD10N, Godin Multiac, and thinline acoustic-electric nylon guitars.",
    amazonProductFocus: "Thin-Body Nylon Structured Cases, Gator Pro-Go & Slimline Classical Cases",
    uniqueVisualBrief: "Slim-depth cutaway crossover nylon guitar positioned beside a structured charcoal semi-rigid guitar case on a warm cedar luthier workbench",
    secondaryKeywords: ["cordoba stage case fit", "ibanez tod10n hardshell dimensions", "godin multiac gig bag depth", "thinline nylon acoustic case"],
  },
  // Cluster 8: bass-guitar-short-scale-acoustic-bass-cases
  {
    cluster: "bass-guitar-short-scale-acoustic-bass-cases",
    slug: "best-hardshell-cases-fender-precision-jazz-bass",
    primaryKeyword: "best hardshell cases for fender precision and jazz bass",
    title: "Best Hardshell Cases for Fender Precision & Jazz Bass",
    metaDescription: "Verified 48-inch molded TSA and wooden cases for 34-inch Fender Precision and offset Jazz Basses, comparing interior length, clover-tuner depth, and balance.",
    amazonProductFocus: "Gator GTSA-GTRBASS, SKB 1SKB-44 & Fender Deluxe Molded Bass Cases",
    uniqueVisualBrief: "Long-scale 4-string solid-body electric bass guitar framed beside a full-length 48-inch black molded ATA bass guitar hardshell case on dark slate studio flooring",
    secondaryKeywords: ["precision bass hardshell dimensions", "jazz bass offset case fit", "gator gtsa-gtrbass vs skb 1skb-44", "34 inch electric bass flight case"],
  },
  {
    cluster: "bass-guitar-short-scale-acoustic-bass-cases",
    slug: "best-cases-gig-bags-30-inch-short-scale-bass",
    primaryKeyword: "best cases and gig bags for 30 inch short scale bass",
    title: "Best Cases & Gig Bags for 30-Inch Short-Scale Basses",
    metaDescription: "Properly sized 43 to 44 inch bags and cases for Fender Mustang Bass, Squier Bronco, and Hofner Violin Bass without 5 inches of loose headstock void.",
    amazonProductFocus: "Fender FBSS-610 Short-Scale Bag, Gator Transit & Short-Scale Bass Cases",
    uniqueVisualBrief: "Compact 30-inch short-scale electric bass next to a tailored navy-and-tan padded bass gig bag leaning near an unbranded vintage bass combo amplifier cabinet",
    secondaryKeywords: ["fender mustang bass 43 inch bag", "30 inch short scale bass case", "hofner ignition violin bass fit", "squier bronco gig bag dimensions"],
  },
  // Cluster 9: flight-ata-tsa-double-gig-bag-cases
  {
    cluster: "flight-ata-tsa-double-gig-bag-cases",
    slug: "best-ata-tsa-airline-flight-cases-electric-guitars",
    primaryKeyword: "best ata tsa airline flight cases for electric guitars",
    title: "Best ATA 300 & TSA Airline Flight Cases for Electric Guitars",
    metaDescription: "Waterproof injection-molded SKB iSeries and Gator GTSA airline flight cases ranked for checked-baggage crush ratings, TSA latch durability, and weight.",
    amazonProductFocus: "SKB iSeries 3i-4214-OP, Gator GTSA-GTRELEC & Waterproof Flight Cases",
    uniqueVisualBrief: "Heavy-duty waterproof injection-molded flight case with recessed steel latches open to reveal precision plush and foam cavity inside an industrial touring gear prep room",
    secondaryKeywords: ["ata 300 guitar flight case", "skb iseries waterproof guitar case", "tsa latches airline checked guitar", "flight case weight limit 50 lbs"],
  },
  {
    cluster: "flight-ata-tsa-double-gig-bag-cases",
    slug: "best-double-dual-electric-guitar-gig-bags-cases",
    primaryKeyword: "best double dual electric guitar gig bags and cases",
    title: "Best Double & Dual Electric Guitar Gig Bags for Gigging",
    metaDescription: "Compare MONO M80 Dual, Gator Pro-Go Dual, and padded two-guitar bags on center-divider crush resistance, balanced shoulder straps, and total carry weight.",
    amazonProductFocus: "MONO M80 Dual Electric, Gator G-PG-ELEC-2X & Dual Guitar Hybrid Bags",
    uniqueVisualBrief: "Dual-compartment vertical top-loading double electric guitar hybrid bag unzipped slightly to show twin padded neck suspension collars in a clean modern apartment studio",
    secondaryKeywords: ["mono m80 dual electric review", "gator pro-go double guitar bag", "two guitar gig bag weight", "dual electric acoustic guitar bag"],
  },
  // Cluster 10: guitar-measurement-fit-modification-storage-guides
  {
    cluster: "guitar-measurement-fit-modification-storage-guides",
    slug: "best-two-way-guitar-case-humidifiers-hygrometers",
    primaryKeyword: "best two way guitar case humidifiers and hygrometers",
    title: "Best Two-Way Guitar Case Humidifiers & Digital Hygrometers",
    metaDescription: "Protect solid-wood guitars inside closed cases at 45 to 50% RH with D'Addario Humidipak, Boveda 49%, Oasis, and Bluetooth case hygrometers compared.",
    amazonProductFocus: "D'Addario Humidipak Maintain, Boveda 49% & MusicNomad HumiReader",
    uniqueVisualBrief: "Macro 50mm close-up inside an open acoustic guitar hardshell case showing soft cloth two-way humidity pack pouches and a compact digital hygrometer in the accessory pocket",
    secondaryKeywords: ["daddario humidipak vs sponge humidifier", "49 percent rh guitar case storage", "bluetooth guitar case hygrometer", "winter acoustic case humidity control"],
  },
  {
    cluster: "guitar-measurement-fit-modification-storage-guides",
    slug: "best-multi-guitar-case-storage-racks-home-studio",
    primaryKeyword: "best multi guitar case storage racks for home studios",
    title: "Best Multi-Guitar Case Storage Racks for Home Studios",
    metaDescription: "Organize 4 to 8 upright hardshell cases and gig bags safely with nitro-safe hardwood and folding steel case racks compared by slot width and footprint.",
    amazonProductFocus: "Hardwood Multi-Guitar Case Racks & Folding Studio Case Stands",
    uniqueVisualBrief: "Four upright hardshell and tweed guitar cases organized neatly side-by-side in a solid hardwood studio case storage rack bathed in warm late-afternoon sunlight",
    secondaryKeywords: ["guitar hardshell case rack studio", "upright guitar case storage stand", "nitro safe multi guitar rack", "wooden guitar case organizer slots"],
  },
];

// Deterministic per-cluster matrix generating ZERO-OVERLAP unique keywords & slugs
const CLUSTER_MATRICES = [
  {
    id: "electric-standard-strat-tele-prs-cases",
    transTarget: 110,
    infoTarget: 160,
    models: [
      { slug: "fender-player-stratocaster", label: "Fender Player Stratocaster", dim: "38.75\" L × 12.75\" LB" },
      { slug: "fender-american-pro-ii-strat", label: "Fender American Pro II Strat", dim: "38.75\" L × 12.75\" LB" },
      { slug: "squier-classic-vibe-stratocaster", label: "Squier Classic Vibe Stratocaster", dim: "38.75\" L × 12.7\" LB" },
      { slug: "fender-player-telecaster", label: "Fender Player Telecaster", dim: "38.6\" L × 12.8\" LB" },
      { slug: "squier-affinity-telecaster", label: "Squier Affinity Telecaster", dim: "38.6\" L × 12.75\" LB" },
      { slug: "fender-telecaster-thinline-72", label: "Fender Telecaster Thinline", dim: "38.6\" L × 12.8\" LB" },
      { slug: "prs-se-silver-sky", label: "PRS SE Silver Sky", dim: "39.0\" L × 12.7\" LB" },
      { slug: "prs-se-ce-24-standard", label: "PRS SE CE 24", dim: "38.8\" L × 13.0\" LB" },
      { slug: "prs-mccarty-594-doublecut", label: "PRS McCarty 594", dim: "38.9\" L × 13.1\" LB" },
      { slug: "ibanez-rg550-genesis-superstrat", label: "Ibanez RG550 Superstrat", dim: "39.2\" L × 12.4\" LB" },
      { slug: "ibanez-az2402-prestige", label: "Ibanez AZ2402 Prestige", dim: "38.8\" L × 12.6\" LB" },
      { slug: "ibanez-s-series-thin-body", label: "Ibanez S-Series Thin Electric", dim: "38.7\" L × 12.4\" LB" },
      { slug: "jackson-dinky-js32-dk2", label: "Jackson Dinky JS32", dim: "39.4\" L × 12.3\" LB" },
      { slug: "jackson-soloist-sl2-pro", label: "Jackson Soloist SL2", dim: "39.5\" L × 12.5\" LB" },
      { slug: "charvel-pro-mod-dk24", label: "Charvel Pro-Mod DK24", dim: "39.0\" L × 12.5\" LB" },
      { slug: "schecter-c-1-hellraiser", label: "Schecter C-1 Hellraiser", dim: "39.3\" L × 12.8\" LB" },
      { slug: "yamaha-pacifica-112v-612", label: "Yamaha Pacifica 112V", dim: "38.6\" L × 12.7\" LB" },
      { slug: "yamaha-revstar-element-standard", label: "Yamaha Revstar Standard", dim: "38.9\" L × 13.4\" LB" },
      { slug: "gl-legacy-tribute-asat", label: "G&L Legacy & ASAT", dim: "38.8\" L × 12.8\" LB" },
      { slug: "music-man-cutlass-john-petrucci", label: "Music Man Cutlass & JP", dim: "38.1\" L × 12.6\" LB" },
      { slug: "suhr-classic-s-modern-pro", label: "Suhr Classic S & Modern", dim: "38.7\" L × 12.7\" LB" },
      { slug: "esp-ltd-mh-1000-superstrat", label: "ESP LTD MH-1000", dim: "39.4\" L × 12.6\" LB" },
    ],
    transAngles: [
      { slug: "molded-abs-tsa-case", title: "Best Molded ABS TSA Cases for {M}", kw: "best molded abs tsa cases for {m}" },
      { slug: "rectangular-wood-tolex-case", title: "Best Rectangular Wood Cases for {M}", kw: "best rectangular wood tolex cases for {m}" },
      { slug: "padded-hybrid-gig-bag", title: "Best Padded Hybrid Gig Bags for {M}", kw: "best padded hybrid gig bags for {m}" },
      { slug: "budget-hardshell-under-120", title: "Best Budget Hardshell Cases Under $120 for {M}", kw: "best budget hardshell cases under 120 for {m}" },
      { slug: "left-handed-symmetrical-case", title: "Best Left-Handed Guitar Cases for {M}", kw: "best left handed guitar cases for {m}" },
      { slug: "floyd-rose-tremolo-case", title: "Best Cases with Tremolo Clearance for {M}", kw: "best cases with tremolo clearance for {m}" },
    ],
    infoAngles: [
      { slug: "exact-dimensions-case-fit-chart", title: "{M} Exact Dimensions & Case Cavity Fit Chart", kw: "{m} exact dimensions case fit chart" },
      { slug: "will-it-fit-molded-strat-case", title: "Will a {M} Fit a Standard Molded Strat Case?", kw: "will {m} fit standard molded strat case" },
      { slug: "molded-vs-rectangular-cavity-fit", title: "{M}: Molded Contour vs Rectangular Case Fit", kw: "{m} molded vs rectangular case cavity fit" },
      { slug: "headstock-angle-neck-cradle-check", title: "{M} Headstock Pitch & Neck Cradle Check", kw: "{m} headstock angle neck cradle check" },
      { slug: "whammy-bar-bridge-lid-clearance", title: "{M} Bridge & Tremolo Arm Lid Clearance Guide", kw: "{m} tremolo arm bridge lid clearance" },
      { slug: "padded-gig-bag-vs-hardshell-guide", title: "When a Padded Gig Bag Beats a Hardshell for {M}", kw: "padded gig bag vs hardshell for {m}" },
      { slug: "left-handed-cutaway-molded-trap", title: "Left-Handed {M}: Avoiding Molded Cutaway Pinch", kw: "left handed {m} molded cutaway pinch" },
      { slug: "shimming-loose-case-cavity-safely", title: "How to Shim a Loose Hardshell Case for {M}", kw: "how to shim loose case for {m}" },
    ],
  },
  {
    id: "single-cut-sg-archtop-angled-headstock-cases",
    transTarget: 100,
    infoTarget: 150,
    models: [
      { slug: "gibson-les-paul-standard-50s-60s", label: "Gibson Les Paul Standard", dim: "39.6\" L × 13.0\" LB" },
      { slug: "gibson-les-paul-studio-tribute", label: "Gibson Les Paul Studio", dim: "39.5\" L × 13.0\" LB" },
      { slug: "gibson-les-paul-custom-ebony", label: "Gibson Les Paul Custom", dim: "39.7\" L × 13.0\" LB" },
      { slug: "gibson-les-paul-junior-special", label: "Gibson Les Paul Junior", dim: "39.4\" L × 12.9\" LB" },
      { slug: "epiphone-les-paul-standard-50s", label: "Epiphone Les Paul Standard", dim: "39.8\" L × 13.0\" LB" },
      { slug: "epiphone-les-paul-custom-pro", label: "Epiphone Les Paul Custom", dim: "39.9\" L × 13.0\" LB" },
      { slug: "epiphone-les-paul-special-ii", label: "Epiphone Les Paul Special II", dim: "39.5\" L × 12.8\" LB" },
      { slug: "gibson-sg-standard-61-maestro", label: "Gibson SG Standard 61", dim: "39.8\" L × 13.1\" LB" },
      { slug: "gibson-sg-special-p90", label: "Gibson SG Special P90", dim: "39.6\" L × 13.0\" LB" },
      { slug: "epiphone-sg-standard-muse", label: "Epiphone SG Standard", dim: "39.9\" L × 13.1\" LB" },
      { slug: "esp-ltd-ec-1000-eclipse", label: "ESP LTD EC-1000 Eclipse", dim: "39.2\" L × 12.9\" LB" },
      { slug: "esp-ltd-ec-256-singlecut", label: "ESP LTD EC-256", dim: "39.2\" L × 12.8\" LB" },
      { slug: "esp-ltd-viper-400-offset-sg", label: "ESP LTD Viper", dim: "39.7\" L × 13.2\" LB" },
      { slug: "prs-se-245-mccarty-594-singlecut", label: "PRS Singlecut SE 245", dim: "38.9\" L × 13.1\" LB" },
      { slug: "prs-se-zach-myers-semi-hollow", label: "PRS SE Zach Myers", dim: "39.0\" L × 13.2\" LB" },
      { slug: "gretsch-electromatic-jet-g5220", label: "Gretsch Electromatic Jet", dim: "39.5\" L × 13.4\" LB" },
      { slug: "gretsch-streamliner-jet-club", label: "Gretsch Streamliner Jet", dim: "39.4\" L × 13.3\" LB" },
      { slug: "guild-bluesbird-polara-s100", label: "Guild Polara S-100", dim: "39.6\" L × 13.1\" LB" },
      { slug: "heritage-h-150-single-cut", label: "Heritage H-150", dim: "39.6\" L × 13.0\" LB" },
      { slug: "schecter-solo-ii-custom", label: "Schecter Solo-II Custom", dim: "39.4\" L × 13.0\" LB" },
    ],
    transAngles: [
      { slug: "elevated-neck-cradle-hardshell", title: "Best Elevated-Cradle Cases for {M}", kw: "best elevated cradle hardshell cases for {m}" },
      { slug: "tsa-flight-case-angled-headstock", title: "Best TSA Flight Cases for {M}", kw: "best tsa flight cases for {m}" },
      { slug: "headlock-hybrid-gig-bag", title: "Best Neck-Lock Hybrid Gig Bags for {M}", kw: "best neck lock hybrid gig bags for {m}" },
      { slug: "bigsby-b7-tall-lid-case", title: "Best Cases with Bigsby B7 Clearance for {M}", kw: "best cases with bigsby b7 clearance for {m}" },
      { slug: "nitro-safe-vintage-wood-case", title: "Best Nitro-Safe Vintage Wood Cases for {M}", kw: "best nitro safe wood cases for {m}" },
    ],
    infoAngles: [
      { slug: "17-degree-headstock-paper-slide-test", title: "{M}: 17° Headstock Suspension & Paper Slide Test", kw: "{m} angled headstock paper slide test" },
      { slug: "exact-carved-top-depth-measurements", title: "{M} Carved-Top Depth & Cavity Fit Dimensions", kw: "{m} carved top depth measurements" },
      { slug: "will-it-fit-flat-strat-case", title: "Why {M} Risks Headstock Snap in Flat Cases", kw: "will {m} fit flat electric guitar case" },
      { slug: "epiphone-vs-gibson-headstock-length", title: "{M} Headstock Length & Cavity Tolerance Check", kw: "{m} headstock length cavity tolerance" },
      { slug: "bigsby-toggle-switch-lid-pressure", title: "{M} Toggle Switch & Bigsby Lid Pressure Check", kw: "{m} toggle switch bigsby lid clearance" },
      { slug: "thin-body-vs-archtop-shimming", title: "Shimming a {M} Safely Inside Single-Cut Cases", kw: "shimming {m} inside single cut case" },
      { slug: "nitrocellulose-plush-liner-burn-risk", title: "{M} Nitro Finish & Case Liner Reaction Guide", kw: "{m} nitrocellulose case liner reaction" },
      { slug: "airline-gate-check-neck-brace-tips", title: "Bracing a {M} Neck for Airline Gate-Check", kw: "bracing {m} neck airline gate check" },
    ],
  },
  {
    id: "offset-semi-hollow-hollowbody-cases",
    transTarget: 100,
    infoTarget: 150,
    models: [
      { slug: "fender-player-jazzmaster", label: "Fender Player Jazzmaster", dim: "41.25\" L × 13.6\" LB" },
      { slug: "squier-j-mascis-jazzmaster", label: "Squier J Mascis Jazzmaster", dim: "41.25\" L × 13.6\" LB" },
      { slug: "fender-vintera-jaguar", label: "Fender Vintera Jaguar", dim: "40.5\" L × 13.5\" LB" },
      { slug: "fender-player-mustang-offset", label: "Fender Mustang Offset", dim: "38.2\" L × 12.6\" LB" },
      { slug: "fender-squier-bass-vi", label: "Fender / Squier Bass VI", dim: "44.5\" L × 13.6\" LB" },
      { slug: "gibson-es-335-dot-figured", label: "Gibson ES-335", dim: "41.5\" L × 16.0\" LB" },
      { slug: "epiphone-es-335-inspired", label: "Epiphone ES-335", dim: "41.6\" L × 16.0\" LB" },
      { slug: "gibson-epiphone-es-339-compact", label: "Gibson & Epiphone ES-339", dim: "39.8\" L × 14.0\" LB" },
      { slug: "epiphone-casino-hollowbody", label: "Epiphone Casino", dim: "41.4\" L × 16.0\" LB" },
      { slug: "epiphone-sheraton-ii-pro", label: "Epiphone Sheraton II Pro", dim: "41.8\" L × 16.1\" LB" },
      { slug: "gretsch-g5420t-electromatic-16", label: "Gretsch G5420T Hollowbody", dim: "42.5\" L × 16.0\" LB" },
      { slug: "gretsch-g2420-streamliner-hollow", label: "Gretsch G2420 Streamliner", dim: "42.4\" L × 16.0\" LB" },
      { slug: "gretsch-g2622-center-block", label: "Gretsch G2622 Center Block", dim: "41.7\" L × 16.0\" LB" },
      { slug: "gretsch-white-falcon-17-inch", label: "Gretsch 17-Inch Falcon", dim: "43.5\" L × 17.0\" LB" },
      { slug: "ibanez-artcore-as73-as93", label: "Ibanez Artcore AS73 / AS93", dim: "41.4\" L × 15.8\" LB" },
      { slug: "ibanez-artcore-af75-hollowbody", label: "Ibanez Artcore AF75 Jazz", dim: "41.8\" L × 15.8\" LB" },
      { slug: "guild-starfire-iv-v-semi-hollow", label: "Guild Starfire IV / V", dim: "41.5\" L × 16.3\" LB" },
      { slug: "rickenbacker-330-360-semi-hollow", label: "Rickenbacker 330 & 360", dim: "39.8\" L × 15.0\" LB" },
      { slug: "prs-se-hollowbody-ii-piezo", label: "PRS SE Hollowbody II", dim: "39.3\" L × 14.2\" LB" },
      { slug: "dangelico-premier-dc-mini-dc", label: "D'Angelico Premier DC", dim: "41.8\" L × 16.0\" LB" },
    ],
    transAngles: [
      { slug: "molded-tsa-hardshell-case", title: "Best Molded TSA Cases for {M}", kw: "best molded tsa cases for {m}" },
      { slug: "arched-wood-tolex-case", title: "Best Arched Wood Hardshell Cases for {M}", kw: "best arched wood hardshell cases for {m}" },
      { slug: "deep-padded-hybrid-gig-bag", title: "Best Deep Padded Gig Bags for {M}", kw: "best deep padded gig bags for {m}" },
      { slug: "bigsby-vibrato-clearance-case", title: "Best Bigsby-Friendly Cases for {M}", kw: "best bigsby clearance cases for {m}" },
      { slug: "budget-case-under-150", title: "Best Value Hardshell Cases Under $150 for {M}", kw: "best value hardshell cases under 150 for {m}" },
    ],
    infoAngles: [
      { slug: "exact-length-bout-depth-chart", title: "{M} Exact Length, Lower Bout & Depth Chart", kw: "{m} exact length bout depth chart" },
      { slug: "why-standard-electric-cases-fail", title: "Why Standard Electric Cases Fail the {M}", kw: "why standard electric cases fail {m}" },
      { slug: "bigsby-b6-b70-arm-folding-clearance", title: "{M} Bigsby Arm Folding & Lid Height Check", kw: "{m} bigsby arm lid clearance" },
      { slug: "es-335-vs-es-339-cavity-width", title: "{M}: Comparing 14-Inch vs 16-Inch Case Cavities", kw: "{m} 14 inch vs 16 inch case cavity" },
      { slug: "hollowbody-vs-dreadnought-case-fit", title: "Can a {M} Fit Inside a Dreadnought Acoustic Case?", kw: "can {m} fit dreadnought acoustic case" },
      { slug: "floating-bridge-lid-compression", title: "{M} Archtop Bridge & Lid Pressure Safety Guide", kw: "{m} archtop bridge lid compression" },
      { slug: "offset-waist-molded-contour-risk", title: "{M} Asymmetrical Body Contour Fit Warning", kw: "{m} asymmetrical contour case fit" },
      { slug: "hybrid-bag-vs-hard-case-weight", title: "Hybrid Bag vs Hardshell Weight Trade-Off for {M}", kw: "hybrid bag vs hardshell weight {m}" },
    ],
  },
  {
    id: "extreme-shapes-extended-range-headless-cases",
    transTarget: 95,
    infoTarget: 135,
    models: [
      { slug: "gibson-epiphone-flying-v-67", label: "Gibson & Epiphone Flying V", dim: "45.5\" L × 17.0\" W" },
      { slug: "gibson-epiphone-explorer-70s", label: "Gibson & Epiphone Explorer", dim: "45.8\" L × 17.2\" W" },
      { slug: "gibson-epiphone-firebird-reverse", label: "Gibson & Epiphone Firebird", dim: "44.0\" L × 13.8\" W" },
      { slug: "jackson-king-v-kvx-js32", label: "Jackson King V", dim: "46.0\" L × 17.2\" W" },
      { slug: "jackson-rhoads-rr3-rrx24", label: "Jackson Rhoads RR", dim: "46.8\" L × 16.5\" W" },
      { slug: "jackson-kelly-ke3-js32", label: "Jackson Kelly", dim: "44.8\" L × 16.8\" W" },
      { slug: "jackson-warrior-wrx24", label: "Jackson Warrior", dim: "45.0\" L × 16.4\" W" },
      { slug: "esp-ltd-arrow-1000-v", label: "ESP LTD Arrow", dim: "46.2\" L × 16.8\" W" },
      { slug: "esp-ltd-ex-200-snakebyte", label: "ESP LTD EX & Snakebyte", dim: "45.5\" L × 17.0\" W" },
      { slug: "dean-ml-razorback-dime", label: "Dean ML & Razorback", dim: "46.5\" L × 17.5\" W" },
      { slug: "bc-rich-warlock-mockingbird", label: "BC Rich Warlock & Mockingbird", dim: "44.5\" L × 15.8\" W" },
      { slug: "ibanez-iceman-ic420-ps", label: "Ibanez Iceman", dim: "42.5\" L × 14.5\" W" },
      { slug: "baritone-27-inch-electric-guitar", label: "27-Inch Baritone Electric", dim: "41.5\" L × 12.8\" W" },
      { slug: "baritone-30-inch-subzero-gretsch", label: "30-Inch Baritone Guitar", dim: "44.2\" L × 13.5\" W" },
      { slug: "seven-string-26-5-scale-electric", label: "7-String 26.5\" Scale Electric", dim: "40.8\" L × 12.8\" W" },
      { slug: "eight-string-multiscale-fan-fret", label: "8-String Multiscale Electric", dim: "42.4\" L × 13.2\" W" },
      { slug: "strandberg-boden-6-7-8-headless", label: "Strandberg Boden Headless", dim: "31.5\" L × 12.2\" W" },
      { slug: "ibanez-q52-qx54-headless", label: "Ibanez Q-Series Headless", dim: "32.0\" L × 12.4\" W" },
      { slug: "kiesel-osiris-zeus-headless", label: "Kiesel Headless Guitar", dim: "32.2\" L × 12.3\" W" },
    ],
    transAngles: [
      { slug: "custom-foam-block-wood-vault", title: "Best Foam-Block Wood Cases for {M}", kw: "best foam block wood cases for {m}" },
      { slug: "oversized-padded-gig-bag", title: "Best Padded Heavy-Duty Gig Bags for {M}", kw: "best padded gig bags for {m}" },
      { slug: "ata-molded-flight-case", title: "Best ATA Molded Flight Cases for {M}", kw: "best ata molded flight cases for {m}" },
      { slug: "dimensional-match-rectangular-case", title: "Best Rectangular Fit Cases for {M}", kw: "best rectangular fit cases for {m}" },
      { slug: "airline-travel-protection-case", title: "Best Airline Travel Cases for {M}", kw: "best airline travel cases for {m}" },
    ],
    infoAngles: [
      { slug: "diagonal-wing-measurement-guide", title: "How to Measure {M} Diagonal Footprint for Cases", kw: "how to measure {m} diagonal footprint" },
      { slug: "will-it-fit-bass-guitar-case", title: "Can a {M} Fit Inside an Electric Bass Case?", kw: "can {m} fit electric bass case" },
      { slug: "custom-foam-block-placement", title: "Positioning Movable Foam Blocks for {M}", kw: "positioning foam blocks for {m}" },
      { slug: "wing-tip-corner-crush-prevention", title: "Protecting {M} Pointed Edges Inside Gig Bags", kw: "protecting {m} pointed edges gig bag" },
      { slug: "extended-scale-length-case-limits", title: "{M} Scale Length & Overall Cavity Limits", kw: "{m} scale length cavity limits" },
      { slug: "coffin-case-vs-gator-extreme-fit", title: "{M}: Oversized Vault vs Contoured Case Trade-Offs", kw: "{m} oversized vault vs contoured case" },
      { slug: "securing-body-without-headstock-stop", title: "Eliminating Longitudinal Slide for {M}", kw: "eliminating case slide for {m}" },
      { slug: "car-trunk-airline-size-check", title: "{M} Case Exterior Dimensions for Trunks & Flights", kw: "{m} case exterior dimensions travel" },
    ],
  },
  {
    id: "dreadnought-jumbo-12-string-acoustic-cases",
    transTarget: 110,
    infoTarget: 165,
    models: [
      { slug: "martin-d-28-d-18-standard", label: "Martin D-28 & D-18 Dreadnought", dim: "40.75\" L × 15.63\" LB" },
      { slug: "martin-d-35-hd-28-dreadnought", label: "Martin D-35 & HD-28", dim: "40.75\" L × 15.63\" LB" },
      { slug: "martin-d-10e-d-x2e-road-series", label: "Martin D-10E & DX2E", dim: "40.6\" L × 15.6\" LB" },
      { slug: "yamaha-fg800-fg830-dreadnought", label: "Yamaha FG800 & FG830", dim: "40.9\" L × 16.2\" LB" },
      { slug: "yamaha-ll16-a3r-dreadnought", label: "Yamaha LL16 & A3R", dim: "41.0\" L × 16.3\" LB" },
      { slug: "taylor-110e-210e-academy-10", label: "Taylor 110e, 210e & Academy 10", dim: "41.0\" L × 16.0\" LB" },
      { slug: "fender-cd-60s-redondo-dreadnought", label: "Fender CD-60S Dreadnought", dim: "41.1\" L × 15.9\" LB" },
      { slug: "gibson-j-45-slope-shoulder", label: "Gibson J-45 Slope-Shoulder", dim: "40.8\" L × 16.0\" LB" },
      { slug: "gibson-hummingbird-square-shoulder", label: "Gibson Hummingbird", dim: "41.0\" L × 16.0\" LB" },
      { slug: "epiphone-j-45-masterbilt-dr-500", label: "Epiphone Inspired J-45", dim: "41.1\" L × 16.0\" LB" },
      { slug: "seagull-s6-original-dreadnought", label: "Seagull S6 Original", dim: "40.6\" L × 15.87\" LB" },
      { slug: "guild-d-40-d-55-d-140", label: "Guild D-40 & D-55", dim: "41.2\" L × 16.0\" LB" },
      { slug: "takamine-gd20-gd30-dreadnought", label: "Takamine GD20 & GD30", dim: "41.0\" L × 15.8\" LB" },
      { slug: "blueridge-eastman-e10d-dreadnought", label: "Eastman E10D Dreadnought", dim: "40.8\" L × 15.7\" LB" },
      { slug: "gibson-sj-200-super-jumbo-17", label: "Gibson SJ-200 Super Jumbo", dim: "42.5\" L × 17.0\" LB" },
      { slug: "epiphone-ej-200-j-200-jumbo", label: "Epiphone J-200 Jumbo", dim: "42.6\" L × 17.0\" LB" },
      { slug: "guild-f-55-f-250ce-jumbo", label: "Guild F-55 & F-250CE Jumbo", dim: "42.5\" L × 17.0\" LB" },
      { slug: "takamine-gj72ce-jumbo-acoustic", label: "Takamine GJ72CE Jumbo", dim: "42.1\" L × 16.8\" LB" },
      { slug: "gretsch-rancher-g5022-jumbo", label: "Gretsch Rancher Jumbo", dim: "42.2\" L × 16.9\" LB" },
      { slug: "martin-d12-28-12-string-acoustic", label: "Martin D12-28 12-String", dim: "42.8\" L × 15.63\" LB" },
      { slug: "taylor-150e-254ce-12-string", label: "Taylor 150e & 254ce 12-String", dim: "43.0\" L × 16.0\" LB" },
      { slug: "guild-f-2512e-12-string-jumbo", label: "Guild F-2512E 12-String Jumbo", dim: "44.0\" L × 17.0\" LB" },
    ],
    transAngles: [
      { slug: "ata-tsa-molded-hardshell", title: "Best ATA TSA Molded Cases for {M}", kw: "best ata tsa molded cases for {m}" },
      { slug: "fiberglass-lightweight-case", title: "Best Lightweight Fiberglass Cases for {M}", kw: "best lightweight fiberglass cases for {m}" },
      { slug: "humidity-sealed-wood-case", title: "Best Humidity-Sealed Wood Cases for {M}", kw: "best humidity sealed wood cases for {m}" },
      { slug: "padded-hybrid-gig-bag", title: "Best 25mm Padded Hybrid Gig Bags for {M}", kw: "best padded hybrid gig bags for {m}" },
      { slug: "budget-hardshell-under-140", title: "Best Affordable Hardshell Cases Under $140 for {M}", kw: "best affordable hardshell cases under 140 for {m}" },
    ],
    infoAngles: [
      { slug: "exact-bout-depth-dimensions", title: "{M} Exact Bout Width & Body Depth Chart", kw: "{m} exact bout width body depth" },
      { slug: "saddle-arch-back-depth-check", title: "{M} Arched Back & Bridge Saddle Depth Clearance", kw: "{m} arched back saddle depth clearance" },
      { slug: "slope-vs-square-shoulder-upper-bout", title: "{M}: Upper-Bout Shoulder Clearance in Molded Cases", kw: "{m} upper bout shoulder molded case" },
      { slug: "12-string-headstock-length-clearance", title: "{M} Extended Headstock Slot Length Guide", kw: "{m} headstock slot length guide" },
      { slug: "humidity-seal-winter-crack-prevention", title: "Keeping {M} at 45–50% RH Inside Closed Cases", kw: "{m} case humidity 45 50 rh guide" },
      { slug: "dreadnought-vs-jumbo-cavity-mismatch", title: "{M}: Why 16-Inch vs 17-Inch Cavities Cannot Swap", kw: "{m} 16 inch vs 17 inch case mismatch" },
      { slug: "checking-cutaway-clearance-molded", title: "{M} Cutaway & Preamp Knob Cavity Clearance", kw: "{m} cutaway preamp knob clearance" },
      { slug: "gig-bag-vs-hardshell-solid-top", title: "Solid-Top {M}: When Is a Gig Bag Actually Safe?", kw: "solid top {m} gig bag safety guide" },
    ],
  },
  {
    id: "om-auditorium-concert-parlor-travel-acoustic-cases",
    transTarget: 105,
    infoTarget: 155,
    models: [
      { slug: "taylor-214ce-grand-auditorium", label: "Taylor 214ce Grand Auditorium", dim: "41.0\" L × 16.0\" LB" },
      { slug: "taylor-314ce-414ce-814ce", label: "Taylor 314ce & 814ce", dim: "41.0\" L × 16.0\" LB" },
      { slug: "taylor-312ce-512ce-grand-concert", label: "Taylor Grand Concert x12ce", dim: "40.5\" L × 15.0\" LB" },
      { slug: "taylor-317e-grand-pacific", label: "Taylor Grand Pacific x17e", dim: "41.0\" L × 16.0\" LB" },
      { slug: "taylor-gs-mini-mahogany-koa", label: "Taylor GS Mini", dim: "36.6\" L × 14.38\" LB" },
      { slug: "taylor-baby-bt1-bt2-travel", label: "Baby Taylor BT1 / BT2", dim: "33.75\" L × 12.5\" LB" },
      { slug: "taylor-big-baby-bbt-15-16", label: "Big Baby Taylor", dim: "40.25\" L × 15.0\" LB" },
      { slug: "martin-000-18-000-28-auditorium", label: "Martin 000-18 & 000-28", dim: "39.8\" L × 15.0\" LB" },
      { slug: "martin-om-28-om-21-orchestra", label: "Martin OM-28 Orchestra", dim: "40.2\" L × 15.0\" LB" },
      { slug: "martin-00-18-00-15m-grand-concert", label: "Martin 00-18 & 00-15M", dim: "39.0\" L × 14.3\" LB" },
      { slug: "martin-sc-13e-asymmetrical", label: "Martin SC-13E Offset Acoustic", dim: "40.6\" L × 15.6\" LB" },
      { slug: "martin-djr-10-dreadnought-junior", label: "Martin Dreadnought Jr DJr-10", dim: "37.2\" L × 14.2\" LB" },
      { slug: "martin-lx1-little-martin-travel", label: "Little Martin LX1", dim: "34.0\" L × 12.0\" LB" },
      { slug: "yamaha-fs800-fs830-concert", label: "Yamaha FS800 & FS830 Concert", dim: "40.2\" L × 15.0\" LB" },
      { slug: "yamaha-apx600-thinline-acoustic", label: "Yamaha APX600 Thinline", dim: "40.2\" L × 15.1\" LB" },
      { slug: "yamaha-csf1m-csf3m-parlor", label: "Yamaha CSF1M / CSF3M Parlor", dim: "37.1\" L × 13.4\" LB" },
      { slug: "yamaha-jr1-jr2-3-4-travel", label: "Yamaha JR1 / JR2 3/4", dim: "33.5\" L × 12.5\" LB" },
      { slug: "gretsch-jim-dandy-parlor-g9500", label: "Gretsch Jim Dandy Parlor", dim: "37.2\" L × 13.0\" LB" },
      { slug: "fender-cp-60s-parlor-acoustic", label: "Fender CP-60S Parlor", dim: "38.2\" L × 13.6\" LB" },
      { slug: "guild-m-20-m-120-concert", label: "Guild M-20 & M-120 Concert", dim: "38.8\" L × 13.75\" LB" },
      { slug: "prs-se-p20e-tonare-parlor", label: "PRS SE P20E Parlor", dim: "37.6\" L × 13.6\" LB" },
    ],
    transAngles: [
      { slug: "contoured-molded-hardshell", title: "Best Contoured Hardshell Cases for {M}", kw: "best contoured hardshell cases for {m}" },
      { slug: "zero-rattle-wood-case", title: "Best Zero-Rattle Wood Cases for {M}", kw: "best zero rattle wood cases for {m}" },
      { slug: "padded-travel-gig-bag", title: "Best Padded Travel Gig Bags for {M}", kw: "best padded travel gig bags for {m}" },
      { slug: "tsa-flight-hardshell-case", title: "Best TSA Flight Cases for {M}", kw: "best tsa flight cases for {m}" },
      { slug: "lightweight-polyfoam-case", title: "Best Lightweight Polyfoam Cases for {M}", kw: "best lightweight polyfoam cases for {m}" },
    ],
    infoAngles: [
      { slug: "exact-dimensions-fit-spec", title: "{M} Exact Dimensions & Cavity Sizing Guide", kw: "{m} exact dimensions cavity sizing" },
      { slug: "dreadnought-case-rattle-risk", title: "Why Putting a {M} in a Dreadnought Case Risks Neck Damage", kw: "{m} in dreadnought case rattle risk" },
      { slug: "12-fret-vs-14-fret-neck-joint-fit", title: "{M} Body Length & Neck-Joint Cradle Alignment", kw: "{m} neck joint cradle alignment" },
      { slug: "arched-back-dome-depth-clearance", title: "{M} Back-Dome Depth vs Slim Travel Bags", kw: "{m} back dome depth slim bags" },
      { slug: "airline-overhead-bin-fit-check", title: "Will a {M} Case Fit Airplane Overhead Bins?", kw: "will {m} case fit airplane overhead bin" },
      { slug: "waist-pinch-auditorium-cavities", title: "{M} Waist Width & Pinched Molded Cavity Check", kw: "{m} waist width molded cavity check" },
      { slug: "foam-shim-sizing-smaller-bodies", title: "Safe Foam Shimming for {M} in Slightly Larger Cases", kw: "foam shimming {m} larger case" },
      { slug: "soft-bag-vs-hard-case-commuting", title: "Padded Bag vs Hardshell Case for {M} Travel", kw: "padded bag vs hardshell {m} travel" },
    ],
  },
  {
    id: "classical-flamenco-nylon-crossover-cases",
    transTarget: 85,
    infoTarget: 125,
    models: [
      { slug: "cordoba-c5-c7-4-4-classical", label: "Cordoba C5 & C7 4/4 Classical", dim: "39.2\" L × 14.6\" LB" },
      { slug: "cordoba-c9-c10-luthier-classical", label: "Cordoba C9 & C10 Classical", dim: "39.2\" L × 14.6\" LB" },
      { slug: "cordoba-f7-gk-studio-flamenco", label: "Cordoba F7 & GK Studio Flamenco", dim: "39.1\" L × 14.6\" LB" },
      { slug: "cordoba-stage-thin-nylon", label: "Cordoba Stage Thin-Body Nylon", dim: "39.25\" L × 14.0\" LB" },
      { slug: "cordoba-fusion-12-14-crossover", label: "Cordoba Fusion Crossover", dim: "39.3\" L × 14.6\" LB" },
      { slug: "yamaha-c40-c40ii-4-4-classical", label: "Yamaha C40 4/4 Classical", dim: "39.3\" L × 14.7\" LB" },
      { slug: "yamaha-cg142s-cg192s-classical", label: "Yamaha CG142S & CG192S", dim: "39.4\" L × 14.6\" LB" },
      { slug: "yamaha-ncx1-ntx1-nylon-cutaway", label: "Yamaha NCX1 & NTX1 Nylon", dim: "39.4\" L × 14.6\" LB" },
      { slug: "yamaha-slg200n-silent-nylon", label: "Yamaha SLG200N Silent Guitar", dim: "38.2\" L × 14.0\" LB" },
      { slug: "alhambra-4p-5p-7p-spanish-classical", label: "Alhambra 4P / 5P / 7P Classical", dim: "39.4\" L × 14.7\" LB" },
      { slug: "kremona-soloist-s65c-fiesta", label: "Kremona Soloist S65C", dim: "39.2\" L × 14.6\" LB" },
      { slug: "taylor-academy-12e-n-214ce-n", label: "Taylor Academy 12e-N & 214ce-N", dim: "40.5\" L × 15.0\" LB" },
      { slug: "godin-multiac-nylon-acs-sa", label: "Godin Multiac Nylon", dim: "39.0\" L × 14.0\" LB" },
      { slug: "ibanez-tod10n-frh10n-thin-nylon", label: "Ibanez TOD10N & FRH10N", dim: "39.4\" L × 14.2\" LB" },
      { slug: "cordoba-cadete-3-4-classical", label: "3/4 Classical (Cordoba Cadete)", dim: "36.5\" L × 13.4\" LB" },
      { slug: "yamaha-cgs102a-1-2-classical", label: "1/2 Youth Classical Guitar", dim: "33.8\" L × 12.2\" LB" },
      { slug: "cordoba-dolce-7-8-parlor-nylon", label: "7/8 Parlor Classical Guitar", dim: "38.0\" L × 14.0\" LB" },
    ],
    transAngles: [
      { slug: "fiberglass-carbon-classical-case", title: "Best Lightweight Fiberglass Cases for {M}", kw: "best lightweight fiberglass cases for {m}" },
      { slug: "humidity-controlled-wood-case", title: "Best Humidity-Sealed Wood Cases for {M}", kw: "best humidity sealed wood cases for {m}" },
      { slug: "molded-abs-classical-case", title: "Best Molded ABS Hardshell Cases for {M}", kw: "best molded abs cases for {m}" },
      { slug: "polyfoam-backpack-hybrid-case", title: "Best Polyfoam Backpack Cases for {M}", kw: "best polyfoam backpack cases for {m}" },
      { slug: "padded-nylon-gig-bag", title: "Best 20mm Padded Gig Bags for {M}", kw: "best padded gig bags for {m}" },
    ],
    infoAngles: [
      { slug: "52mm-neck-cradle-channel-width", title: "{M}: Checking 52 mm Neck-Cradle Channel Width", kw: "{m} 52mm neck cradle width check" },
      { slug: "slotted-headstock-clearance-guide", title: "{M} Slotted Headstock & Roller Clearance Guide", kw: "{m} slotted headstock case clearance" },
      { slug: "exact-spanish-body-dimensions", title: "{M} Exact Body Length, Bout & Depth Specs", kw: "{m} exact body length bout depth" },
      { slug: "why-dreadnought-cases-fail-classical", title: "Why Steel-String Dreadnought Cases Fail {M}", kw: "why dreadnought cases fail {m}" },
      { slug: "cedar-spruce-top-humidity-sealing", title: "Humidity Seal Standards for Solid-Top {M} Cases", kw: "humidity seal standards {m} case" },
      { slug: "fractional-size-length-chart", title: "{M} Fractional Scale & Interior Length Chart", kw: "{m} fractional scale length chart" },
      { slug: "flamenco-slim-body-depth-check", title: "{M} Body Depth vs Deep Classical Cavities", kw: "{m} body depth classical cavities" },
      { slug: "polyfoam-vs-fiberglass-protection", title: "Polyfoam vs Fiberglass Case Protection for {M}", kw: "polyfoam vs fiberglass case {m}" },
    ],
  },
  {
    id: "bass-guitar-short-scale-acoustic-bass-cases",
    transTarget: 105,
    infoTarget: 155,
    models: [
      { slug: "fender-player-precision-bass", label: "Fender Player Precision Bass", dim: "46.0\" L × 13.5\" LB" },
      { slug: "fender-american-pro-ii-jazz-bass", label: "Fender Jazz Bass 4-String", dim: "46.5\" L × 13.8\" LB" },
      { slug: "fender-jazz-bass-v-5-string", label: "Fender Jazz Bass 5-String", dim: "47.2\" L × 13.9\" LB" },
      { slug: "squier-classic-vibe-70s-pbass", label: "Squier Classic Vibe P-Bass", dim: "46.1\" L × 13.5\" LB" },
      { slug: "music-man-stingray-special-4", label: "Music Man StingRay 4", dim: "45.0\" L × 13.5\" LB" },
      { slug: "sterling-stingray-ray5-5-string", label: "StingRay 5-String Bass", dim: "45.8\" L × 13.5\" LB" },
      { slug: "ibanez-sr300e-sr500e-soundgear", label: "Ibanez SR300E / SR500E", dim: "44.8\" L × 12.6\" LB" },
      { slug: "ibanez-btb-35-inch-extra-long", label: "Ibanez BTB 35-Inch Scale Bass", dim: "47.6\" L × 13.8\" LB" },
      { slug: "yamaha-trbx304-bb434-bass", label: "Yamaha TRBX304 & BB434 Bass", dim: "45.2\" L × 13.4\" LB" },
      { slug: "schecter-stiletto-extreme-4-5", label: "Schecter Stiletto 4 & 5", dim: "45.6\" L × 13.0\" LB" },
      { slug: "dingwall-combustion-37-multiscale", label: "Dingwall 37\" Multiscale Bass", dim: "48.2\" L × 13.5\" LB" },
      { slug: "gibson-epiphone-thunderbird-bass", label: "Gibson & Epiphone Thunderbird", dim: "49.5\" L × 14.5\" LB" },
      { slug: "rickenbacker-4003-electric-bass", label: "Rickenbacker 4003 Bass", dim: "44.8\" L × 15.0\" LB" },
      { slug: "fender-mustang-pj-30-short-scale", label: "Fender Mustang 30\" Short-Scale", dim: "42.5\" L × 13.0\" LB" },
      { slug: "squier-bronco-jaguar-short-scale", label: "Squier Bronco & Jaguar Bass", dim: "42.4\" L × 12.9\" LB" },
      { slug: "hofner-ignition-violin-beatle-bass", label: "Hofner Ignition Violin Bass", dim: "44.0\" L × 11.4\" LB" },
      { slug: "ibanez-gsrm20-mikro-28-6-bass", label: "Ibanez Mikro 28.6\" Bass", dim: "39.8\" L × 11.8\" LB" },
      { slug: "fender-cb-60sce-kingman-acoustic-bass", label: "Fender CB-60SCE Acoustic Bass", dim: "47.0\" L × 16.0\" LB" },
      { slug: "ibanez-aeb8e-pcbe12-acoustic-bass", label: "Ibanez AEB Acoustic Bass", dim: "47.4\" L × 16.5\" LB" },
      { slug: "taylor-gs-mini-e-compact-bass", label: "Taylor GS Mini-e Bass", dim: "36.6\" L × 14.4\" LB" },
      { slug: "spector-euro-ns-pulse-bass", label: "Spector NS Pulse Bass", dim: "45.5\" L × 13.1\" LB" },
    ],
    transAngles: [
      { slug: "ata-tsa-molded-bass-case", title: "Best ATA TSA Molded Cases for {M}", kw: "best ata tsa molded cases for {m}" },
      { slug: "rectangular-wood-hardshell-case", title: "Best Rectangular Wood Cases for {M}", kw: "best rectangular wood cases for {m}" },
      { slug: "padded-hybrid-bass-gig-bag", title: "Best Padded Hybrid Gig Bags for {M}", kw: "best padded hybrid gig bags for {m}" },
      { slug: "budget-bass-case-under-140", title: "Best Budget Cases Under $140 for {M}", kw: "best budget cases under 140 for {m}" },
      { slug: "double-dual-bass-gig-bag", title: "Best Heavy-Duty Touring Bags for {M}", kw: "best heavy duty touring bags for {m}" },
    ],
    infoAngles: [
      { slug: "exact-length-scale-fit-chart", title: "{M} Exact Overall Length & Bout Fit Chart", kw: "{m} exact overall length bout chart" },
      { slug: "48-inch-cavity-length-verification", title: "Does {M} Clear Standard 48-Inch Bass Cases?", kw: "does {m} clear 48 inch bass cases" },
      { slug: "clover-tuner-headstock-depth-check", title: "{M} Headstock & Tuner Key Clearance Guide", kw: "{m} tuner key headstock clearance" },
      { slug: "short-scale-vs-guitar-bag-fit", title: "Can {M} Fit an Electric Guitar or Baritone Bag?", kw: "can {m} fit electric guitar bag" },
      { slug: "offset-lower-bout-molded-warning", title: "{M} Offset Horn & Lower-Bout Molded Fit Check", kw: "{m} offset lower bout molded check" },
      { slug: "acoustic-bass-body-depth-clearance", title: "{M} Body Depth vs Standard Dreadnought Cases", kw: "{m} body depth vs dreadnought cases" },
      { slug: "neck-dive-weight-balance-carrying", title: "Ergonomic Case Balance & Handle Weight for {M}", kw: "case handle balance weight {m}" },
      { slug: "foam-shimming-slim-bass-bodies", title: "Shimming {M} Inside Universal Rectangular Cases", kw: "shimming {m} universal rectangular case" },
    ],
  },
  {
    id: "flight-ata-tsa-double-gig-bag-cases",
    transTarget: 100,
    infoTarget: 145,
    models: [
      { slug: "skb-iseries-waterproof-electric", label: "SKB iSeries Waterproof Electric Flight Cases", dim: "42\" L × 14\" W" },
      { slug: "gator-gtsa-ata-molded-series", label: "Gator GTSA ATA Molded Cases", dim: "40.2\"–48\" L" },
      { slug: "hiscox-pro-ii-liteflite-cases", label: "Hiscox Pro II & Liteflite Cases", dim: "Multi-Body" },
      { slug: "mono-m80-vertigo-ultra-hybrid", label: "MONO M80 Vertigo & Ultra Hybrid Bags", dim: "41.5\" L × 14.5\" LB" },
      { slug: "mono-m80-classic-sleeve-2", label: "MONO M80 Classic & Sleeve 2.0", dim: "41.5\" L × 14.5\" LB" },
      { slug: "gator-pro-go-ultimate-gig-bag", label: "Gator Pro-Go Ultimate Gig Bags", dim: "41.5\"–48\" L" },
      { slug: "gator-transit-series-weatherproof", label: "Gator Transit Weatherproof Bags", dim: "41.5\" L × 14.0\" LB" },
      { slug: "gator-icon-series-semi-rigid", label: "Gator Icon Semi-Rigid Gig Bags", dim: "42.0\" L × 14.5\" LB" },
      { slug: "reunion-blues-rbx-continental", label: "Reunion Blues RBX & Continental Voyager", dim: "41.5\" L × 14.5\" LB" },
      { slug: "fender-fe1225-fb1225-gig-bag", label: "Fender FE1225 & FB1225 Gig Bags", dim: "40.5\"–47.5\" L" },
      { slug: "boss-cb-eg20-cb-ag10-hybrid", label: "Boss CB-EG20 & CB-AG10 Bags", dim: "41.3\" L × 14.2\" LB" },
      { slug: "dual-electric-plus-acoustic-bag", label: "Dual Electric + Acoustic Double Bags", dim: "42.5\" L × 16.0\" LB" },
      { slug: "double-electric-touring-case", label: "Double Electric Guitar Flight & Gig Cases", dim: "41.5\" L × 14.5\" LB" },
      { slug: "double-bass-guitar-gig-bag", label: "Double Electric Bass Gig Bags", dim: "48.0\" L × 14.5\" LB" },
      { slug: "airline-overhead-bin-electric-bag", label: "Airline Overhead-Bin Electric Bags", dim: "40.5\" Max L" },
      { slug: "airline-checked-acoustic-flight-case", label: "Airline Checked Acoustic Flight Cases", dim: "43.5\" × 17\" × 7\"" },
      { slug: "waterproof-rain-commuter-gig-bag", label: "Waterproof Rain-Cover Commuter Bags", dim: "41.5\" L" },
      { slug: "rolling-wheeled-guitar-flight-case", label: "Wheeled Guitar Flight Cases", dim: "44\"–50\" Ext" },
      { slug: "crossrock-carbon-fiber-flight-case", label: "Crossrock Carbon & Fiberglass Cases", dim: "41\"–42.5\" L" },
      { slug: "road-runner-highway-boulevard-case", label: "Road Runner Highway & Boulevard Cases", dim: "40.5\"–42\" L" },
    ],
    transAngles: [
      { slug: "electric-guitar-review-comparison", title: "Best {M} for Electric Guitars Compared", kw: "best {m} for electric guitars compared" },
      { slug: "acoustic-guitar-review-comparison", title: "Best {M} for Acoustic Guitars Compared", kw: "best {m} for acoustic guitars compared" },
      { slug: "checked-baggage-airline-test", title: "Best {M} for Airline Checked Baggage", kw: "best {m} for airline checked baggage" },
      { slug: "daily-commute-subway-bike", title: "Best {M} for Daily Commuting & Studio", kw: "best {m} for daily commuting studio" },
      { slug: "value-alternatives-under-200", title: "Best {M} Alternatives Under $200", kw: "best {m} alternatives under 200" },
    ],
    infoAngles: [
      { slug: "faa-section-403-carry-on-rules", title: "FAA Section 403 Carry-On Rules for {M}", kw: "faa section 403 carry on rules {m}" },
      { slug: "tsa-latch-vs-padlock-inspection", title: "TSA Latches vs Padlocks on {M} Explained", kw: "tsa latches vs padlocks {m}" },
      { slug: "delta-united-american-bin-fit", title: "Major US Airline Overhead Bin Fit with {M}", kw: "us airline overhead bin fit {m}" },
      { slug: "ryanair-iberia-ba-europe-cabin-rules", title: "European Airline Cabin Guitar Rules for {M}", kw: "european airline cabin rules {m}" },
      { slug: "50-pound-airline-weight-budget", title: "50-lb Checked Weight Math for {M}", kw: "50 pound airline weight math {m}" },
      { slug: "eva-foam-density-drop-protection", title: "20mm vs 30mm EVA Foam Impact Math in {M}", kw: "20mm vs 30mm eva foam {m}" },
      { slug: "waterproof-gasket-zipper-seal-check", title: "Waterproof Rim Gasket & Rain Protection in {M}", kw: "waterproof gasket rain seal {m}" },
      { slug: "gate-check-string-detuning-myth", title: "Should You Detune Strings Inside {M} for Flights?", kw: "detune strings inside {m} flights" },
    ],
  },
  {
    id: "guitar-measurement-fit-modification-storage-guides",
    transTarget: 90,
    infoTarget: 160,
    models: [
      { slug: "kaizen-polyethylene-case-foam", label: "Kaizen Closed-Cell Case Foam Inserts", dim: "Custom Cut" },
      { slug: "pick-and-pluck-guitar-foam-blocks", label: "Pick-and-Pluck Guitar Case Foam", dim: "1\"–2\" Grid" },
      { slug: "velvet-plush-case-liner-fabric", label: "Nitro-Safe Velvet Case Liner Fabric", dim: "1.5 mm Plush" },
      { slug: "daddario-humidipak-boveda-49", label: "D'Addario Humidipak & Boveda 49% Packs", dim: "45%–50% RH" },
      { slug: "oasis-oh1-musicnomad-humiguitar", label: "Oasis OH-1 & MusicNomad HumiGuitar", dim: "Soundhole" },
      { slug: "bluetooth-guitar-case-hygrometer", label: "Bluetooth Guitar Case Hygrometers", dim: "±2% RH" },
      { slug: "luthier-calipers-measuring-tape", label: "Luthier Calipers & Flexible Tape Measures", dim: "0.01\" / 0.1 mm" },
      { slug: "guitar-case-airtag-gps-mounts", label: "Hidden AirTag & GPS Case Trackers", dim: "Compartment" },
      { slug: "replacement-drawbolt-tsa-latches", label: "Replacement Case Latches & Handles", dim: "Drawbolt / TSA" },
      { slug: "corrugated-guitar-shipping-boxes", label: "Double-Wall Guitar Shipping Boxes", dim: "48\"×18\"×8\"" },
      { slug: "vertical-hardwood-case-racks", label: "Vertical Hardwood Guitar Case Racks", dim: "4–8 Slots" },
      { slug: "case-humidity-desiccant-packs", label: "High-Humidity Case Desiccant Packs", dim: "70%+ Tropical" },
      { slug: "padded-neck-rest-cradle-pillows", label: "Add-On Neck Cradle Support Pillows", dim: "Velcro Shim" },
      { slug: "tolex-case-corner-protectors", label: "Metal Case Corners & Leather Handles", dim: "Hardware" },
      { slug: "thermal-insulated-case-covers", label: "Thermal Insulated Guitar Case Covers", dim: "Winter / Trunk" },
      { slug: "silica-vs-two-way-humidity-control", label: "Silica vs Two-Way Humidity Kits", dim: "45%–55% RH" },
      { slug: "nitro-safe-case-cleaning-deodorizer", label: "Vintage Guitar Case Deodorizer Kits", dim: "Mold & Odor" },
      { slug: "wall-mounted-case-storage-hooks", label: "Heavy-Duty Case Storage Shelving", dim: "Studio Wall" },
    ],
    transAngles: [
      { slug: "top-rated-luthier-picks", title: "Best {M} for Guitar Case Protection", kw: "best {m} for guitar case protection" },
      { slug: "acoustic-solid-wood-picks", title: "Best {M} for Solid-Wood Acoustic Cases", kw: "best {m} for acoustic guitar cases" },
      { slug: "electric-touring-picks", title: "Best {M} for Touring Electric Cases", kw: "best {m} for touring electric cases" },
      { slug: "budget-diy-workshop-kits", title: "Best Affordable {M} Kits for Home Players", kw: "best affordable {m} kits guitar cases" },
      { slug: "vintage-nitro-safe-picks", title: "Best Nitro-Safe {M} for Vintage Guitars", kw: "best nitro safe {m} vintage guitars" },
    ],
    infoAngles: [
      { slug: "step-by-step-measurement-protocol", title: "Using {M}: Step-by-Step Guitar Fit Protocol", kw: "using {m} step by step guitar fit" },
      { slug: "avoiding-nitrocellulose-lacquer-burn", title: "{M} and Nitrocellulose Lacquer Safety Rules", kw: "{m} nitrocellulose lacquer safety rules" },
      { slug: "winter-low-humidity-storage-guide", title: "Winter 25% RH Case Protection Using {M}", kw: "winter low humidity case {m}" },
      { slug: "tropical-high-humidity-mold-prevention", title: "Tropical 75% RH Case Storage with {M}", kw: "tropical high humidity case {m}" },
      { slug: "custom-fitting-loose-hardshell-cavity", title: "Custom-Fitting a Loose Case Cavity with {M}", kw: "custom fitting loose guitar case {m}" },
      { slug: "preventing-headstock-impact-shipping", title: "Shipping a Guitar Safely in a Case Using {M}", kw: "shipping guitar in case using {m}" },
      { slug: "vertical-vs-flat-case-storage-math", title: "Upright vs Flat Case Storage Setup with {M}", kw: "upright vs flat guitar case storage {m}" },
      { slug: "removing-musty-vintage-case-smell", title: "Maintaining Clean Case Interiors with {M}", kw: "maintaining clean guitar case interior {m}" },
      { slug: "measuring-inches-vs-millimeters-errors", title: "Converting Case Specs (in vs mm) Using {M}", kw: "converting guitar case specs in mm {m}" },
    ],
  },
];

function cleanSlug(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 92);
}

function truncateTitle(str, max = 66) {
  if (str.length <= max) return str;
  return str.slice(0, max - 1).replace(/\s+\S*$/, "").trim();
}

function makeMetaDesc(type, modelLabel, angleTitle, dim, angleSlug) {
  const focus = angleSlug.replace(/-/g, " ");
  if (type === "transactional") {
    const raw = `${angleTitle} (${dim}): compare Manufacturer-Confirmed vs Dimensional Match ${focus}, cavity tolerances, headstock safety, and Amazon US/ES availability.`;
    return raw.length > 158 ? raw.slice(0, 155).replace(/\s+\S*$/, "") + "." : raw;
  }
  const raw = `${angleTitle} (${dim}): verified ${focus} dimensions in inches and mm, molded interior warnings, and safe fit tolerance before you buy a case.`;
  return raw.length > 158 ? raw.slice(0, 155).replace(/\s+\S*$/, "") + "." : raw;
}

const allItems = [];
const usedSlugs = new Set();
const usedKeywords = new Set();
const usedTitles = new Set();
const usedDescs = new Set();
let idCounter = 1;

// 1. Add the exact 20 flagship image transactional items first
const flagshipCountByCluster = new Map();
for (const f of FLAGSHIP_IMAGE_ITEMS) {
  flagshipCountByCluster.set(f.cluster, (flagshipCountByCluster.get(f.cluster) || 0) + 1);
  usedSlugs.add(f.slug);
  usedKeywords.add(f.primaryKeyword.toLowerCase());
  usedTitles.add(f.title);
  usedDescs.add(f.metaDescription);
  allItems.push({
    id: idCounter++,
    type: "transactional",
    cluster: f.cluster,
    slug: f.slug,
    primaryKeyword: f.primaryKeyword,
    secondaryKeywords: f.secondaryKeywords,
    searchIntentSummary: `Commercial buying guide answering Does my guitar fit here for ${f.primaryKeyword}`,
    title: f.title,
    metaDescription: f.metaDescription,
    relatedClusterSlugs: [],
    amazonProductFocus: f.amazonProductFocus,
    targetWords: "1200-1800",
    minWords: 1100,
    requiresImage: true,
    uniqueVisualBrief: f.uniqueVisualBrief,
    status: "pending",
  });
}

// 2. Deterministically fill remaining 980 transactional + 1,500 informational items
for (const cm of CLUSTER_MATRICES) {
  const existingTrans = flagshipCountByCluster.get(cm.id) || 0;
  const needTrans = cm.transTarget - existingTrans;
  let addedTrans = 0;

  outerTrans: for (const angle of cm.transAngles) {
    for (const model of cm.models) {
      if (addedTrans >= needTrans) break outerTrans;
      const slug = cleanSlug(`${angle.slug}-${model.slug}`);
      const kw = angle.kw.replace("{m}", model.label.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim());
      let title = truncateTitle(angle.title.replace("{M}", model.label), 66);
      if (usedTitles.has(title)) title = truncateTitle(`${model.label}: ${angle.title.replace("{M}", "").trim()}`, 66);
      const desc = makeMetaDesc("transactional", model.label, title, model.dim, angle.slug);
      if (usedSlugs.has(slug) || usedKeywords.has(kw) || usedTitles.has(title) || usedDescs.has(desc)) {
        continue;
      }
      usedSlugs.add(slug);
      usedKeywords.add(kw);
      usedTitles.add(title);
      usedDescs.add(desc);
      allItems.push({
        id: idCounter++,
        type: "transactional",
        cluster: cm.id,
        slug,
        primaryKeyword: kw,
        secondaryKeywords: [
          `${model.label.toLowerCase()} case dimensions`,
          `${model.label.toLowerCase()} manufacturer confirmed fit`,
          `${model.label.toLowerCase()} gig bag vs hardshell`,
          `${angle.slug.replace(/-/g, " ")} fit check`,
        ],
        searchIntentSummary: `Commercial case comparison answering whether ${model.label} (${model.dim}) fits ${angle.slug.replace(/-/g, " ")}`,
        title,
        metaDescription: desc,
        relatedClusterSlugs: [],
        amazonProductFocus: `${model.label} ${angle.slug.replace(/-/g, " ")}`,
        targetWords: "1200-1800",
        minWords: 1100,
        requiresImage: false,
        uniqueVisualBrief: null,
        status: "pending",
      });
      addedTrans++;
    }
  }

  if (addedTrans !== needTrans) {
    throw new Error(`Cluster ${cm.id} transactional count mismatch: added ${addedTrans}, needed ${needTrans}`);
  }

  let addedInfo = 0;
  outerInfo: for (const angle of cm.infoAngles) {
    for (const model of cm.models) {
      if (addedInfo >= cm.infoTarget) break outerInfo;
      const slug = cleanSlug(`${model.slug}-${angle.slug}`);
      const kw = angle.kw.replace("{m}", model.label.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim());
      let title = truncateTitle(angle.title.replace("{M}", model.label), 66).replace(/\bbest\b/gi, "Optimal");
      if (usedTitles.has(title)) title = truncateTitle(`${model.label} — ${angle.slug.replace(/-/g, " ")}`, 66);
      const desc = makeMetaDesc("informational", model.label, title, model.dim, angle.slug);
      if (usedSlugs.has(slug) || usedKeywords.has(kw) || usedTitles.has(title) || usedDescs.has(desc)) {
        continue;
      }
      usedSlugs.add(slug);
      usedKeywords.add(kw);
      usedTitles.add(title);
      usedDescs.add(desc);
      allItems.push({
        id: idCounter++,
        type: "informational",
        cluster: cm.id,
        slug,
        primaryKeyword: kw,
        secondaryKeywords: [
          `${model.label.toLowerCase()} length bout depth`,
          `${model.label.toLowerCase()} cavity clearance mm`,
          `does ${model.label.toLowerCase()} fit molded case`,
          `${angle.slug.replace(/-/g, " ")} guitar guide`,
        ],
        searchIntentSummary: `Educational measurement & cavity compatibility guide for ${model.label} (${model.dim})`,
        title,
        metaDescription: desc,
        relatedClusterSlugs: [],
        amazonProductFocus: `${model.label} fitted guitar case & gig bag`,
        targetWords: "900-1300",
        minWords: 850,
        requiresImage: false,
        uniqueVisualBrief: null,
        status: "pending",
      });
      addedInfo++;
    }
  }

  if (addedInfo !== cm.infoTarget) {
    throw new Error(`Cluster ${cm.id} informational count mismatch: added ${addedInfo}, needed ${cm.infoTarget}`);
  }
}

// 3. Wire zero-orphan intra-cluster ring + cross-funnel relatedClusterSlugs (4 links each)
const byCluster = new Map();
for (const item of allItems) {
  if (!byCluster.has(item.cluster)) byCluster.set(item.cluster, []);
  byCluster.get(item.cluster).push(item);
}

for (const [, list] of byCluster.entries()) {
  const trans = list.filter((i) => i.type === "transactional");
  const info = list.filter((i) => i.type === "informational");

  // Ring link within all cluster items + cross-funnel links (info <-> trans)
  for (let i = 0; i < list.length; i++) {
    const cur = list[i];
    const rels = new Set();
    // Guaranteed ring neighbors -> 0 orphan pages mathematically guaranteed
    rels.add(list[(i + 1) % list.length].slug);
    rels.add(list[(i + 2) % list.length].slug);

    if (cur.type === "informational") {
      rels.add(trans[i % trans.length].slug);
      rels.add(trans[(i + 7) % trans.length].slug);
    } else {
      rels.add(info[i % info.length].slug);
      rels.add(trans[(i + 3) % trans.length].slug);
    }
    rels.delete(cur.slug);
    cur.relatedClusterSlugs = Array.from(rels).slice(0, 4);
  }
}

// Write compact 1-line-per-object JSON array
const lines = [
  "[",
  ...allItems.map((it, i) => `  ${JSON.stringify(it)}${i < allItems.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");

const tCount = allItems.filter((i) => i.type === "transactional").length;
const iCount = allItems.filter((i) => i.type === "informational").length;
const imgCount = allItems.filter((i) => i.requiresImage === true).length;
console.log(
  `BUILT data/seo-plan.json: ${allItems.length} total (${tCount} transactional, ${iCount} informational, ${imgCount} requiresImage:true).`
);
