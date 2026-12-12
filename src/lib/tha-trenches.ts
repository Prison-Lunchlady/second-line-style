import verified from "./tha-trenches-variants.json";
import { thaTrenchesImage } from "./tha-trenches-assets";
import type { Product } from "./products";

export const THA_TRENCHES_AREAS = [
  { code: "225", name: "Baton Rouge", shortName: "Baton Rouge", region: "225 Baton Rouge" },
  { code: "504", name: "New Orleans", shortName: "New Orleans", region: "504 New Orleans" },
  { code: "337", name: "Acadiana & Southwest Louisiana", shortName: "Acadiana / SW Louisiana", region: "337 Acadiana and Southwest Louisiana" },
  { code: "985", name: "Northshore & Bayou Country", shortName: "Northshore / Bayou", region: "985 Northshore and Bayou Country" },
  { code: "318", name: "North Louisiana", shortName: "North Louisiana", region: "318 North Louisiana" },
] as const;

type AreaCode = (typeof THA_TRENCHES_AREAS)[number]["code"];
type Style = "Tee" | "Long Sleeve" | "Hoodie";
type VerifiedProduct = {
  title: string;
  areaCode: AreaCode;
  style: Style;
  productId: string;
  variants: { label: string; id: string; price: number }[];
};

const STYLE_SLUGS: Record<Style, string> = { Tee: "tee", "Long Sleeve": "long-sleeve", Hoodie: "hoodie" };
const SIZE_CHARTS: Record<Style, (string | number)[][]> = {
  Tee: [["S", 28, 18], ["M", 29, 20], ["L", 30, 22], ["XL", 31, 24], ["2XL", 32, 26], ["3XL", 33, 28], ["4XL", 34, 30], ["5XL", 35, 32]],
  "Long Sleeve": [["S", 28, 18], ["M", 29, 20], ["L", 30, 22], ["XL", 31, 24], ["2XL", 32, 26]],
  Hoodie: [["S", 27, 20], ["M", 28, 22], ["L", 29, 24], ["XL", 30, 26], ["2XL", 31, 28]],
};
const GARMENTS: Record<Style, Product["garment"]> = { Tee: "tee", "Long Sleeve": "long-sleeve", Hoodie: "hoodie" };
const areaOrder = new Map(THA_TRENCHES_AREAS.map((area, index) => [area.code, index]));
const styleOrder = new Map(Object.keys(STYLE_SLUGS).map((style, index) => [style, index]));

export const THA_TRENCHES_PRODUCTS: Product[] = (verified as VerifiedProduct[])
  .slice()
  .sort((a, b) => (areaOrder.get(a.areaCode) ?? 0) - (areaOrder.get(b.areaCode) ?? 0) || (styleOrder.get(a.style) ?? 0) - (styleOrder.get(b.style) ?? 0))
  .map((source) => {
    const styleSlug = STYLE_SLUGS[source.style];
    const area = THA_TRENCHES_AREAS.find((entry) => entry.code === source.areaCode)!;
    const blackFront = thaTrenchesImage(`tha-trenches-${source.areaCode}-${styleSlug}-black-front.webp`);
    const blackBack = thaTrenchesImage(`tha-trenches-${styleSlug}-black-back.webp`);
    return {
      slug: `tha-trenches-${source.areaCode}-${styleSlug}`,
      name: source.title,
      price: source.variants[0].price,
      image: blackFront,
      gallery: [blackBack],
      wideImage: true,
      collection: "tha-trenches",
      garment: GARMENTS[source.style],
      sizeChart: SIZE_CHARTS[source.style],
      description: `${area.region}. Three digits. Whole different story. Tha Trenches ${source.areaCode} ${source.style.toLowerCase()} with front area-code artwork and a small Second Line back mark. For the real Louisiana. Not the tourist version.`,
      variants: source.variants.map((variant) => {
        const color = variant.label.startsWith("White /") ? "white" : "black";
        const back = thaTrenchesImage(`tha-trenches-${styleSlug}-${color}-back.webp`);
        return {
          label: variant.label,
          id: variant.id,
          price: variant.price,
          image: thaTrenchesImage(`tha-trenches-${source.areaCode}-${styleSlug}-${color}-front.webp`),
          back,
          gallery: [back],
        };
      }),
    };
  });
