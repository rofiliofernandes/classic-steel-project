// Shared by the Worker (server-rendered HTML for search engines) and the React app.
// Plain TypeScript only: no browser or Worker APIs here.
export const BRAND = "Classic Steel";
export const TAGLINE = "SS Railing & MS Fabrication";
export const STREET = "Panzorconi";
export const LOCALITY = "Cuncolim";
export const REGION = "Goa";
export const POSTAL = "403703";
export const AREAS = ["Cuncolim", "Chinchinim", "Quepem", "Velim", "Assolna", "Margao"];
export const SERVICE_IMAGE_LIMIT = 10;

export function slugify(t: string) {
  return String(t || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
export const serviceSlug = (title: string) => slugify(title);

export function parseImages(v: any): string[] {
  if (Array.isArray(v)) return v.filter((x) => typeof x === "string" && x);
  try {
    const a = JSON.parse(String(v || "[]"));
    return Array.isArray(a) ? a.filter((x) => typeof x === "string" && x) : [];
  } catch {
    return [];
  }
}

// The photos shown for a service: its own pictures first, then published project photos filed under the same name.
export function serviceGallery(s: any, photos: any[]): string[] {
  const own = parseImages(s.images);
  const list = own.length ? own : s.image_url ? [s.image_url] : [];
  if (s.include_projects !== 0 && s.include_projects !== false) {
    const title = String(s.title || "").toLowerCase();
    const hidden = parseImages(s.hidden_photos);
    for (const p of photos) {
      if (list.length >= SERVICE_IMAGE_LIMIT) break;
      if (hidden.includes(p.image_url)) continue;
      if (String(p.category || p.occasion || "").toLowerCase() === title && p.image_url && !list.includes(p.image_url))
        list.push(p.image_url);
    }
  }
  return list.slice(0, SERVICE_IMAGE_LIMIT);
}

const PLACES = `${LOCALITY}, ${REGION}`;
type Copy = { h1: string; short: string; intro: string; trade: string; alt: string; faqs: { q: string; a: string }[] };
const priceFaq = (what: string) => ({
  q: `How much does ${what} cost?`,
  a: `The price depends on the size, design and material, and steel rates change, so we quote every job separately. Send your measurements and a photo on WhatsApp and we will give you a quote.`,
});
// Written in the words customers use. Keyed by the service's slug; any other service gets generic copy below.
const COPY: Record<string, Omit<Copy, "faqs"> & { faqs: { q: string; a: string }[] }> = {
  "ss-railing": {
    h1: `Steel Railing for Stairs & Balconies in ${PLACES}`,
    short: "Steel Railing for Stairs & Balconies",
    intro: `Looking for a steel railing for your stairs, balcony or terrace? ${BRAND} designs, makes and fits staircase, balcony and terrace railings to suit your space, in ${LOCALITY} and across South Goa.`,
    trade: `We work in stainless steel (SS) and mild steel (MS), with a clean, premium finish that lasts.`,
    alt: "Steel staircase railing",
    faqs: [
      priceFaq("a steel railing for stairs"),
      {
        q: "Can you make a railing for a balcony or terrace too?",
        a: "Yes. We make railings for stairs, balconies and terraces, made to suit your space.",
      },
      {
        q: "What is the difference between SS and MS railing?",
        a: "SS means stainless steel, which resists rust and needs very little upkeep. MS means mild steel, which is strong and usually costs less, but needs paint to protect it from rust.",
      },
    ],
  },
  "ms-gate-and-grill": {
    h1: `Main Gate & Window Grill Making in ${PLACES}`,
    short: "Main Gate & Window Grill Making",
    intro: `Need a main gate, house gate or window grill? ${BRAND} makes strong, secure and stylish gates and grills, made to your design and size, in ${LOCALITY} and across South Goa.`,
    trade: `We do MS (mild steel) fabrication and welding work, finished properly so it lasts.`,
    alt: "Iron gate and window grill",
    faqs: [
      priceFaq("a main gate or window grill"),
      {
        q: "Can you make a gate or grill to my own design?",
        a: "Yes. Every job is custom work. Send us a photo or a sketch and the measurements on WhatsApp.",
      },
      {
        q: "What kinds of gates and grills do you make?",
        a: "Main gates, house gates and window grills, made to suit your space and your needs.",
      },
    ],
  },
  "safety-door": {
    h1: `Safety Door & Grill Door for Homes and Flats in ${PLACES}`,
    short: "Safety Door & Grill Door",
    intro: `Want a safety door or grill door for your house or flat? ${BRAND} makes safety doors that give you protection, safety and peace of mind, made to fit your entrance, in ${LOCALITY} and across South Goa.`,
    trade: `Our safety doors are made in steel, with a clean finish.`,
    alt: "Safety door",
    faqs: [
      priceFaq("a safety door"),
      {
        q: "What is a safety door for?",
        a: "A safety door fits outside your main door, so you can keep the main door open for air and light while your home stays secure.",
      },
      {
        q: "Can you make a safety door for a flat?",
        a: "Yes. Send us the door measurements and a photo on WhatsApp and we will advise you.",
      },
    ],
  },
  "roof-shed": {
    h1: `Roof Shed for Parking, Terrace & Courtyard in ${PLACES}`,
    short: "Roof Shed for Parking, Terrace & Courtyard",
    intro: `Need a shed for your car parking, terrace or courtyard? ${BRAND} makes weather-proof, long-lasting roof sheds, in ${LOCALITY} and across South Goa.`,
    trade: `We build the steel structure and roofing together, made to the size of your space.`,
    alt: "Roof shed",
    faqs: [
      priceFaq("a roof shed"),
      { q: "Where can a roof shed be used?", a: "Over car parking, terraces and courtyards. Tell us the space and we will advise you." },
    ],
  },
  "aluminium-windows": {
    h1: `Aluminium & Sliding Windows in ${PLACES}`,
    short: "Aluminium & Sliding Windows",
    intro: `Looking for new windows for your home? ${BRAND} makes light, stylish and modern aluminium windows, in ${LOCALITY} and across South Goa.`,
    trade: `We make windows in aluminium, fitted to suit your openings.`,
    alt: "Aluminium window",
    faqs: [
      priceFaq("aluminium windows"),
      { q: "Why choose aluminium windows?", a: "They are light, do not rust, need very little upkeep and suit modern homes." },
    ],
  },
  "glass-work": {
    h1: `Glass Work & Glass Railing in ${PLACES}`,
    short: "Glass Work & Glass Railing",
    intro: `Looking for glass work for your home or shop? ${BRAND} does glass railings, partitions and more, with a clean look and a premium finish, in ${LOCALITY} and across South Goa.`,
    trade: `Glass work is done together with our steel fabrication, so fittings and finish match.`,
    alt: "Glass work",
    faqs: [
      priceFaq("glass work"),
      { q: "What glass work do you do?", a: "Glass railings, partitions and more. Tell us what you need on WhatsApp." },
    ],
  },
  "glass-railing": {
    h1: `Glass Railing for Stairs & Balconies in ${PLACES}`,
    short: "Glass Railing for Stairs & Balconies",
    intro: `Want a glass railing for your stairs or balcony? ${BRAND} makes clear, modern glass railings, made to suit your space, in ${LOCALITY} and across South Goa.`,
    trade: `Glass is fitted with steel fittings, made to measure.`,
    alt: "Glass railing",
    faqs: [priceFaq("a glass railing")],
  },
  fabrication: {
    h1: `Welding & Fabrication Work in ${PLACES}`,
    short: "Welding & Fabrication Work",
    intro: `Looking for a welder or fabrication work near ${LOCALITY}? ${BRAND} does all types of fabrication, custom work as per your needs, for homes and businesses across South Goa.`,
    trade: `From gates and grills to custom steel work, we weld and fabricate to your design.`,
    alt: "Steel fabrication work",
    faqs: [
      priceFaq("fabrication work"),
      {
        q: "What fabrication work do you do?",
        a: "All types of fabrication, custom work as per your needs. Send us your requirement on WhatsApp.",
      },
    ],
  },
  "metal-railing": {
    h1: `Metal Railing for Stairs & Balconies in ${PLACES}`,
    short: "Metal Railing for Stairs & Balconies",
    intro: `Need a metal railing for your stairs or balcony? ${BRAND} makes sturdy, stylish metal railings, made to suit your space, in ${LOCALITY} and across South Goa.`,
    trade: `We make railings in steel, finished cleanly.`,
    alt: "Metal staircase railing",
    faqs: [priceFaq("a metal railing")],
  },
};
export function serviceCopy(title: string, phoneDisplay: string): Copy {
  const specific = COPY[slugify(title)];
  const common = [
    { q: `Which areas do you serve?`, a: `We work in ${AREAS.join(", ")} and nearby parts of South Goa.` },
    {
      q: `How do I get a quote?`,
      a: `Call or WhatsApp ${phoneDisplay} with your requirement, and send photos and measurements if you have them.`,
    },
    { q: `Where is your workshop?`, a: `${BRAND}, ${STREET}, ${LOCALITY}, ${REGION} ${POSTAL}.` },
  ];
  if (specific) return { ...specific, faqs: [...specific.faqs, ...common] };
  return {
    h1: `${title} in ${PLACES}`,
    short: title,
    intro: `${BRAND} makes and installs ${title} for homes and businesses in ${LOCALITY} and across South Goa. Every job is custom work, made to suit your space and your needs.`,
    trade: `Strong structure, clean finish, delivered on time.`,
    alt: title,
    faqs: [priceFaq(title), ...common],
  };
}
export function serviceAlt(title: string, n?: number) {
  const c = COPY[slugify(title)];
  return `${c?.alt || title} by ${BRAND} in ${LOCALITY}, ${REGION}${n ? ` (photo ${n})` : ""}`;
}
export function serviceTitleTag(title: string) {
  const c = COPY[slugify(title)];
  return `${c?.h1 || `${title} in ${PLACES}`} | ${BRAND}`;
}
export function serviceMetaDescription(title: string, description?: string) {
  const c = COPY[slugify(title)];
  const lead = c ? c.intro : `${title} in ${PLACES} by ${BRAND}.`;
  return `${lead} Call or WhatsApp for a quote.`.replace(/\s+/g, " ").slice(0, 300);
}

// The words shown on the site for each service (the admin keeps the original names, which photos are filed under).
const DISPLAY: Record<string, string> = {
  "ss-railing": "Steel Railings",
  "ms-gate-and-grill": "Gates & Window Grills",
  "safety-door": "Safety & Grill Doors",
  "roof-shed": "Roof Sheds",
  "aluminium-windows": "Sliding & Aluminium Windows",
  "glass-work": "Glass Work",
  "glass-railing": "Glass Railings",
  fabrication: "Welding & Fabrication",
  "metal-railing": "Metal Railings",
};
export function displayTitle(title: string) {
  return DISPLAY[slugify(title)] || title;
}

// "Mo-Su 07:00-20:00; Sa 09:00-13:00" -> "Every day, 7:00 am to 8:00 pm; Saturday, 9:00 am to 1:00 pm"
const DAY_NAMES: Record<string, string> = {
  mo: "Monday",
  tu: "Tuesday",
  we: "Wednesday",
  th: "Thursday",
  fr: "Friday",
  sa: "Saturday",
  su: "Sunday",
};
const DAY_ORDER = ["mo", "tu", "we", "th", "fr", "sa", "su"];
function clock(t: string) {
  const [h, m] = t.split(":").map((x) => parseInt(x, 10));
  if (!isFinite(h)) return t;
  const ap = h >= 12 ? "pm" : "am";
  return `${h % 12 || 12}:${String(m || 0).padStart(2, "0")} ${ap}`;
}
export function prettyHours(raw: any): string {
  return String(raw || "")
    .split(/\s*;\s*/)
    .map((seg) => {
      const m = seg.trim().match(/^([A-Za-z,\-\s]+?)\s+(\d{1,2}:\d{2})\s*-\s*(\d{1,2}:\d{2})$/);
      if (!m) return seg.trim();
      const days = m[1].replace(/\s/g, "").toLowerCase();
      let label = "";
      const range = days.match(/^([a-z]{2})-([a-z]{2})$/);
      if (range && DAY_NAMES[range[1]] && DAY_NAMES[range[2]]) {
        label = range[1] === "mo" && range[2] === "su" ? "Every day" : `${DAY_NAMES[range[1]]} to ${DAY_NAMES[range[2]]}`;
      } else
        label = days
          .split(",")
          .filter((d) => DAY_ORDER.includes(d))
          .map((d) => DAY_NAMES[d])
          .join(", ");
      return `${label || m[1]}, ${clock(m[2])} to ${clock(m[3])}`;
    })
    .filter(Boolean)
    .join("; ");
}
