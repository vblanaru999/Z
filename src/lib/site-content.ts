export const COMPANY = {
  name: "Delivery Force",
  legal: "Delivery Force Corp.",
  phone: "253.656.5787",
  phoneHref: "tel:+12536565787",
  email: "info@deliveryforce.net",
  address: "16400 Southcenter Pkwy #206, Seattle, WA 98188",
  hours: "Monday – Friday, 9am to 5pm, Pacific Time",
};

export const SOLUTION_LINKS = [
  { href: "/ecommerce", label: "E-Commerce" },
  { href: "/retailers", label: "Retailers" },
  { href: "/medical-labs", label: "Medical Labs" },
  { href: "/food-suppliers", label: "Food Suppliers" },
  { href: "/residential", label: "Residential" },
] as const;

export const COMPANY_LINKS = [
  { href: "/why-choose-us", label: "What We Do" },
  { href: "/about", label: "About" },
  { href: "/news", label: "News & Articles" },
  { href: "/services", label: "Services" },
] as const;

export const SEARCH_PAGES = [
  { href: "/", title: "Tracking", blurb: "Track a shipment and start a same-day or next-day delivery." },
  { href: "/ecommerce", title: "E-Commerce", blurb: "Same-day and next-day parcel delivery for online stores." },
  { href: "/retailers", title: "Retailers", blurb: "Store-to-door delivery with picture proof and signatures." },
  { href: "/medical-labs", title: "Medical Labs", blurb: "Time-sensitive medical and lab deliveries." },
  { href: "/food-suppliers", title: "Food Suppliers", blurb: "Same-day and next-day food delivery." },
  { href: "/residential", title: "Residential", blurb: "Home delivery with live tracking and photo proof." },
  { href: "/why-choose-us", title: "What We Do", blurb: "Dedicated routes, outsourced fleet, and custom delivery windows." },
  { href: "/about", title: "About", blurb: "Mission, culture, and the Delivery Force team." },
  { href: "/news", title: "News & Articles", blurb: "Notes on parcel pricing, drivers, and dedicated delivery." },
  { href: "/services", title: "Services", blurb: "Fleet, last-mile operations, and driver support." },
  { href: "/contact-us", title: "Contact", blurb: "Kent office hours, phone, email, and a message form." },
  { href: "/big-shipping-advantages", title: "Rate comparison", blurb: "Compare Delivery Force fees with other carriers." },
  { href: "/savings-calculator", title: "Savings calculator", blurb: "Estimate residential fee savings by daily volume." },
  { href: "/apply", title: "Drive with us", blurb: "Driver openings in Washington and Oregon." },
  { href: "/jobs", title: "Jobs", blurb: "Career information for delivery drivers." },
  { href: "/rate", title: "Rate + Ship", blurb: "Request a delivery rate for your lanes." },
  { href: "/service-map", title: "Service map", blurb: "Same-day and next-day coverage in the Northwest." },
] as const;

export type IndustryPage = {
  slug: string;
  title: string;
  heading: string;
  accent: string;
  lede: string;
  hero: string;
  practices: string[];
  ctaLabel: string;
  ctaHref: string;
};

export const INDUSTRY_PAGES: IndustryPage[] = [
  {
    slug: "ecommerce",
    title: "E-Commerce",
    heading: "Best Solution For E-Commerce Shipments",
    accent: "Solution",
    lede: "Online orders move with live tracking, email, and text updates, so shoppers can see where a parcel is from pickup through the doorstep.",
    hero: "/site/hero-ecommerce.jpg",
    practices: [
      "From pickup to the next stop on the route, customers can follow the parcel and receive a photo when it is delivered.",
      "Peak season volume is part of the plan, and the published rates do not add a peak surcharge.",
    ],
    ctaLabel: "Get set up before peak season",
    ctaHref: "/contact-us",
  },
  {
    slug: "retailers",
    title: "Retailers",
    heading: "Best Solution For Retailers",
    accent: "Solution",
    lede: "Retail orders go out with live tracking, so store customers get the same status updates they expect from a dedicated delivery partner.",
    hero: "/site/hero-retail.jpg",
    practices: [
      "Business deliveries include picture proof and a signature at no extra charge, so inventory stays accounted for.",
      "Fewer add-on fees keep the shipping cost easier to predict. Use the savings calculator, then ask for a custom rate.",
    ],
    ctaLabel: "Calculate savings",
    ctaHref: "/savings-calculator",
  },
  {
    slug: "medical-labs",
    title: "Medical Labs",
    heading: "Best Solution For Medical Labs",
    accent: "Solution",
    lede: "When medicine, specimens, or supplies need to move the same day or the next day, the route is built around the clock, not a generic parcel window.",
    hero: "/site/hero-medical.jpg",
    practices: [
      "GPS tracking and a delivery photo give the lab and the receiver a clear record that the package arrived on time.",
      "Time-sensitive work can be set up as a custom route. Tell us the window, the handling notes, and the stops.",
    ],
    ctaLabel: "Customize a medical route",
    ctaHref: "/contact-us",
  },
  {
    slug: "food-suppliers",
    title: "Food Suppliers",
    heading: "Best Solution For Food Suppliers",
    accent: "Solution",
    lede: "Food that has to stay on schedule can move the same day or the next day, with tracking from the dock to the customer.",
    hero: "/site/hero-food.jpg",
    practices: [
      "Drivers follow the route with GPS, and a photo at the door confirms the drop.",
      "If the delivery window is tight, we can shape the route around your pickup time and your customers’ receiving hours.",
    ],
    ctaLabel: "Plan a food delivery route",
    ctaHref: "/contact-us",
  },
  {
    slug: "residential",
    title: "Residential",
    heading: "Best Solution For Residential",
    accent: "Solution",
    lede: "Home deliveries include a next-stop text and a picture at the door, so the person waiting at home can see the parcel from dispatch to drop-off.",
    hero: "/site/hero-residential.jpg",
    practices: [
      "GPS tracking and picture proof show that the package reached the right address.",
      "Residential routes are priced without the usual stack of carrier add-ons. Compare the fees, then ask for a demo of the tracking.",
    ],
    ctaLabel: "See the savings",
    ctaHref: "/savings-calculator",
  },
];

export const FEATURES = [
  {
    title: "Courier Pro",
    text: "A trained driver in uniform delivers the package with care.",
  },
  {
    title: "On-Time Delivery",
    text: "Same-day and next-day windows are the core of the service.",
  },
  {
    title: "GPS Tracking",
    text: "Shipments with special instructions can be followed stop by stop.",
  },
  {
    title: "Visual Picture POD",
    text: "A photo at the door is part of the delivery record.",
  },
  {
    title: "No Peak Surcharge",
    text: "Published rates stay readable, including during peak season.",
  },
] as const;

export const COMPARISON_ROWS = [
  ["Peak Season Surcharge", "FREE", "$0.50–$3.00", "$0.50–$3.00", "$0.50–$3.00"],
  ["Visual Proof of Delivery", "FREE", "not offered", "FREE", "not offered"],
  ["Text notification to receiver", "FREE", "not offered", "not offered", "not offered"],
  ["Live GPS of Driver to receiver", "FREE", "not offered", "not offered", "not offered"],
  ["Daily Pickup w/$99+ Weekly invoice", "FREE", "$16.50", "$30.00", "$16.50"],
  ["Signature Required - commercial", "FREE", "FREE", "$5.55", "$5.55"],
  ["Declared Value per $100 extra", "$1", "$1.15", "$1.15", "$1.20"],
  ["Declared Value Minimum Charge", "$1", "$1.15", "$1.15", "$3.45"],
  ["Signature Required - residential", "$2", "$5.55", "$5.55", "$5.55"],
  ["Residential Delivery Fee", "$2", "$4.25", "$4.35", "$4.80"],
  ["Delivery Area Surcharge", "$2", "$4.00", "$3.10", "$4.70"],
  ["Extended Area Surcharge", "$3", "$5.90", "$3.70", "$5.90"],
  ["Future On-Call pickup fee", "$3", "$6.90", "$5.00", "$5.90"],
  ["Saturday Delivery Guarantee", "$9", "$16.00", "$16.00", "$16.00"],
  ["Invalid, Missing, or no account #", "$9", "$18.00", "$18.00", "$18.00"],
  ["Address Correction", "$9", "$18.00", "$18.00", "$18.00"],
  ["Additional Handling - Weight", "$9", "$16.00", "$25.00", "$25.50"],
  ["Additional Handling - Dimensions", "$9", "$16.00", "$45.00 – $65.00", "$15.00"],
  ["Additional Handling - Packaging", "$9", "$16.00", "$50.00", "$15.25"],
  ["C.O.D.", "$9", "$16.50", "$16.50", "$16.50"],
  ["Large Package Surcharge Fee", "$49", "$105.00", "$130.00", "$130.00"],
  ["DIM weight factor - greater is better", "200", "166", "166", "139"],
] as const;

export const SAVINGS_PER_PACKAGE = 2.25;
export const SAVINGS_VOLUMES = [100, 500, 1000, 2500] as const;
export const SAVINGS_PERIODS = [
  { label: "Your Savings per day (1)", days: 1 },
  { label: "Your Savings per week (5)", days: 5 },
  { label: "Your Savings per month (21)", days: 21 },
  { label: "Your Savings per quarter (63)", days: 63 },
  { label: "Your Savings per year (250)", days: 250 },
] as const;

export function savingsAmount(packagesPerDay: number, days: number): number {
  return packagesPerDay * days * SAVINGS_PER_PACKAGE;
}

export function formatUsd(amount: number): string {
  return amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export const NEWS_POSTS = [
  {
    slug: "negotiating-fortitude",
    title: "Negotiating Fortitude – Pricing in the Parcel Delivery Industry?",
    date: "September 22, 2017",
    tags: ["Drivers", "Local Delivery", "Parcel Delivery Industry", "Pricing", "Shippers"],
    image: "/site/vans-street.jpg",
    excerpt:
      "The last note in a three-part series on parcel pricing: once a shipper knows the fee stack and has more than one carrier, the remaining lever is a clear negotiation.",
    body: [
      "Shippers often compare only the base residential fee and miss the surcharges that show up later. A useful negotiation starts with the full list: pickup, signature, area fees, corrections, and peak charges.",
      "Carrier diversity matters because a single national rate card leaves little room to push back. A regional same-day option gives the shipper a second price to put on the table.",
      "Negotiating fortitude is the habit of asking for the all-in cost, writing it down, and walking away from a fee that does not match the service.",
    ],
  },
  {
    slug: "carrier-diversity",
    title: "Carrier Diversity – Pricing in the Parcel Delivery Industry?",
    date: "September 15, 2017",
    tags: ["Local Delivery", "Shippers"],
    image: "/site/vans-waterfront.jpg",
    excerpt:
      "Part two of the pricing series: a shipper with only one carrier has little leverage, even when the market has more local options than it used to.",
    body: [
      "The parcel market has more regional delivery companies than it did a decade ago, but many shippers still renew the same national contract by default.",
      "A second carrier does not have to take every package. It can cover the residential stops, the Saturday window, or the lanes where surcharges pile up.",
      "Diversity is useful only if the shipper actually prices the alternative. A quote that sits unused does not change the invoice.",
    ],
  },
  {
    slug: "knowledge-pricing",
    title: "Knowledge – Pricing in the Parcel Delivery Industry?",
    date: "September 13, 2017",
    tags: ["Local Delivery", "Parcel Delivery Industry", "Shippers"],
    image: "/site/hero-ecommerce.jpg",
    excerpt:
      "Part one of the pricing series: parcel invoices are easier to challenge when the shipper can name each fee and what it is supposed to buy.",
    body: [
      "Pricing talk in parcel delivery has gotten louder, but many invoices are still accepted without a line-by-line read.",
      "Knowledge starts with the accessorials: residential fees, delivery area charges, address corrections, and dimensional weight. Those lines often cost more than the advertised base rate.",
      "A shipper who can explain the invoice can ask a better question: which of these fees does this lane actually need?",
    ],
  },
  {
    slug: "dedicated-delivery",
    title: "What Does Dedicated Delivery Mean?",
    date: "August 21, 2017",
    tags: ["Drivers", "Shippers"],
    image: "/site/delivery-door.jpg",
    excerpt:
      "Dedicated delivery means the route, the driver, and the stops belong to one shipper for that window, instead of riding along with everyone else’s parcels.",
    body: [
      "A dedicated route is built around one customer’s pickup time, stop order, and delivery promise. The van is not filled with unrelated freight just to make the miles pay.",
      "That setup helps when product should not be mixed, when a store needs a set arrival time, or when the brand on the doorstep matters.",
      "It is a different product from a shared parcel network. The price should be read as a route, not as a single package label.",
    ],
  },
  {
    slug: "drivers-looking-for",
    title: "What Are Drivers Looking for From Employers?",
    date: "August 16, 2017",
    tags: ["Drivers", "Shippers"],
    image: "/site/driver-portrait.jpg",
    excerpt:
      "Delivery demand is high and experienced drivers have choices. Pay, schedule, and day-to-day respect decide who stays.",
    body: [
      "Drivers compare more than the hourly number. They look at whether the route is planned, whether the van is maintained, and whether a problem on the road gets a real answer.",
      "Flexible weeks help, but so does a schedule a person can plan a life around. Surprise overtime without notice pushes good drivers out.",
      "A company that treats the driver as the face of the customer’s brand has to back that up with equipment, training, and pay that starts on day one.",
    ],
  },
  {
    slug: "finding-good-drivers",
    title: "Is Everybody Having Trouble Finding Good Drivers?",
    date: "August 15, 2017",
    tags: ["Shippers"],
    image: "/site/fleet-dusk.jpg",
    excerpt:
      "The driver pool looks different than it did five years ago. Many new hires are new to the work, and carriers are competing for the same people.",
    body: [
      "Carriers that used to see a line of experienced applicants now train more people from the start. That makes onboarding, safety, and ride-alongs part of the delivery product.",
      "Shippers feel the shortage when a route is late or a stop is missed. The fix is rarely a pep talk. It is a job a careful driver will keep.",
      "Companies that invest in the driver bench are the ones that can still promise a same-day window when volume jumps.",
    ],
  },
] as const;

export const SERVICE_AREAS = [
  "Seattle",
  "Kent",
  "Renton",
  "Bellevue",
  "Tacoma",
  "Everett",
  "Sumner",
  "Portland",
] as const;

export const DEMO_SHIPMENTS = [
  {
    id: "DF-1001",
    status: "Out for delivery",
    detail: "On the Kent route. Next stop is yours.",
    eta: "Today, 2:40 pm PT",
  },
  {
    id: "DF-1002",
    status: "Delivered",
    detail: "Left at the front door. Photo proof is on file.",
    eta: "Yesterday, 4:12 pm PT",
  },
  {
    id: "DF-1003",
    status: "Picked up",
    detail: "Scanned at the Seattle hub and waiting for the evening route.",
    eta: "Tomorrow, by 6:00 pm PT",
  },
] as const;
