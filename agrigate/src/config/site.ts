import { env } from "@/config/env";

export const siteConfig = {
  name: "Agrigate",
  legalName: "Agrigate Network Limited",
  description:
    "Agrigate is a mobile agriculture platform giving farmers a marketplace, weather forecasts, daily market prices and a community — making farming easier, faster and more profitable.",
  url: env.siteUrl,
  locale: "en_US",
  themeColor: "#104129",
  links: {
    appStore: "#app-store",
    googlePlay: "#google-play",
    download: "#download",
    website: "https://www.agrigate.asia",
    googleMaps:
      "https://www.google.com/maps/search/?api=1&query=Agrigate+Network+Limited+Baridhara+Dhaka",
    social: {
      facebook: "https://www.facebook.com/",
      linkedin: "https://www.linkedin.com/",
      youtube: "https://www.youtube.com/",
      instagram: "https://www.instagram.com/",
    },
  },
  contact: {
    phone: "+880 1324741620",
    email: "info@agrigate.asia",
    website: "www.agrigate.asia",
    addressLines: ["House 09, Road 14, Block K, Baridhara Diplomatic Zone,", "Dhaka-1212"],
    visitingHours: "Sat-Thurs",
    callingHours: "10am-6pm",
  },
  copyright: "Copyright © 2025 Agrigate Network Limited. All Rights Reserved.",
} as const;
