import { cases } from "@/lib/content";
import { share } from "@/lib/og";

export const alt = "A case study by Adi Rajesh";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return share(cases.find((c) => c.slug === slug)!.title, "#f8e58c", 2);
}
