// Session-only campaign attribution for the Shopify cart permalink.
// Held in module memory for the current page visit only: no cookies, storage, network or identifiers.
export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
export type Attribution = Partial<Record<(typeof UTM_KEYS)[number], string>>;

const MAX_LEN = 100;
const SAFE = /^[\p{L}\p{N} ._\-+~:/|&%()!,]+$/u;
const REFERRERS: Array<[string, string]> = [
  ["facebook.com", "facebook"], ["fb.com", "facebook"], ["instagram.com", "instagram"],
  ["tiktok.com", "tiktok"], ["google.com", "google"], ["bing.com", "bing"],
];

function clean(v: string | null): string | undefined {
  const t = (v ?? "").trim();
  return t && t.length <= MAX_LEN && SAFE.test(t) ? t : undefined;
}

export function referrerSource(referrer: string): string | undefined {
  let host: string;
  try { host = new URL(referrer).hostname.toLowerCase(); } catch { return undefined; }
  for (const [domain, name] of REFERRERS) if (host === domain || host.endsWith("." + domain)) return name;
  return undefined;
}

export function parseAttribution(search: string, referrer = ""): Attribution {
  const params = new URLSearchParams(search);
  const out: Attribution = {};
  for (const key of UTM_KEYS) { const v = clean(params.get(key)); if (v) out[key] = v; }
  if (!out.utm_source) {
    const src = referrerSource(referrer);
    if (src) { out.utm_source = src; out.utm_medium ??= "referral"; }
  }
  return out;
}

export function appendAttribution(baseUrl: string, attr: Attribution): string {
  const entries = UTM_KEYS.filter((k) => attr[k]);
  if (entries.length === 0) return baseUrl;
  const url = new URL(baseUrl);
  for (const k of entries) url.searchParams.set(k, attr[k]!);
  return url.toString();
}

let captured: Attribution | null = null;
/** Call once on first client mount; later SPA navigations keep the landing values. */
export function captureLandingAttribution(): void {
  if (captured || typeof window === "undefined") return;
  captured = parseAttribution(window.location.search, document.referrer);
}
export function getAttribution(): Attribution { return captured ?? {}; }
export function resetAttributionForTests(): void { captured = null; }
