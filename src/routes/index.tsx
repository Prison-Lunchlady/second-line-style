import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CommunityGallery } from "@/components/CommunityGallery";
import { PRODUCTS, BATON_ROUGE_PRODUCTS, FEATURED_RELISTED_SLUG, NEW_ORLEANS_PRODUCTS } from "@/lib/products";
import { collectionSchema } from "@/lib/seo";
import { ProductCard } from "@/components/ProductCard";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CartDrawer } from "@/components/CartDrawer";
import { ShippingOffer } from "@/components/ShippingOffer";
import { thaTrenchesImage } from "@/lib/tha-trenches-assets";
import { getAnalytics } from "@/lib/ga4";
import { NEWSLETTER_URL } from "@/lib/marketing-links";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Louisiana Streetwear & Clothing Brand | Second Line Clothing" },
      { name: "description", content: "Discover Second Line Clothing, a Louisiana clothing line rooted in Baton Rouge. Shop original streetwear, graphic tees, and designs inspired by local culture." },

      { property: "og:title", content: "Louisiana Streetwear & Clothing Brand | Second Line Clothing" },
      { name: "twitter:title", content: "Louisiana Streetwear & Clothing Brand | Second Line Clothing" },
      { property: "og:description", content: "Discover Second Line Clothing, a Louisiana clothing line rooted in Baton Rouge. Shop original streetwear, graphic tees, and designs inspired by local culture." },
      { name: "twitter:description", content: "Discover Second Line Clothing, a Louisiana clothing line rooted in Baton Rouge. Shop original streetwear, graphic tees, and designs inspired by local culture." },
      { property: "og:url", content: "https://second-line-clothing.com/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://second-line-clothing.com/" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify(collectionSchema("Louisiana Graphic Tees & Apparel", "/", PRODUCTS)),
    }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <CartDrawer />
      <ShippingOffer />
      <SiteHeader />

      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 20% 30%, oklch(0.5 0.2 300 / 0.5), transparent 50%), radial-gradient(circle at 80% 70%, oklch(0.82 0.14 85 / 0.35), transparent 55%)" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div>
            <p className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-4">For the real Louisiana. Not the tourist version.</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase leading-[1.05]">Louisiana Streetwear &amp; Clothing Brand</h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">A Louisiana clothing line rooted in Baton Rouge. Original graphic tees inspired by the neighborhoods, local humor, and stories we grew up with.</p>
            <div className="flex flex-wrap gap-4 mt-7 items-center">
              <a href="#shop" className="px-6 py-3 bg-primary text-primary-foreground font-bold uppercase rounded-sm hover:brightness-110">Shop the collection</a>
              <Link to="/play/tha-trenches" onClick={() => getAnalytics()?.trackEngagement("game_portal_click", "home_hero")} className="inline-flex min-h-12 items-center justify-center border border-primary px-6 py-3 text-primary font-bold uppercase rounded-sm hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Play Tha Trenches: BR™</Link>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
              <a href={NEWSLETTER_URL} onClick={() => getAnalytics()?.trackEngagement("newsletter_signup_click", "home_hero")} className="text-primary font-semibold underline underline-offset-4">Join the Second Line email list</a>
              <Link to="/our-story" className="text-muted-foreground font-semibold underline underline-offset-4">Watch our story</Link>
            </div>
          </div>
          <figure className="relative">
            <img src="/media/barry-seal-shirt-outdoors.webp" srcSet="/media/barry-seal-shirt-outdoors-480.webp 480w, /media/barry-seal-shirt-outdoors.webp 960w" sizes="(min-width: 768px) 45vw, 100vw" alt="White Barry Seal Flight School tee worn outdoors, showing the Baton Rouge back graphic" width="960" height="1694" className="w-full h-[400px] sm:h-[500px] object-cover object-[50%_65%] rounded-sm" fetchPriority="high" decoding="async" />
            <figcaption className="mt-3 text-sm text-muted-foreground">Worn in the wild. <Link to="/product/$slug" params={{slug: "barry-seal-flight-school-tee"}} className="text-primary underline underline-offset-4">Shop the Flight School design</Link></figcaption>
          </figure>
        </div>
        <div className="h-1 w-full bg-gradient-to-r from-transparent via-primary to-transparent" />
      </section>

      <section id="shop" className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="mb-12 text-center">
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight" style={{ fontFamily: "var(--font-display)" }}>THE <span className="text-primary">DROP</span></h2>
          <div className="mt-3 h-0.5 w-24 mx-auto bg-secondary" />
        </div>

        <section aria-labelledby="tha-trenches-feature" className="mb-20">
          <Link to="/tha-trenches-collection" aria-labelledby="tha-trenches-feature tha-trenches-cta" className="block overflow-hidden rounded-sm border border-secondary bg-card text-foreground hover:border-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background">
            <div aria-hidden="true" className="h-1.5 bg-linear-to-r from-secondary via-chart-5 to-primary" />
            <div className="grid items-center gap-5 p-3 sm:gap-8 sm:p-6 lg:grid-cols-[1.2fr_1fr] lg:p-8" style={{ background: "radial-gradient(ellipse at top left, color-mix(in oklch, var(--secondary) 25%, transparent), transparent 65%)" }}>
              <div className="grid min-w-0 grid-cols-3 gap-1.5 sm:gap-3">
                {[
                  { filename: "tha-trenches-225-tee-black-front.webp", alt: "Tha Trenches 225 black tee, front artwork" },
                  { filename: "tha-trenches-504-long-sleeve-white-front.webp", alt: "Tha Trenches 504 white long sleeve, front artwork" },
                  { filename: "tha-trenches-318-hoodie-black-front.webp", alt: "Tha Trenches 318 black hoodie, front artwork" },
                ].map((mockup) => (
                  <img key={mockup.filename} src={thaTrenchesImage(mockup.filename)} alt={mockup.alt} loading="lazy" decoding="async" className="aspect-[3/4] w-full rounded-sm bg-muted object-contain" />
                ))}
              </div>
              <div className="min-w-0 px-1 pb-3 text-center sm:px-0 sm:pb-0 lg:text-left">
                <p className="text-xs font-bold tracking-[0.15em] text-primary sm:text-sm">225 · 504 · 337 · 985 · 318</p>
                <h3 id="tha-trenches-feature" className="mt-3 font-black uppercase leading-tight tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
                  <span className="block text-4xl sm:text-5xl">Tha Trenches</span>
                  <span className="mt-1 block text-xl text-primary sm:text-2xl">Area Code Collection</span>
                </h3>
                <p className="mt-3 text-base text-foreground">Three digits. Whole different story.</p>
                <p className="mt-2 text-sm text-muted-foreground">Tees, long sleeves and hoodies. Black and white.</p>
                <span id="tha-trenches-cta" className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-sm bg-primary px-5 py-3 text-sm font-bold uppercase tracking-widest text-primary-foreground sm:w-auto">
                  Shop Tha Trenches <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" />
                </span>
              </div>
            </div>
          </Link>
        </section>

        {(() => {
          const fafo = PRODUCTS.find((x) => x.slug === FEATURED_RELISTED_SLUG);
          return fafo ? (
            <div id="back-on-the-lineup" className="mb-20">
              <div className="mb-8 text-center">
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight" style={{ fontFamily: "var(--font-display)" }}>Back on the <span className="text-primary">lineup</span></h3>
              </div>
              <div className="max-w-sm mx-auto"><ProductCard p={fafo} /></div>
            </div>
          ) : null;
        })()}

        <div className="mb-20">
          <div className="mb-10 text-center">
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
              Original Second Line Collection <span className="text-primary">(Baton Rouge)</span>
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {BATON_ROUGE_PRODUCTS.map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>

        <section id="new-orleans" className="mb-20 scroll-mt-28">
          <div className="mb-10 text-center">
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
              New Orleans <span className="text-primary">Inspired</span>
            </h3>
            <p className="mt-3 text-muted-foreground">Black and gold. New Orleans football culture.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {NEW_ORLEANS_PRODUCTS.map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </section>

        <div>
          <div className="mb-10 text-center">
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight" style={{ fontFamily: "var(--font-display)" }}>EXTRAS</h3>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">Original graphics and limited designs outside our Louisiana collections.</p>
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/extras"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-sm border border-border bg-transparent text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary hover:border-primary transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              View All Extras
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <CommunityGallery />

      <section id="about" className="relative border-y border-border bg-card">
        <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(circle at 70% 50%, oklch(0.5 0.2 300 / 0.6), transparent 60%)" }} />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight" style={{ fontFamily: "var(--font-display)" }}>OUR LOUISIANA <span className="text-primary">CLOTHING LINE</span></h2>
          <div className="mt-3 mb-8 h-0.5 w-24 mx-auto bg-secondary" />
          <Link to="/our-story" className="group block max-w-sm mx-auto mb-8 rounded-sm overflow-hidden border border-border">
            <img src="/media/founder-introduction.jpg" alt="The founder of Second Line Clothing introduces the brand" width="720" height="1280" loading="lazy" decoding="async" className="w-full h-72 object-cover object-top" />
            <span className="block p-4 bg-primary text-primary-foreground font-bold">▶ Watch the founder’s story · 1:27</span>
          </Link>
          <p className="text-lg sm:text-xl leading-relaxed text-muted-foreground">Second Line Clothing is a Louisiana lifestyle and culture brand. We design graphic tees and apparel that celebrate the culture, humor, history, people, and places that make Louisiana unique, from the bayou to the block. Collection 001 is Baton Rouge inspired; future limited collections will represent cities, towns, and traditions from across the state.</p>
          <p className="mt-6 text-xl sm:text-2xl font-bold text-primary tracking-wide" style={{ fontFamily: "var(--font-display)" }}>Louisiana pride. Limited drops. Made for the streets.</p>
          <p className="mt-6 text-sm"><Link to="/louisiana-streetwear" className="text-primary underline underline-offset-4">Explore our Louisiana streetwear influences</Link> or <Link to="/about" className="text-primary underline underline-offset-4">meet the Louisiana clothing brand behind the designs</Link>.</p>
        </div>
      </section>

      <section id="contact" className="max-w-2xl mx-auto px-4 sm:px-6 py-20">
        <div className="mb-10 text-center">
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight" style={{ fontFamily: "var(--font-display)" }}>GET IN <span className="text-primary">TOUCH</span></h2>
          <div className="mt-3 h-0.5 w-24 mx-auto bg-secondary" />
        </div>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const name = (form.elements.namedItem("name") as HTMLInputElement).value;
            const email = (form.elements.namedItem("email") as HTMLInputElement).value;
            const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;
            const subject = encodeURIComponent(`Contact from ${name}`);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
            window.location.href = `mailto:contact@haiglerdigital.com?subject=${subject}&body=${body}`;
          }}
        >
          <input name="name" type="text" required placeholder="Name" aria-label="Your name" className="w-full px-4 py-3 bg-input border border-border rounded-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
          <input name="email" type="email" required placeholder="Email" aria-label="Your email address" className="w-full px-4 py-3 bg-input border border-border rounded-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
          <textarea name="message" required rows={5} placeholder="Message" aria-label="Your message" className="w-full px-4 py-3 bg-input border border-border rounded-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary resize-none" />
          <button type="submit" className="w-full py-3 bg-primary text-primary-foreground font-bold tracking-widest uppercase rounded-sm hover:brightness-110 transition-all">Send Message</button>
        </form>
      </section>

      <SiteFooter />
    </div>
  );
}

