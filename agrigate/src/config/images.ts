import type { ImageAsset } from "@/types";

// Bump this when replacing files in public/images so browsers, CDNs, and
// Next/Image fetch the new asset instead of a cached optimized response.
const IMAGE_VERSION = "3";

const asset = (src: string, width: number, height: number): ImageAsset => ({
  src: `${src}?v=${IMAGE_VERSION}`,
  width,
  height,
});

/** Every static image used by the site, with intrinsic sizes (required by next/image). */
export const images = {
  logo: asset("/images/brand/logo.png", 150, 35),
  hero: {
    phone: asset("/images/hero/iphone-13-pro-front.png", 526, 843),
    handLeft: asset("/images/hero/hand-left.png", 1500, 857),
    handRight: asset("/images/hero/hand-right.png", 1955, 1117),
  },
  badges: {
    appStore: asset("/images/badges/app-sphere.svg", 183, 51),
    googlePlay: asset("/images/badges/google-play.svg", 183, 51),
    sphere: asset("/images/badges/sphere1.png", 116, 116),
  },
  vision: {
    people: [
      asset("/images/vision/person-1.png", 260, 727),
      asset("/images/vision/person-2.png", 216, 625),
      asset("/images/vision/person-3.png", 1496, 3064),
      asset("/images/vision/person-4.png", 271, 782),
    ],
  },
  features: {
    marketplace: asset("/images/features/marketplace.gif", 400, 890),
    communityhub: asset("/images/features/community hub.gif", 400, 890),
    prices: asset("/images/features/prices.gif", 400, 890),
    aloBanner: asset("/images/features/alo-banner.gif", 1920, 1080),
    handset: asset("/images/features/handset.png", 400, 890),
  },
  services: {
    consultation: asset("/images/services/consultation.png", 70, 70),
    banking: asset("/images/services/banking.png", 70, 70),
    insurance: asset("/images/services/insurance.png", 70, 70),
    blogs: asset("/images/services/blogs.png", 70, 70),
    quiz: asset("/images/services/quiz.png", 70, 70),
    technical: asset("/images/services/technical.png", 70, 70),
  },
  cta: {
    appScreens: asset("/images/cta/app-screens.png", 662, 471),
  },
  impact: {
    farmerChicken: asset("/images/impact/farmer-chicken.png", 461, 428),
    farmerFish: asset("/images/impact/farmer-fish.png", 461, 428),
    chickenOutline: asset("/images/impact/chicken-outline.png", 163, 183),
    fishOutline: asset("/images/impact/fish-outline.png", 181, 209),
    map: asset("/images/impact/bangladesh-map.jpg", 1161, 685),
    storyPreview: asset("/images/impact/story-preview.png", 528, 356),
  },
  contact: {
    officeMap: asset("/images/contact/office-map.png", 1439, 360),
  },
} as const;
