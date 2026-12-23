import { share } from "@/lib/og";

export const alt = "Statement of a life so far";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return share("Statement of a life so far", "#f7c4cc", 11);
}
