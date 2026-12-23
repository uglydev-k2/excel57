/** Set only for the GitHub Pages preview build (npm run build:preview). */
export const previewBase = process.env.NEXT_PUBLIC_BASE ?? "";

export const site = {
  url: "https://www.excel57.com",
  phoneDisplay: "+233 55 529 5062",
  phoneHref: "tel:+233555295062",
  whatsapp: "https://wa.me/233555295062",
  email: "support@excel57.com",
  address: ["1st Floor, Manna Plaza Building", "Opposite Winners Chapel International", "Spintex, Accra"],
  facebook: "https://web.facebook.com/Excel57LogisticsLimited",
  instagram: "https://www.instagram.com/excel57_logisticslimited/",
  yangoRider: "https://yango.com/en_gh/rider/",
  yangoSupport: "https://yango.com/en_gh/support/taxi-all-app-yango/complain/",
};

/** Order matters: it is the left-to-right order of the arrows on the junction board. */
export const routes = [
  { key: "drive", href: "/drivers", sign: "Drive", nav: "Drive", line: "Get onboarded for Yango with a local team beside you." },
  { key: "manage", href: "/vehicle-owners", sign: "Manage my car", nav: "Vehicle owners", line: "Put your car to work and get a weekly report on it." },
  { key: "invest", href: "/investors", sign: "Invest", nav: "Investors", line: "Buy a vehicle and have Excel57 run it for you." },
  { key: "ride", href: "/riders", sign: "Get a ride", nav: "Riders", line: "Go to the official Yango app for Accra and Kumasi." },
] as const;
export type RouteKey = (typeof routes)[number]["key"];

/** Set to a real Excel57 photo in /public to show it on the home page. */
export const homePhoto: null | { src: string; alt: string; width: number; height: number } = null;
