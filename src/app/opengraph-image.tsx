import { OG_SIZE, renderOgCard } from "@/lib/og";
import { SITE_NAME } from "@/lib/shindan";

export const alt = SITE_NAME;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return renderOgCard({
    label: "10問でわかる",
    emoji: "💖",
    title: SITE_NAME,
    subtitle: "あなたの推し方は6タイプのどれ？",
    colors: ["#ff6b9d", "#a78bfa"],
  });
}
