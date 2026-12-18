import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { searchCatalog, relatedProducts, searchableCatalog } from "@/lib/catalog-search";
import { getProductBySlug, EXTRAS_PRODUCTS, PRODUCTS, type Product } from "@/lib/products";

const slugs = (q: string) => searchCatalog(q).map((m) => m.product.slug);
const get = (s: string) => getProductBySlug(s)!;

describe("catalog search", () => {
  it("finds exact product", () => assert.deepEqual(slugs("NOLA Nuke Tee"), ["nola-nuke-tee"]));
  it("matches partial tokens case-insensitively", () => {
    assert.deepEqual(slugs("barry hood"), ["barry-seal-flight-school-hoodie"]);
    assert.ok(slugs("LONG SLEEVE").includes("raising-hell-long-sleeve"));
  });
  it("maps fulfilled area codes onto existing Home Alone listings", () => {
    const r = searchCatalog("504 hoodie");
    assert.deepEqual(r.find((m) => m.product.slug === "home-alone-in-the-boot-hoodie"), { product: get("home-alone-in-the-boot-hoodie"), area: "504" });
    assert.ok(searchCatalog("home alone").every((m) => !m.area));
  });
  it("includes extras in search only", () => assert.equal(slugs("extras").length, EXTRAS_PRODUCTS.length));
  it("excludes unavailable products", () => {
    const expired = { ...get("nola-nuke-tee"), availableUntil: 1 } as Product;
    assert.deepEqual(searchCatalog("nuke", [expired].filter((p) => searchableCatalog(2).includes(p))), []);
  });
  it("returns nothing for no matches or empty queries", () => {
    assert.deepEqual(searchCatalog("zzqx"), []);
    assert.deepEqual(searchCatalog("   "), []);
  });
});

describe("related products", () => {
  it("prioritizes same family and never self", () => {
    const r = relatedProducts(get("barry-seal-flight-school-hoodie")).map((m) => m.product.slug);
    assert.equal(r[0], "barry-seal-flight-school-long-sleeve");
    assert.ok(!r.includes("barry-seal-flight-school-hoodie"));
  });
  it("keeps hidden tees out of search, recommendations and direct lookup", () => {
    for (const s of ["barry-seal-flight-school-tee", "barry-seal-flight-school-black-tee"]) {
      assert.equal(getProductBySlug(s), undefined);
      assert.ok(!slugs("barry").includes(s));
      assert.ok(PRODUCTS.every(p => !relatedProducts(p).some(m => m.product.slug === s)));
    }
    assert.equal(get("lowlife-purple-and-gold-tee").variants[0].id, "53610195058982");
  });
  it("pairs Home Alone and keeps a fulfilled area", () => {
    assert.deepEqual(relatedProducts(get("home-alone-in-the-boot-tee"), "318")[0], { product: get("home-alone-in-the-boot-hoodie"), area: "318" });
  });
  it("falls back to same collection and keeps extras separate", () => {
    const r = relatedProducts(get("nola-nuke-tee"));
    assert.deepEqual(r.map((m) => m.product.collection), ["new-orleans", "new-orleans", "new-orleans"]);
    for (const p of PRODUCTS) assert.ok(!relatedProducts(p).some((m) => m.product.collection === "extras"));
  });
  it("excludes expired items", () => {
    assert.ok(relatedProducts(get("raising-hell"), undefined, Date.now()).every((m) => m.product.availableUntil == null || m.product.availableUntil > Date.now()));
  });
});
