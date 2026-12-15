"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

/**
 * 無料プラン（Hobby）ではカスタムイベントが使えないため、
 * 「診断完了」をページ閲覧として区別できるように、送信前にURLを書き換える。
 *
 *   /result/fukyou?me=1 → /result/fukyou/me  （診断を終えた本人が見た = 診断完了）
 *   /result/fukyou      → そのまま            （シェアされたリンクから来た人）
 *
 * シェアボタンのクリックは ShareButtons で /share/... という仮想ページとして記録する。
 */
function beforeSend(event: BeforeSendEvent): BeforeSendEvent {
  const url = new URL(event.url);
  if (url.searchParams.get("me") === "1") {
    url.pathname = `${url.pathname.replace(/\/$/, "")}/me`;
  }
  url.search = "";
  return { ...event, url: url.toString() };
}

export default function AnalyticsTracker() {
  return <Analytics beforeSend={beforeSend} />;
}
