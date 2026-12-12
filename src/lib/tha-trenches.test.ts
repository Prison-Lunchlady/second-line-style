import { describe, it } from "node:test";
import assert from "node:assert/strict";
import verified from "./tha-trenches-variants.json";
import { THA_TRENCHES_AREAS, THA_TRENCHES_PRODUCTS } from "./tha-trenches";
import { THA_TRENCHES_IMAGE_COUNT, thaTrenchesImage } from "./tha-trenches-assets";
import { getProductBySlug, priceRange, variantPrice } from "./products";
import { searchCatalog, relatedProducts } from "./catalog-search";
import { catalogAnalyticsLine } from "./ga4-catalog";

const expectedSlugs = THA_TRENCHES_AREAS.flatMap((area) => ["tee", "long-sleeve", "hoodie"].map((style) => `tha-trenches-${area.code}-${style}`));

describe("Tha Trenches catalog", () => {
  it("lists exactly 15 unique products at stable product URLs", () => {
    assert.equal(THA_TRENCHES_PRODUCTS.length, 15);
    assert.deepEqual(new Set(THA_TRENCHES_PRODUCTS.map((p) => p.slug)), new Set(expectedSlugs));
    for (const slug of expectedSlugs) assert.equal(getProductBySlug(slug)?.slug, slug);
  });

  it("uses all 180 verified Shopify IDs, labels and prices without alteration", () => {
    const variants = THA_TRENCHES_PRODUCTS.flatMap((p) => p.variants.map((v) => ({ product: p, variant: v })));
    assert.equal(variants.length, 180);
    assert.equal(new Set(variants.map(({ variant }) => variant.id)).size, 180);
    for (const source of verified) {
      const product = THA_TRENCHES_PRODUCTS.find((p) => p.name === source.title);
      assert.ok(product, source.title);
      assert.deepEqual(product.variants.map((v) => ({ label: v.label, id: v.id, price: variantPrice(product, v) })), source.variants);
    }
  });

  it("uses the exact confirmed price ranges for each garment", () => {
    for (const product of THA_TRENCHES_PRODUCTS) {
      const expected = product.slug.endsWith("-tee") ? { min: 29, max: 36 } : product.slug.endsWith("-long-sleeve") ? { min: 40, max: 44 } : { min: 54, max: 58 };
      assert.deepEqual(priceRange(product), expected);
      assert.equal(catalogAnalyticsLine(product.variants[0].id)?.price, expected.min);
    }
  });

  it("pairs every black and white variant with its correct front and back mockup", () => {
    assert.equal(THA_TRENCHES_IMAGE_COUNT, 36);
    for (const product of THA_TRENCHES_PRODUCTS) {
      assert.equal(product.image, product.variants[0].image);
      assert.ok(product.variants[0].label.startsWith("Black /"));
      for (const variant of product.variants) {
        const color = variant.label.startsWith("White /") ? "white" : "black";
        const style = product.slug.endsWith("-tee") ? "tee" : product.slug.endsWith("-long-sleeve") ? "long-sleeve" : "hoodie";
        assert.equal(variant.image, thaTrenchesImage(`tha-trenches-${product.slug.split("-")[2]}-${style}-${color}-front.webp`));
        assert.equal(variant.back, thaTrenchesImage(`tha-trenches-${style}-${color}-back.webp`));
        assert.deepEqual(variant.gallery, [variant.back]);
        assert.match(variant.image, /\.webp$/);
        assert.match(variant.back ?? "", /\.webp$/);
      }
    }
  });

  it("keeps all five area codes searchable and related styles in the same family", () => {
    for (const area of THA_TRENCHES_AREAS) {
      assert.equal(searchCatalog(`Tha Trenches ${area.code}`).length, 3);
      assert.deepEqual(searchCatalog(`Tha Trenches ${area.code} hoodie`).map((m) => m.product.slug), [`tha-trenches-${area.code}-hoodie`]);
    }
    assert.deepEqual(relatedProducts(getProductBySlug("tha-trenches-225-tee")!).slice(0, 2).map((m) => m.product.slug), ["tha-trenches-225-long-sleeve", "tha-trenches-225-hoodie"]);
  });
});
