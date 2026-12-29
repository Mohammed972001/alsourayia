// English copy (the owner, 2026-12-28: «ركز علي الانجليزي», and «ركز علي الظهور في الاسعار موجود الارخص وموجود الخامات
// الغالية»). Written fresh in English for this shop; never translated or copied from a sister site.
// Facts come from site.ts and prices from products.ts only. The owner has not said whether a starting price includes
// fitting, so no line here says it does; and no line promises service in English.

import { getProduct } from "./products";
import { site } from "./site";

/** The owner's starting price per square metre for a product; every product on an English page must have one. */
function priceFrom(slug: string): number {
  const price = getProduct(slug).priceFrom;
  if (price === null) throw new Error(`No owner price for ${slug}`);
  return price;
}

const opening = site.hours[0];
/** «daily, 09:00–22:00», from the hours in site.ts. */
export const hoursEn = `${opening.dayOfWeek.length === 7 ? "daily" : opening.dayOfWeek.join(", ")}, ${opening.opens}–${opening.closes}`;

type ParquetType = {
  slug: string;
  name: string;
  priceFrom: number;
  what: string;
  bestFor: string;
  water: string;
  laying: string;
};

// The three parquet floors, lowest starting price first.
const types: ParquetType[] = [
  {
    slug: "vinyl-roll",
    name: "Parquet vinyl roll",
    priceFrom: priceFrom("vinyl-roll"),
    what: "A flexible PVC roll, usually 2–2.6 mm thick, printed with a wood look",
    bestFor: "Shops, showrooms, warehouses and rented flats",
    water: "The surface does not soak up water and can be mopped every day",
    laying: "Cut to the room from rolls usually 2, 3 or 4 m wide, so there are few seams",
  },
  {
    slug: "parket",
    name: "HDF wood parquet",
    priceFrom: priceFrom("parket"),
    what: "Planks of pressed wood fibre (HDF) with a printed wood face",
    bestFor: "Bedrooms, majlis rooms, living rooms and other dry rooms",
    water: "Standing water and damp harm it, so it stays out of kitchens and bathrooms",
    laying: "Planks laid in the direction agreed at the inspection, over level tiles or marble",
  },
  {
    slug: "water-resistant-carpet",
    name: "SPC water-resistant parquet",
    priceFrom: priceFrom("water-resistant-carpet"),
    what: "Rigid click planks with a pressed stone-composite core and a wood-look face",
    bestFor: "Kitchens, annexes, laundry rooms and entrances",
    water: "Spills and daily mopping do not affect the planks",
    laying: "Planks click together edge to edge over level tiles, with no breaking up of the floor",
  },
].sort((a, b) => a.priceFrom - b.priceFrom);

const [lowest, , highest] = types;
const bySlug = (slug: string) => types.find((t) => t.slug === slug)!;
const vinyl = bySlug("vinyl-roll");
const wood = bySlug("parket");
const spc = bySlug("water-resistant-carpet");

export const parquetEn = {
  path: "/en/parquet-flooring-riyadh",
  seoTitle: `Parquet Flooring in Riyadh from ${lowest.priceFrom} SAR/m² | ${site.nameEn}`,
  seoDescription: `Parquet flooring in Riyadh, supplied and fitted: parquet vinyl from ${vinyl.priceFrom} SAR/m², HDF wood parquet from ${wood.priceFrom} and SPC water-resistant parquet from ${spc.priceFrom}. Free measuring and a free sample.`,
  eyebrow: "Parquet flooring in Riyadh",
  h1: `Parquet flooring in Riyadh, from ${lowest.priceFrom} SAR per m²`,
  lead: `${site.nameEn} supplies and fits three parquet floors in Riyadh: parquet vinyl roll from ${vinyl.priceFrom} SAR per m², HDF wood parquet from ${wood.priceFrom} SAR and SPC water-resistant parquet from ${spc.priceFrom} SAR. Inspection and measuring are free in Riyadh, the sample is free before you order, and we deliver to every city in Saudi Arabia.`,
  prices: {
    title: "Parquet prices, from the lowest to the highest",
    intro: `The lowest starting price is ${lowest.name.toLowerCase()} at ${lowest.priceFrom} SAR per m², and the highest is ${highest.name} at ${highest.priceFrom} SAR. These are the shop's starting prices per square metre: the final price depends on the model and the quantity, and we confirm it in a quote on WhatsApp after measuring.`,
    caption: "Three parquet floors compared, lowest starting price first",
    corner: "Compared",
    rows: [
      { label: "From", values: types.map((t) => `${t.priceFrom} SAR per m²`) },
      { label: "What it is", values: types.map((t) => t.what) },
      { label: "Best for", values: types.map((t) => t.bestFor) },
      { label: "With water", values: types.map((t) => t.water) },
      { label: "How it is laid", values: types.map((t) => t.laying) },
    ],
    types,
  },
  answers: {
    title: "Short answers",
    items: [
      {
        q: "Which parquet suits offices, showrooms and company projects?",
        a: `Shop and showroom owners choose parquet vinyl roll, from ${vinyl.priceFrom} SAR per m², when they want a new floor without breaking the tiles: a roll 2, 3 or 4 m wide covers a space with few seams, and the surface takes daily mopping. Offices that stay dry can have HDF wood parquet, from ${wood.priceFrom} SAR per m², for thicker planks closer to wood. Send the area and photos of each space on WhatsApp. We inspect and measure for free in Riyadh, supply and fit, and deliver to every city in Saudi Arabia for branches outside Riyadh.`,
      },
      {
        q: "Which parquet suits my home?",
        a: `Pick by room. Bedrooms, majlis rooms and living rooms that stay dry suit HDF wood parquet, from ${wood.priceFrom} SAR per m². The kitchen, the annex, the laundry room and the entrance need SPC water-resistant parquet, from ${spc.priceFrom} SAR per m², because its stone-composite core does not swell with spilled water. For a rented flat or a smaller budget, parquet vinyl roll starts at ${vinyl.priceFrom} SAR per m². Take a free sample home, lay it next to your sofa and door, and look at it in daylight and again under the evening lights before you choose.`,
      },
    ],
  },
  faqTitle: "Questions about parquet flooring",
  faq: [
    {
      q: "Is the price per square metre the final price?",
      a: "No, it is the starting price of each type. The final price depends on the model and the quantity. We confirm it after measuring and send the quote on WhatsApp.",
    },
    {
      q: "Can parquet go over my existing tiles or marble?",
      a: "Usually yes, if the floor is firm and level. We check it at the free inspection and tell you if it needs levelling first. We also measure the gap under the doors, because the new floor raises the level a little.",
    },
    {
      q: "Is SPC parquet really water-resistant?",
      a: "The planks themselves are not affected by spilled water or daily mopping. A leak under the floor, or water left standing for a long time, has to be fixed at its source before fitting, because that problem stays in the floor underneath.",
    },
    {
      q: "Can I put SPC parquet in a bathroom?",
      a: "A bathroom that stays wet all day is better with anti-slip bathroom rubber. SPC belongs in the kitchen, the annex and the entrance, where water is a passing spill.",
    },
    {
      q: "Do you deliver outside Riyadh?",
      a: `Yes, to every city in Saudi Arabia; inspection and fitting are in Riyadh. Delivery inside Riyadh starts from ${site.deliveryFrom} SAR and takes one to three days, and outside Riyadh the cost depends on the location.`,
    },
    {
      q: "Where can I see the samples?",
      a: `At the shop, ${site.addressEn}, open ${hoursEn}. You can also ask for a free sample on WhatsApp.`,
    },
  ],
  more: {
    title: "The same floors on our Arabic pages",
    note: "(Arabic)",
    links: [
      { path: "/products/category/parquet", label: "All parquet floors compared" },
      ...types.map((t) => ({ path: `/products/${t.slug}`, label: t.name })),
      { path: "/prices", label: "Prices of every floor we sell" },
    ],
  },
  contact: {
    title: "Visit the shop or send a message",
    whatsapp: "Ask on WhatsApp",
    sample: "Ask for a free sample",
    call: "Call",
    hoursLabel: "Open",
    addressLabel: "Shop",
  },
};
