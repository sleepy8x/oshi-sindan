import { OG_SIZE, renderOgCard } from "@/lib/og";
import { TYPES, TYPE_IDS, isTypeId } from "@/lib/shindan";

export const alt = "推し活タイプ診断の結果";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return TYPE_IDS.map((type) => ({ type }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  const t = TYPES[isTypeId(type) ? type : "genba"];
  return renderOgCard({
    label: "私の推し活タイプは…",
    emoji: t.emoji,
    title: t.name,
    subtitle: t.catchCopy,
    colors: t.colors,
  });
}
