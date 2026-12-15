import { ImageResponse } from "next/og";
import { SITE_NAME } from "./shindan";

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * OGP画像用の日本語フォントを読み込む。
 * 日本語フォントは丸ごとだと大きすぎるため、Google Fonts の text= 指定で
 * 画像に使う文字だけを含むフォントを取得する。
 */
async function loadFont(text: string): Promise<ArrayBuffer> {
  const url = `https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@800&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const match = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
  if (!match) throw new Error("OGP用フォントの取得に失敗しました");
  const res = await fetch(match[1]);
  if (!res.ok) throw new Error("OGP用フォントの取得に失敗しました");
  return res.arrayBuffer();
}

type CardProps = {
  label: string;
  emoji: string;
  title: string;
  subtitle: string;
  colors: [string, string];
};

/** 結果カード風のOGP画像を作る */
export async function renderOgCard({
  label,
  emoji,
  title,
  subtitle,
  colors,
}: CardProps) {
  const footer = `#${SITE_NAME}`;
  const font = await loadFont(label + title + subtitle + footer);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`,
          fontFamily: "Rounded",
        }}
      >
        <div
          style={{
            width: 1080,
            height: 510,
            borderRadius: 48,
            background: "rgba(255,255,255,0.92)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: "#3b2f4a",
          }}
        >
          <div style={{ fontSize: 36, color: "#94a3b8" }}>{label}</div>
          <div style={{ fontSize: 130, marginTop: 8 }}>{emoji}</div>
          <div style={{ fontSize: 84, marginTop: 4 }}>{title}</div>
          <div style={{ fontSize: 38, marginTop: 12, color: "#64748b" }}>
            {subtitle}
          </div>
          <div style={{ fontSize: 28, marginTop: 28, color: colors[0] }}>
            {footer}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [{ name: "Rounded", data: font, style: "normal", weight: 800 }],
    },
  );
}
