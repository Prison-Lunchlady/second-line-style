import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CartDrawer } from "@/components/CartDrawer";

export const Route = createFileRoute("/play/tha-trenches")({
  head: () => ({
    meta: [
      { title: "Tha Trenches: BR | Second Line Clothing" },
      { name: "description", content: "Build your empire in Baton Rouge. Start in Sherwood, the first playable hood in Tha Trenches: BR from Haigler Digital." },
      { property: "og:title", content: "Tha Trenches: BR™ | Play Free" },
      { property: "og:description", content: "Build your empire in Baton Rouge. Sherwood is just the beginning. A game by Haigler Digital. Play on your phone or computer." },
      { property: "og:image", content: "https://second-line-clothing.com/media/tha-trenches-cover.jpg" },
      { property: "og:image:width", content: "731" },
      { property: "og:image:height", content: "1280" },
      { property: "og:image:alt", content: "Official Tha Trenches: BR cover, a Baton Rouge street at sunset" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://second-line-clothing.com/play/tha-trenches" },
      { property: "og:site_name", content: "Tha Trenches: BR by Haigler Digital" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Tha Trenches: BR™ | Play Free" },
      { name: "twitter:description", content: "Build your empire in Baton Rouge. Start in Sherwood. A game by Haigler Digital." },
      { name: "twitter:image", content: "https://second-line-clothing.com/media/tha-trenches-cover.jpg" },
      { name: "twitter:image:alt", content: "Official Tha Trenches: BR cover" },
    ],
    links: [{ rel: "canonical", href: "https://second-line-clothing.com/play/tha-trenches" }],
  }),
  component: Trenches,
});

function gameAddress() {
  return "https://play.second-line-clothing.com/";
}

function Trenches() {
  const game = gameAddress();
  return <div className="min-h-screen bg-background text-foreground">
    <SiteHeader /><CartDrawer />
    <main className="max-w-5xl mx-auto px-5 py-10 sm:py-16">
      <div className="grid md:grid-cols-[minmax(0,340px)_1fr] gap-8 items-center">
        <img src="/media/tha-trenches-cover.jpg" alt="Tha Trenches: BR, a Baton Rouge street at sunset" width="731" height="1280" className="order-2 md:order-1 w-full max-h-[600px] object-contain rounded-sm" />
        <section className="order-1 md:order-2">
          <p className="text-primary uppercase tracking-widest text-sm">Baton Rouge · Sherwood is just the beginning</p>
          <h1 className="text-4xl sm:text-6xl font-black mt-3">THA TRENCHES: BR™</h1>
          <p className="mt-2 text-sm text-muted-foreground">By Haigler Digital</p>
          <p className="mt-5 text-lg">Build your empire in Baton Rouge. Start in Sherwood.</p>
          <p className="mt-3 text-muted-foreground">Explore familiar streets and landmarks, meet the neighborhood, and make your next move. Sherwood is the first playable hood. Future updates are planned to open up hoods across Baton Rouge as you build your empire.</p>
          <p className="mt-3 text-muted-foreground">Early playtest for phones and computers. Free to play, no password required.</p>
          <p className="mt-5 text-sm text-muted-foreground">Mature themes: fictional violence, drug dealing, and crime.</p>
          {game ? <a href={game} className="inline-flex mt-6 min-h-12 items-center bg-primary text-primary-foreground px-7 py-3 font-bold rounded-sm">Jump off tha porch</a>
            : <p role="status" className="mt-6 border border-primary/50 rounded-sm p-4">The public playtest is being prepared. Check back here to play.</p>}
          <p className="mt-4 text-sm text-muted-foreground">First download: about 90 MB. On a phone, turn sideways for the best view. Sound and volume controls are in Pause.</p>
          <h2 className="mt-7 font-bold text-lg">Keep your progress</h2>
          <p className="mt-2 text-sm text-muted-foreground">Use Export save in the game to keep a backup. If you played through the private test link, export there first, then import your file in the permanent game. Clearing browser site data can erase browser saves.</p>
        </section>
      </div>
      <section aria-labelledby="music-invitation" className="mt-10 border border-primary/50 bg-primary/5 rounded-sm p-6 sm:p-8">
        <p className="text-primary uppercase tracking-widest text-sm">Calling Baton Rouge artists</p>
        <h2 id="music-invitation" className="mt-2 text-2xl sm:text-3xl font-bold">Get your music featured in Tha Trenches: BR™</h2>
        <p className="mt-4">We’re looking for music from Baton Rouge artists to feature in the game. Get your music featured early for <strong>FREE!</strong> Payment will be required for future features.</p>
        <p className="mt-4">Interested? Contact Haigler Digital:</p>
        <a href="mailto:contact@haiglerdigital.com?subject=Tha%20Trenches%20music%20feature" className="inline-flex min-h-12 items-center mt-2 text-primary underline break-all">contact@haiglerdigital.com</a>
        <p><a href="tel:+12253297389" className="inline-flex min-h-12 items-center text-primary underline">(225) 329-7389</a></p>
      </section>
      <p className="mt-6 text-sm text-muted-foreground">Game owner access:
        <a href="https://play.second-line-clothing.com/admin/players" className="inline-flex min-h-11 items-center ml-1 underline underline-offset-4 text-primary hover:text-primary/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Admin sign-in</a>
      </p>
    </main>
    <SiteFooter />
  </div>;
}
