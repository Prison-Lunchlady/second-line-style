import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { appendAttribution, parseAttribution, captureLandingAttribution, getAttribution, resetAttributionForTests } from "./attribution";

const BASE = "https://second-line-clothing.myshopify.com/cart/54354186043686:2,54354187157798:1";

describe("checkout campaign attribution", () => {
  test("no parameters keeps base URL unchanged", () => {
    assert.equal(appendAttribution(BASE, parseAttribution("", "")), BASE);
  });
  test("recognized referrer host and true subdomain only", () => {
    assert.deepEqual(parseAttribution("", "https://l.instagram.com/x?y=1"), { utm_source: "instagram", utm_medium: "referral" });
    assert.deepEqual(parseAttribution("", "https://notfacebook.com/"), {});
    assert.deepEqual(parseAttribution("", "https://facebook.com.evil.io/"), {});
  });
  test("explicit utm_source wins over referrer", () => {
    assert.deepEqual(parseAttribution("?utm_source=newsletter", "https://www.google.com/"), { utm_source: "newsletter" });
  });
  test("special characters are encoded", () => {
    const url = appendAttribution(BASE, parseAttribution("?utm_source=fb&utm_campaign=Black%20Friday%20%26%20More"));
    assert.ok(url.includes("utm_campaign=Black+Friday+%26+More"));
    assert.equal(new URL(url).searchParams.get("utm_campaign"), "Black Friday & More");
  });
  test("arbitrary, PII and over-long params are ignored", () => {
    const a = parseAttribution("?email=a@b.com&fbclid=123&gclid=9&utm_term=" + "x".repeat(101) + "&utm_medium=social");
    assert.deepEqual(a, { utm_medium: "social" });
  });
  test("variant IDs and quantities unchanged", () => {
    const url = new URL(appendAttribution(BASE, { utm_source: "tiktok" }));
    assert.equal(url.origin + url.pathname, BASE);
  });
  test("landing values persist across SPA navigation", () => {
    resetAttributionForTests();
    const g = globalThis as any;
    g.window = { location: { search: "?utm_source=ig&utm_campaign=bf" } };
    g.document = { referrer: "" };
    captureLandingAttribution();
    g.window.location.search = "?page=2";
    captureLandingAttribution();
    assert.deepEqual(getAttribution(), { utm_source: "ig", utm_campaign: "bf" });
    delete g.window; delete g.document;
  });
});
