import { SITE_ORIGIN } from "./seo";
import { FOUNDER_TRANSCRIPT } from "./founder-transcript";

export const COMMUNITY_PHOTOS = [
  { file: "carlotta-community-story.webp", alt: "Community post featuring the Carlotta St. Block Party tee and a purple Second Line shirt", caption: "Carlotta Street and Second Line, shared by the community.", slug: "carlotta-st-block-party-tee" },
  { file: "second-line-community-selfie.webp", alt: "Community selfie showing the Second Line Clothing chest logo on a grey shirt", caption: "Second Line in everyday rotation." },
];

export const BRAND_VIDEO = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "@id": `${SITE_ORIGIN}/our-story#video`,
  name: "The story behind Second Line Clothing",
  description: "The founder introduces Second Line Clothing, a Louisiana culture and clothing project beginning with Baton Rouge.",
  thumbnailUrl: [`${SITE_ORIGIN}/media/founder-introduction.jpg`],
  contentUrl: `${SITE_ORIGIN}/media/founder-introduction.mp4`,
  uploadDate: "2026-09-10T22:00:00-05:00",
  duration: "PT1M27S",
  inLanguage: "en",
  transcript: FOUNDER_TRANSCRIPT,
};
