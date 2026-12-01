import { PRODUCTS, EXTRAS_PRODUCTS, HAT_PRODUCTS, variantPrice } from "@/lib/products";
import { editionVariants, getHomeAloneEditionName, getHomeAloneGarment, HOME_ALONE_EDITIONS } from "@/lib/home-alone-area-codes";
import type { EcommerceLine } from "@/lib/ga4";

/** Resolve trusted catalog copy by the real Shopify variant ID; never transmit saved free-form cart text. */
export function analyticsLine(id: string, price: number, qty: number): EcommerceLine | undefined {
  for (const p of [...PRODUCTS, ...EXTRAS_PRODUCTS, ...HAT_PRODUCTS]) {
    const v = p.variants.find(v => v.id === id);
    if (!v) continue;
    const garment = getHomeAloneGarment(p.slug);
    return { id, price, qty, name: garment ? getHomeAloneEditionName("225", garment) : p.name, variant: v.label };
  }
  for (const edition of HOME_ALONE_EDITIONS) {
    for (const garment of ["tee", "hoodie"] as const) {
      const match = Object.entries(editionVariants[`${edition.code}-${garment}`] ?? {}).find(([, v]) => v.id === id);
      if (match) return { id, price, qty, name: getHomeAloneEditionName(edition.code, garment), variant: match[0] };
    }
  }
  return undefined;
}

export function catalogAnalyticsLine(id: string, qty = 1): EcommerceLine | undefined {
  for (const p of [...PRODUCTS, ...EXTRAS_PRODUCTS, ...HAT_PRODUCTS]) {
    const v = p.variants.find(v => v.id === id);
    if (v) return analyticsLine(id, variantPrice(p, v), qty);
  }
  for (const variants of Object.values(editionVariants)) {
    const v = Object.values(variants).find(v => v.id === id);
    if (v) return analyticsLine(id, v.price, qty);
  }
  return undefined;
}