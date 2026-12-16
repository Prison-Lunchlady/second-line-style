/** BASIC consent: no Google commands or script request until explicit acceptance. */
export const GA4_ID = "G-KPTN9X3CKQ";
export const ANALYTICS_PREFERENCE_KEY = "slc_analytics_preference_v1";
export const CHECKOUT_DOMAINS = ["second-line-clothing.myshopify.com", "xrxem1-qq.myshopify.com"];
export type AnalyticsPreference = "accepted" | "declined" | null;
export type EcommerceLine = { id: string; name: string; variant: string; price: number; qty: number };
type EventName = "view_item" | "add_to_cart" | "checkout_click";
export type EngagementEvent = "game_portal_click" | "game_launch_click" | "game_collection_click" | "newsletter_signup_click";
export type EngagementPlacement = "home_hero" | "game_hero" | "game_footer" | "game_nav" | "site_footer";
const engagementEvents = new Set<EngagementEvent>(["game_portal_click", "game_launch_click", "game_collection_click", "newsletter_signup_click"]);
const engagementPlacements = new Set<EngagementPlacement>(["home_hero", "game_hero", "game_footer", "game_nav", "site_footer"]);
type Environment = {
  hostname: string;
  location: () => string;
  command: (...args: unknown[]) => void;
  load: (onError: () => void) => void;
  disable: (disabled: boolean) => void;
  clearPending: () => void;
  clearCookies: () => void;
};
const deniedAds = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };

export function isAnalyticsDomain(hostname: string) {
  return hostname === "second-line-clothing.com" || hostname === "www.second-line-clothing.com";
}

export function ecommercePayload(lines: EcommerceLine[]) {
  const items = lines.filter(i => /^\d+$/.test(i.id) && Number.isFinite(i.price) && i.price >= 0 && Number.isInteger(i.qty) && i.qty > 0)
    .map(i => ({ item_id: i.id, item_name: i.name, item_variant: i.variant, price: i.price, quantity: i.qty }));
  return { currency: "USD", value: items.reduce((cents, i) => cents + Math.round(i.price * 100) * i.quantity, 0) / 100, items };
}

export function createAnalytics(env: Environment) {
  let accepted = false;
  let initialized = false;
  let requested = false;
  let failed = false;
  const safePage = () => {
    const url = new URL(env.location());
    return { page_location: `${url.origin}${url.pathname}`, page_referrer: "" };
  };
  return {
    setConsent(preference: AnalyticsPreference) {
      const next = preference === "accepted" && isAnalyticsDomain(env.hostname);
      if (next && accepted) return;
      accepted = next;
      env.disable(!accepted);
      if (!accepted) {
        env.clearPending();
        env.clearCookies();
        // Disable future link decoration too; this local setting sends no request.
        if (initialized) env.command("set", "linker", { domains: [], accept_incoming: false });
        // Do not send even a cookieless consent-update ping on withdrawal.
        return;
      }
      try {
        if (!initialized) {
          env.command("consent", "default", { analytics_storage: "denied", ...deniedAds });
          env.command("js", new Date());
          initialized = true;
        }
        env.command("consent", "update", { analytics_storage: "granted", ...deniedAds });
        // Google's documented linker setting must precede config; never decorate by hand.
        env.command("set", "linker", { domains: CHECKOUT_DOMAINS, accept_incoming: false });
        env.command("set", safePage());
        env.command("config", GA4_ID, {
          send_page_view: false, ...safePage(),
          allow_google_signals: false, allow_ad_personalization_signals: false,
        });
        if (!requested) {
          requested = true;
          env.load(() => { failed = true; env.disable(true); env.clearPending(); });
        }
      } catch { failed = true; env.disable(true); env.clearPending(); }
    },
    trackEngagement(name: EngagementEvent, placement: EngagementPlacement) {
      if (!accepted || failed || !isAnalyticsDomain(env.hostname) || !engagementEvents.has(name) || !engagementPlacements.has(placement)) return;
      try {
        env.command("set", safePage());
        env.command("event", name, { placement, ...safePage(), send_to: GA4_ID, transport_type: "beacon" });
      } catch { /* Analytics must never interrupt navigation. */ }
    },
    track(name: EventName, lines: EcommerceLine[]) {
      if (!accepted || failed || !isAnalyticsDomain(env.hostname)) return;
      const payload = ecommercePayload(lines);
      if (!payload.items.length) return;
      try {
        env.command("set", safePage());
        env.command("event", name, { ...payload, ...safePage(), send_to: GA4_ID });
      } catch { /* Analytics must never interrupt shopping. */ }
    },
  };
}

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  [key: `ga-disable-${string}`]: boolean;
};
let browserAnalytics: ReturnType<typeof createAnalytics> | undefined;

export function getAnalytics() {
  if (typeof window === "undefined") return undefined;
  if (browserAnalytics) return browserAnalytics;
  const w = window as unknown as AnalyticsWindow;
  let requested = false;
  browserAnalytics = createAnalytics({
    hostname: window.location.hostname,
    location: () => window.location.href,
    command: (...args) => {
      w.dataLayer ??= [];
      w.gtag ??= function () { w.dataLayer?.push(arguments); };
      w.gtag(...args);
    },
    load: onError => {
      if (requested) return;
      requested = true;
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
      script.onerror = onError;
      document.head.appendChild(script);
    },
    disable: disabled => { w[`ga-disable-${GA4_ID}`] = disabled; },
    clearPending: () => { if (w.dataLayer) w.dataLayer.length = 0; },
    clearCookies: () => {
      for (const cookie of document.cookie.split(";")) {
        const name = cookie.trim().split("=")[0];
        if (!name || !(name === "_ga" || name.startsWith("_ga_"))) continue;
        for (const domain of ["", window.location.hostname, ".second-line-clothing.com"]) {
          document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax${domain ? `; domain=${domain}` : ""}`;
        }
      }
    },
  });
  return browserAnalytics;
}