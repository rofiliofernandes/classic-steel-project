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

export function imageAlt(title: string, n?: number) {
  return `${title} by ${BRAND} in ${LOCALITY}, ${REGION}${n ? ` (photo ${n})` : ""}`;
}

export function serviceTitleTag(title: string) {
  return `${title} in ${LOCALITY}, ${REGION} | ${BRAND}`;
}
export function serviceMetaDescription(title: string, description?: string) {
  const d = String(description || "").trim();
  return `${title} in ${LOCALITY}, ${REGION} by ${BRAND}. ${d ? d + " " : ""}Made to measure for homes and businesses across South Goa. Call or WhatsApp for a quote.`
    .replace(/\s+/g, " ")
    .slice(0, 300);
}
export function serviceIntro(title: string) {
  return `${BRAND} makes and installs ${title} for homes and businesses in ${LOCALITY} and across South Goa. Every job is custom work, made to suit your space and your needs, with strong structure and a clean, premium finish.`;
}

export function faqsFor(title: string, phoneDisplay: string): { q: string; a: string }[] {
  return [
    {
      q: `Which areas do you serve for ${title}?`,
      a: `We work in ${AREAS.join(", ")} and nearby parts of South Goa.`,
    },
    {
      q: `How do I get a quote for ${title}?`,
      a: `Call or WhatsApp ${phoneDisplay} with your requirement, and send photos and measurements if you have them. We will reply with the next steps.`,
    },
    {
      q: `Is ${title} made to measure?`,
      a: `Yes. Every job is custom work, made to suit your space and your needs.`,
    },
    {
      q: `Where is your workshop?`,
      a: `${BRAND}, ${STREET}, ${LOCALITY}, ${REGION} ${POSTAL}.`,
    },
  ];
}
