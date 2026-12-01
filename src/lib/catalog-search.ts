import { PRODUCTS, EXTRAS_PRODUCTS, HAT_PRODUCTS, isProductAvailable, type Product } from "@/lib/products";
import { fulfilledEditions, getHomeAloneGarment, HOME_ALONE_EDITIONS, type HomeAloneAreaCode } from "@/lib/home-alone-area-codes";

export type CatalogMatch = { product: Product; area?: HomeAloneAreaCode };

const MAX_QUERY = 80;

export function normalize(text: string): string[] {
  return text.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/&/g, " and ")
    .replace(/t-shirt|tshirt/g, "tee").replace(/long[\s-]*sleeve/g, "longsleeve")
    .split(/[^a-z0-9]+/).filter(Boolean);
}

const GARMENT_WORDS: Record<string, string[]> = { hoodie: ["hoodie", "sweatshirt"], "long-sleeve": ["longsleeve", "shirt"] };

/** Public listed catalog only: no expired, unlisted or preview-only items. */
export function searchableCatalog(now: number = Date.now()): Product[] {
  return [...PRODUCTS, ...EXTRAS_PRODUCTS, ...HAT_PRODUCTS].filter((p) => isProductAvailable(p, now));
}

function fulfilledAreas(p: Product): HomeAloneAreaCode[] {
  const g = getHomeAloneGarment(p.slug);
  if (!g) return [];
  return HOME_ALONE_EDITIONS.filter((e) => e.code === "225" || fulfilledEditions.has(`${e.code}-${g}`)).map((e) => e.code);
}

function productTokens(p: Product): string[] {
  const words = [p.name, p.slug, ...(p.garment ? GARMENT_WORDS[p.garment] ?? [] : ["tee", "shirt"])];
  if (p.collection === "new-orleans") words.push("new orleans nola");
  if (p.collection === "extras") words.push("extras");
  if (p.collection === "hats") words.push("hat cap");
  if (getHomeAloneGarment(p.slug)) words.push("baton rouge 225");
  return normalize(words.join(" "));
}

function areaTokens(code: HomeAloneAreaCode): string[] {
  const e = HOME_ALONE_EDITIONS.find((x) => x.code === code);
  return e ? normalize(`${e.code} ${e.name} ${e.label}`).filter((t) => t !== "the") : [];
}

const hit = (q: string, tokens: string[]) => tokens.some((t) => t.startsWith(q));

export function searchCatalog(query: string, catalog: Product[] = searchableCatalog()): CatalogMatch[] {
  const q = normalize(query.slice(0, MAX_QUERY)).filter((t) => t !== "the");
  if (q.length === 0) return [];
  const out: CatalogMatch[] = [];
  for (const product of catalog) {
    const base = productTokens(product);
    if (q.every((t) => hit(t, base))) { out.push({ product }); continue; }
    const area = fulfilledAreas(product).find((code) => code !== "225" && q.every((t) => hit(t, base) || hit(t, areaTokens(code))) && q.some((t) => hit(t, areaTokens(code)) && !hit(t, base)));
    if (area) out.push({ product, area });
  }
  return out;
}

export function familyKey(slug: string): string {
  return slug.replace(/-(black-tee|long-sleeve|hoodie|tee)$/, "");
}

/** Up to three related items: same family first, then same collection; never self, duplicates or Extras on Louisiana pages. */
export function relatedProducts(current: Product, area?: HomeAloneAreaCode, now: number = Date.now()): CatalogMatch[] {
  const pool = (current.collection === "extras" ? EXTRAS_PRODUCTS : PRODUCTS).filter((p) => p.slug !== current.slug && isProductAvailable(p, now));
  const fam = familyKey(current.slug);
  const sameFamily = pool.filter((p) => familyKey(p.slug) === fam);
  const sameCollection = pool.filter((p) => !sameFamily.includes(p) && p.collection === current.collection);
  const rest = pool.filter((p) => !sameFamily.includes(p) && !sameCollection.includes(p));
  return [...sameFamily, ...sameCollection, ...rest].slice(0, 3).map((product) => {
    const g = getHomeAloneGarment(product.slug);
    return area && area !== "225" && g && fulfilledEditions.has(`${area}-${g}`) ? { product, area } : { product };
  });
}
