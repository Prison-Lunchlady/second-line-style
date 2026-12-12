import { createFileRoute } from "@tanstack/react-router";
import { CartDrawer } from "@/components/CartDrawer";
import { ProductCard } from "@/components/ProductCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { THA_TRENCHES_AREAS, THA_TRENCHES_PRODUCTS } from "@/lib/tha-trenches";
import { collectionSchema, SITE_ORIGIN } from "@/lib/seo";

const TITLE = "Tha Trenches Area Code Collection | Second Line Clothing";
const DESCRIPTION = "Shop Tha Trenches tees, long sleeves and hoodies for 225, 504, 337, 985 and 318. Three digits. Whole different story.";
const PATH = "/tha-trenches-collection";
const IMAGE = `${SITE_ORIGIN}${THA_TRENCHES_PRODUCTS[0].image}`;

export const Route = createFileRoute("/tha-trenches-collection")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_ORIGIN}${PATH}` },
      { property: "og:image", content: IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE_ORIGIN}${PATH}` }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify(collectionSchema("Tha Trenches Area Code Collection", PATH, THA_TRENCHES_PRODUCTS)),
    }],
  }),
  component: ThaTrenchesCollectionPage,
});

function ThaTrenchesCollectionPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <CartDrawer />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <header className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Five area codes. Fifteen styles.</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-black uppercase tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
            Tha Trenches <span className="text-primary">Area Code Collection</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">Three digits. Whole different story.</p>
          <p className="mt-2 text-muted-foreground">For the real Louisiana. Not the tourist version.</p>
        </header>

        <nav aria-label="Shop by area code" className="mt-10 flex flex-wrap justify-center gap-2">
          {THA_TRENCHES_AREAS.map((area) => (
            <a key={area.code} href={`#area-${area.code}`} className="rounded-sm border border-border bg-card px-4 py-3 text-sm font-bold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {area.code} <span className="ml-1 text-xs font-normal text-muted-foreground">{area.shortName}</span>
            </a>
          ))}
        </nav>

        <div className="mt-14 space-y-16">
          {THA_TRENCHES_AREAS.map((area) => (
            <section key={area.code} id={`area-${area.code}`} aria-labelledby={`area-${area.code}-heading`} className="scroll-mt-28">
              <div className="mb-6 border-b border-border pb-4">
                <h2 id={`area-${area.code}-heading`} className="text-2xl sm:text-3xl font-black uppercase tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
                  {area.code} <span className="text-primary">{area.name}</span>
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">Tee, long sleeve and hoodie. Available in black and white.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {THA_TRENCHES_PRODUCTS.filter((product) => product.slug.startsWith(`tha-trenches-${area.code}-`)).map((product) => (
                  <ProductCard key={product.slug} p={product} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
