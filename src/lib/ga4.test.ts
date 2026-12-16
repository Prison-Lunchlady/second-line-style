import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { createAnalytics, ecommercePayload, GA4_ID, CHECKOUT_DOMAINS } from "./ga4";
import { analyticsLine, catalogAnalyticsLine } from "./ga4-catalog";
import { editionVariants, HOME_ALONE_EDITIONS, getHomeAloneEditionName } from "./home-alone-area-codes";
import { appendAttribution } from "./attribution";

function setup(hostname = "second-line-clothing.com") {
  const commands: unknown[][] = [];
  let loads = 0;
  let disabled = true;
  let location = `https://${hostname}/product/home-alone-in-the-boot-tee?area=504&email=private@example.com`;
  const analytics = createAnalytics({
    hostname, location: () => location,
    command: (...args) => commands.push(args), load: () => { loads++; },
    disable: value => { disabled = value; }, clearPending: () => {}, clearCookies: () => {},
  });
  return { analytics, commands, loads: () => loads, disabled: () => disabled, navigate: (url: string) => { location = url; } };
}
const line = { id: "54354186043686", name: "Home Alone in Baton Rouge Tee", variant: "Black / S", price: 29, qty: 2 };

describe("GA4 BASIC consent", () => {
  test("no script, commands or events before opt-in or after decline", () => {
    const s = setup();
    s.analytics.track("add_to_cart", [line]);
    s.analytics.setConsent(null);
    s.analytics.setConsent("declined");
    s.analytics.track("checkout_click", [line]);
    assert.equal(s.loads(), 0);
    assert.deepEqual(s.commands, []);
  });
  test("initializes once under repeated mounts; exact ID and denied advertising", () => {
    const s = setup();
    s.analytics.setConsent("accepted");
    s.analytics.setConsent("accepted");
    assert.equal(s.loads(), 1);
    assert.equal(s.commands.filter(c => c[0] === "config").length, 1);
    assert.deepEqual(s.commands[0], ["consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" }]);
    const config = s.commands.find(c => c[0] === "config");
    assert.equal(config?.[1], GA4_ID);
    assert.equal((config?.[2] as { send_page_view: boolean }).send_page_view, false);
    const linker = s.commands.findIndex(c => c[0] === "set" && c[1] === "linker");
    assert.ok(linker >= 0 && linker < s.commands.findIndex(c => c[0] === "config"));
    assert.deepEqual(s.commands[linker]?.[2], { domains: CHECKOUT_DOMAINS, accept_incoming: false });
  });
  test("revocation disables all own events without sending a consent ping; reaccept does not reload", () => {
    const s = setup();
    s.analytics.setConsent("accepted");
    s.analytics.track("view_item", [line]);
    const before = s.commands.length;
    s.analytics.setConsent("declined");
    s.analytics.track("add_to_cart", [line]);
    assert.equal(s.commands.length, before + 1);
    assert.deepEqual(s.commands.at(-1), ["set", "linker", { domains: [], accept_incoming: false }]);
    assert.equal(s.disabled(), true);
    s.analytics.setConsent("accepted");
    assert.equal(s.loads(), 1);
  });
  test("only exact production domains can load or transmit", () => {
    for (const host of ["localhost", "second-line-clothing.lovable.app", "second-line-clothing.com.evil.test", "id-preview.lovable.app"]) {
      const s = setup(host);
      s.analytics.setConsent("accepted");
      s.analytics.track("add_to_cart", [line]);
      assert.equal(s.loads(), 0);
      assert.deepEqual(s.commands, []);
    }
    const www = setup("www.second-line-clothing.com");
    www.analytics.setConsent("accepted");
    assert.equal(www.loads(), 1);
  });
  test("emits only actual requested events, safe pathname after SPA navigation and no purchase/page_view", () => {
    const s = setup();
    s.analytics.setConsent("accepted");
    s.analytics.track("view_item", [line]);
    s.navigate("https://second-line-clothing.com/extras?phone=123#private");
    s.analytics.track("add_to_cart", [line]);
    s.analytics.track("checkout_click", [line]);
    const events = s.commands.filter(c => c[0] === "event");
    assert.deepEqual(events.map(c => c[1]), ["view_item", "add_to_cart", "checkout_click"]);
    assert.equal((events[2]?.[2] as { page_location: string }).page_location, "https://second-line-clothing.com/extras");
    assert.ok(!JSON.stringify(s.commands).includes("private@example.com"));
    assert.ok(!JSON.stringify(s.commands).includes("phone="));
  });
});

describe("actual ecommerce variants and preserved checkout", () => {
  test("USD totals use actual quantities and integer cents", () => {
    assert.equal(ecommercePayload([line, { ...line, id: "54354187157798", price: 58, qty: 3 }]).value, 232);
    assert.equal(ecommercePayload([{ ...line, price: 29.99, qty: 5 }]).value, 149.95);
    assert.equal(ecommercePayload([line]).items[0]?.quantity, 2);
    assert.equal(ecommercePayload([{ ...line, qty: 0 }]).items.length, 0);
  });
  test("known base and alternative edition IDs resolve exact names, options and prices; unknown cart text is excluded", () => {
    assert.deepEqual(catalogAnalyticsLine("54354186043686", 2), line);
    assert.deepEqual(catalogAnalyticsLine("54604685541670"), { id: "54604685541670", price: 29, qty: 1, name: "Home Alone in New Orleans Tee", variant: "Black / S" });
    assert.equal(analyticsLine("999999999", 1, 1), undefined);
    assert.equal(catalogAnalyticsLine("54354187157798")?.price, 58);
  });
  test("all 104 alternate variants preserve area-specific IDs, option labels and retail prices", () => {
    let count = 0;
    for (const edition of HOME_ALONE_EDITIONS.filter(e => e.code !== "225")) {
      for (const garment of ["tee", "hoodie"] as const) {
        for (const [label, v] of Object.entries(editionVariants[`${edition.code}-${garment}`] ?? {})) {
          assert.deepEqual(catalogAnalyticsLine(v.id), { id: v.id, price: v.price, qty: 1, name: getHomeAloneEditionName(edition.code, garment), variant: label });
          count++;
        }
      }
    }
    assert.equal(count, 104);
  });
  test("consent and event sending never mutate cart quantities or the existing attributed permalink", () => {
    const cart = [line, { ...line, id: "54354187157798", qty: 3 }];
    const before = JSON.stringify(cart);
    const url = appendAttribution(`https://second-line-clothing.myshopify.com/cart/${cart.map(i => `${i.id}:${i.qty}`).join(",")}`, { utm_source: "instagram", utm_campaign: "Christmas & More" });
    const s = setup();
    s.analytics.setConsent("accepted");
    s.analytics.track("checkout_click", cart);
    assert.equal(JSON.stringify(cart), before);
    assert.equal(url, "https://second-line-clothing.myshopify.com/cart/54354186043686:2,54354187157798:3?utm_source=instagram&utm_campaign=Christmas+%26+More");
  });
});

describe("consented marketing navigation", () => {
  test("records only approved clicks with safe page path and fixed placement; no signup, purchase or play-start claims", () => {
    const s = setup();
    s.analytics.trackEngagement("newsletter_signup_click", "home_hero");
    assert.equal(s.commands.length, 0);
    s.analytics.setConsent("accepted");
    s.analytics.trackEngagement("game_portal_click", "home_hero");
    s.navigate("https://second-line-clothing.com/play/tha-trenches?email=private@example.com");
    s.analytics.trackEngagement("game_launch_click", "game_hero");
    s.analytics.trackEngagement("game_collection_click", "game_nav");
    s.analytics.trackEngagement("newsletter_signup_click", "game_footer");
    const events = s.commands.filter(c => c[0] === "event");
    assert.deepEqual(events.map(c => c[1]), ["game_portal_click", "game_launch_click", "game_collection_click", "newsletter_signup_click"]);
    assert.deepEqual(events[1]?.[2], { placement: "game_hero", page_location: "https://second-line-clothing.com/play/tha-trenches", page_referrer: "", send_to: GA4_ID, transport_type: "beacon" });
    assert.ok(!JSON.stringify(events).includes("private@example.com"));
    s.analytics.setConsent("declined");
    s.analytics.trackEngagement("newsletter_signup_click", "site_footer");
    assert.equal(s.commands.filter(c => c[0] === "event").length, 4);
  });
  test("rejects preview hosts and unknown event or placement at runtime", () => {
    const preview = setup("id-preview.lovable.app");
    preview.analytics.setConsent("accepted");
    preview.analytics.trackEngagement("game_launch_click", "game_hero");
    assert.equal(preview.commands.length, 0);
    const s = setup();
    s.analytics.setConsent("accepted");
    s.analytics.trackEngagement("purchase" as never, "game_hero");
    s.analytics.trackEngagement("newsletter_signup_click", "email@example.com" as never);
    assert.equal(s.commands.filter(c => c[0] === "event").length, 0);
  });
});
