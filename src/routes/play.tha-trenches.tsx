import { createFileRoute } from "@tanstack/react-router";
import slLogo from "@/assets/SL_logo_white.png";
import { getAnalytics } from "@/lib/ga4";
import { NEWSLETTER_URL } from "@/lib/marketing-links";
import { useAnalyticsConsent } from "@/components/AnalyticsConsent";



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
  const { reopen } = useAnalyticsConsent();
  return <div className="min-h-screen bg-background text-foreground">
    <header className="border-b border-white/10 bg-background">
      <nav aria-label="Game navigation" className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between gap-4">
        <a href="/" aria-label="Second Line Clothing home"><img src={slLogo} alt="Second Line Clothing" className="h-10 w-auto" /></a>
        <div className="flex items-center gap-5 text-sm font-semibold">
          <a href="/play/tha-trenches" aria-current="page" className="text-primary border-b-2 border-primary py-2">Play</a>
          <a href="#music-invitation" className="text-muted-foreground hover:text-primary">Music</a>
          <a href="/tha-trenches-collection" onClick={() => getAnalytics()?.trackEngagement("game_collection_click", "game_nav")} className="text-muted-foreground hover:text-primary">Clothing</a>
        </div>
      </nav>
    </header>
    <main>
      <section aria-labelledby="game-title" className="relative overflow-hidden border-b border-primary/20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div className="relative order-1 md:order-2 h-[280px] sm:h-[360px] md:h-[620px] overflow-hidden">
            <img src="/media/tha-trenches-cover.jpg" alt="Tha Trenches: BR official cover, a Baton Rouge street at sunset" width="731" height="1280" fetchPriority="high" className="h-full w-full object-contain" />
          </div>
          <div className="relative order-2 md:order-1 px-5 pb-8 pt-1 md:py-16 md:pr-10">
            <p className="text-primary uppercase tracking-[0.18em] text-xs font-bold">Free browser game · Beta</p>
            <h1 id="game-title" className="text-4xl sm:text-6xl font-black leading-none mt-3">THA TRENCHES: BR<span className="text-lg align-top">™</span></h1>
            <p className="mt-4 text-lg max-w-md">Your city. Your moves. Your empire.<br />Jump into the streets of Baton Rouge.</p>
            <a href={game} onClick={() => getAnalytics()?.trackEngagement("game_launch_click", "game_hero")} className="flex w-full sm:w-fit mt-5 min-h-14 items-center justify-center gap-3 bg-primary text-primary-foreground px-8 py-4 text-lg font-extrabold rounded-sm hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"><span aria-hidden="true">▶</span> Play now!</a>
            <p className="mt-2 text-sm text-primary">Jump off tha porch.</p>
            <p className="mt-4 text-sm text-muted-foreground">Phone or PC · Wi-Fi recommended<br />On your phone, turn sideways to play.</p>
            <p className="mt-3 text-xs text-muted-foreground">Mature themes: fictional violence, drug dealing, and crime.</p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">
              <a href="/tha-trenches-collection" onClick={() => getAnalytics()?.trackEngagement("game_collection_click", "game_hero")} className="text-primary underline underline-offset-4">Shop the area code collection</a>
              <a href={NEWSLETTER_URL} onClick={() => getAnalytics()?.trackEngagement("newsletter_signup_click", "game_hero")} className="text-primary underline underline-offset-4">Join the Second Line email list</a>
            </div>
          </div>
        </div>
      </section>
      <div className="max-w-5xl mx-auto px-5 py-10 sm:py-14">
        <section aria-labelledby="city-heading">
          <p className="text-primary text-xs uppercase tracking-widest">Made for Baton Rouge</p>
          <h2 id="city-heading" className="text-3xl font-bold mt-2">Sherwood is just the beginning.</h2>
          <p className="mt-3 text-muted-foreground max-w-2xl">Explore familiar streets and landmarks, meet the neighborhood, and build your empire. Sherwood is the first playable hood, with more Baton Rouge hoods planned.</p>
          <p className="mt-4 max-w-2xl border-l-2 border-primary pl-4 text-sm leading-relaxed text-foreground">Tha Trenches: BR is fictional. Real businesses shown as landmarks are not involved in the game and do not sponsor or endorse it. Business owners can email <a className="text-primary underline underline-offset-4" href="mailto:contact@haiglerdigital.com">contact@haiglerdigital.com</a> to request removal. We will remove your listing immediately.</p>
          <div className="mt-6 grid sm:grid-cols-3 gap-5">
            <div className="border-t border-primary/40 pt-4"><h3 className="font-bold text-lg">Explore the city</h3><p className="mt-2 text-sm text-muted-foreground">Recognize the streets. Find your next stop.</p></div>
            <div className="border-t border-primary/40 pt-4"><h3 className="font-bold text-lg">Make your moves</h3><p className="mt-2 text-sm text-muted-foreground">Meet buyers, take jobs, and watch your heat.</p></div>
            <div className="border-t border-primary/40 pt-4"><h3 className="font-bold text-lg">Build your empire</h3><p className="mt-2 text-sm text-muted-foreground">Stock your trap, hire your crew, and protect what’s yours.</p></div>
          </div>
        </section>
        <section aria-label="Play help" className="mt-9 border-y border-white/10 py-5">
          <details><summary className="cursor-pointer font-semibold text-primary py-2">Playing on your phone or keeping your progress?</summary>
            <div className="mt-3 text-sm text-muted-foreground space-y-3 max-w-2xl">
              <p>Wi-Fi recommended. Turn your phone sideways. If Instagram or Facebook’s browser won’t rotate, use its menu to open the game in Safari or Chrome. Sound and volume controls are in Pause.</p>
              <p>Use Export save in the game to keep a backup. Clearing browser site data can erase browser saves. Import your backup to restore progress or move to another device.</p>
            </div>
          </details>
          <a href="https://play.second-line-clothing.com/report-bug" className="inline-flex min-h-12 items-center text-primary underline">Report a bug</a>
        </section>

      <section aria-labelledby="music-invitation" className="mt-10 border border-primary/50 bg-primary/5 rounded-sm p-6 sm:p-8">
        <p className="text-primary uppercase tracking-widest text-sm">Calling Baton Rouge artists</p>
        <h2 id="music-invitation" className="mt-2 text-2xl sm:text-3xl font-bold">Get your music featured in Tha Trenches: BR™</h2>
        <p className="mt-4">We’re looking for music from Baton Rouge artists to feature in the game. Get your music featured early for <strong>FREE!</strong> Payment will be required for future features.</p>
        <a href="https://haiglerdigital.com/artists/submit" className="inline-flex mt-6 min-h-12 items-center justify-center bg-primary text-primary-foreground px-7 py-3 font-bold rounded-sm">Submit your music</a><p className="mt-4">Questions? Contact Haigler Digital:</p>
        <a href="mailto:contact@haiglerdigital.com?subject=Tha%20Trenches%20music%20feature" className="inline-flex min-h-12 items-center mt-2 text-primary underline break-all">contact@haiglerdigital.com</a>
        <p><a href="tel:+12253297389" className="inline-flex min-h-12 items-center text-primary underline">(225) 329-7389</a></p>
      </section>
      </div>
    </main>
    <footer className="border-t border-white/10 px-5 py-7 text-center text-sm text-muted-foreground">
      <p>Tha Trenches: BR™ · By Haigler Digital</p><p className="mt-2">Second Line Clothing · Baton Rouge, Louisiana</p>
      <div className="flex flex-wrap justify-center gap-x-5">
        <a href="/#shop" className="inline-flex min-h-12 items-center text-primary underline">Explore Second Line Clothing</a>
        <a href="/tha-trenches-collection" onClick={() => getAnalytics()?.trackEngagement("game_collection_click", "game_footer")} className="inline-flex min-h-12 items-center text-primary underline">Shop Tha Trenches</a>
        <a href={NEWSLETTER_URL} onClick={() => getAnalytics()?.trackEngagement("newsletter_signup_click", "game_footer")} className="inline-flex min-h-12 items-center text-primary underline">Join the email list</a>
        <button type="button" onClick={reopen} className="min-h-11 text-muted-foreground underline">Analytics preferences</button>
      </div>
    </footer>
  </div>;
}
