import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { ANALYTICS_PREFERENCE_KEY, getAnalytics, isAnalyticsDomain, type AnalyticsPreference } from "@/lib/ga4";

const ConsentContext = createContext<{ preference: AnalyticsPreference; reopen: () => void }>({ preference: null, reopen: () => {} });
export const useAnalyticsConsent = () => useContext(ConsentContext);

export function AnalyticsConsentProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState<AnalyticsPreference>(null);
  const [visible, setVisible] = useState(false);
  const [production, setProduction] = useState(false);
  const apply = (next: AnalyticsPreference) => {
    getAnalytics()?.setConsent(next);
    setPreference(next);
  };
  useEffect(() => {
    const allowed = isAnalyticsDomain(window.location.hostname);
    setProduction(allowed);
    const read = (): AnalyticsPreference => {
      try {
        const value = localStorage.getItem(ANALYTICS_PREFERENCE_KEY);
        return value === "accepted" || value === "declined" ? value : null;
      } catch { return null; }
    };
    const saved = read();
    apply(saved);
    setVisible(allowed && saved === null);
    const sync = (event: StorageEvent) => {
      if (event.key !== ANALYTICS_PREFERENCE_KEY && event.key !== null) return;
      const next = read();
      apply(next);
      setVisible(allowed && next === null);
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  const choose = (next: "accepted" | "declined") => {
    apply(next);
    try { localStorage.setItem(ANALYTICS_PREFERENCE_KEY, next); } catch { /* This visit still honors the choice. */ }
    setVisible(false);
  };
  return (
    <ConsentContext.Provider value={{ preference, reopen: () => setVisible(production) }}>
      {children}
      {visible && (
        <aside aria-label="Analytics preferences" className="fixed bottom-3 inset-x-3 z-[60] mx-auto max-w-lg border border-border rounded-sm bg-background p-4 shadow-lg">
          <h2 className="text-sm font-bold text-foreground">Analytics preferences</h2>
          <p className="mt-2 text-sm text-muted-foreground">With your permission, Google Analytics uses cookies to measure product views, cart additions, checkout clicks, and clicks to the game, clothing collection or email signup. No ad personalization or personal contact details are shared. You can decline or revoke at any time using Analytics preferences in the footer.</p>
          <p className="mt-2 text-xs text-muted-foreground" role="status">{preference === "accepted" ? "Analytics is currently enabled." : "Analytics is currently off."}</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Button variant="outline" className="min-h-11" onClick={() => choose("accepted")}>Allow analytics</Button>
            <Button variant="outline" className="min-h-11" onClick={() => choose("declined")}>{preference === "accepted" ? "Revoke analytics" : "Decline analytics"}</Button>
          </div>
        </aside>
      )}
    </ConsentContext.Provider>
  );
}