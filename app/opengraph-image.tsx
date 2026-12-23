import { hero } from "@/lib/content";
import { share } from "@/lib/og";

export const alt = hero.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return share(hero.title, "#fcfcfa");
}
