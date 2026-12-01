import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CartDrawer } from "@/components/CartDrawer";
import { CatalogResultCard } from "@/components/CatalogResultCard";
import { searchCatalog } from "@/lib/catalog-search";

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = typeof search["q"] === "string" ? search["q"].slice(0, 80) : "";
    return q ? { q } : {};
  },
  head: () => ({
    meta: [
      { title: "Search | Second Line Clothing" },
      { name: "description", content: "Search Second Line Clothing tees, hoodies and long sleeves." },
      { property: "og:title", content: "Search | Second Line Clothing" },
      { property: "og:description", content: "Search Second Line Clothing tees, hoodies and long sleeves." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, follow" },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q = "" } = Route.useSearch();
  const navigate = useNavigate({ from: "/search" });
  const [text, setText] = useState(q);
  const results = searchCatalog(q);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <CartDrawer />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="text-2xl sm:text-3xl font-bold uppercase tracking-wide">Search</h1>
        <form role="search" className="mt-6 flex gap-2" onSubmit={(e) => { e.preventDefault(); const v = text.trim(); void navigate({ to: ".", search: v ? { q: v } : {} }); }}>
          <label htmlFor="catalog-search" className="sr-only">Search products</label>
          <input id="catalog-search" type="search" value={text} maxLength={80} onChange={(e) => setText(e.target.value)} placeholder="Try hoodie, Barry Seal or 504" className="min-w-0 flex-1 bg-card border border-border rounded-sm px-3 py-2 text-base" />
          <button type="submit" className="shrink-0 bg-primary text-primary-foreground font-semibold uppercase tracking-wide px-4 py-2 rounded-sm">Search</button>
        </form>
        <div aria-live="polite" className="mt-8">
          {q && <p className="text-sm text-muted-foreground">{results.length} {results.length === 1 ? "result" : "results"} for “{q}”</p>}
          {q && results.length === 0 && <p className="mt-2">No products match. Try a shorter word like “tee” or “hoodie”.</p>}
          <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {results.map((m) => <li key={`${m.product.slug}-${m.area ?? ""}`}><CatalogResultCard match={m} /></li>)}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
