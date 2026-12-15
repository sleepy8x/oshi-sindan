import type { Metadata } from "next";
import { M_PLUS_Rounded_1c } from "next/font/google";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { SITE_NAME } from "@/lib/shindan";
import "./globals.css";

const rounded = M_PLUS_Rounded_1c({
  weight: ["400", "700", "800"],
  subsets: ["latin"],
  variable: "--font-rounded",
});

// 本番URL。Vercelでは自動で入る環境変数を使い、ローカルではlocalhostにする
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_NAME}｜あなたの推し方は6タイプのどれ？`,
    template: `%s｜${SITE_NAME}`,
  },
  description:
    "10問に答えるだけで、あなたの推し活スタイルを6タイプで診断。遠征ハンター？祭壇建築士？結果をシェアして推し仲間と比べよう。",
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={`${rounded.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <AnalyticsTracker />
      </body>
    </html>
  );
}
