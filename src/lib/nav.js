import { LuServer, LuGlobe, LuBuilding2, LuCctv, LuStore, LuShieldCheck } from "react-icons/lu";

/** Sayt xaritasi — header mega-menyusi va footer bir manbadan oladi. */
export const SERVICES = [
  { key: "hosting", to: "/hosting", icon: LuGlobe, tone: "brand", group: "cloud" },
  { key: "vps", to: "/vps-servers", icon: LuServer, tone: "violet", group: "cloud" },
  { key: "colocation", to: "/colocation", icon: LuBuilding2, tone: "sky", group: "cloud" },
  { key: "nvr", to: "/onlinenvr", icon: LuCctv, tone: "green", group: "video" },
  { key: "wb", to: "/wb", icon: LuStore, tone: "rose", group: "video" },
  { key: "ssl", to: "/ssl-certificate", icon: LuShieldCheck, tone: "accent", group: "security" },
];

export const COMPANY = [
  { key: "about", to: "/about-us" },
  { key: "documents", to: "/documents" },
  { key: "payment", to: "/payment" },
  { key: "contact", to: "/contact-us" },
];

export const LEGAL = [
  { key: "terms", to: "/terms-of-service" },
  { key: "privacy", to: "/privacy-policy" },
];
