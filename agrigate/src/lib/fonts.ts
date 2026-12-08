import { Noto_Sans_Bengali, Outfit } from "next/font/google";

/** Outfit matches the typography in the design files. Exposed as `--font-outfit`. */
export const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-outfit",
});

/** Fallback for the Bengali language toggle label. Exposed as `--font-bengali`. */
export const notoBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-bengali",
});
