"use client";

import { useState } from "react";
import { pageview } from "@vercel/analytics";
import { HASHTAG, type OshiType } from "@/lib/shindan";

/** シェア操作を /share/... という仮想ページの閲覧として記録する（無料プランでも集計できる） */
function recordShare(path: string) {
  pageview({ path, route: path });
}

export default function ShareButtons({ type }: { type: OshiType }) {
  const [copied, setCopied] = useState(false);

  // シェアするURLには ?me=1 を付けない（見た人には「友達の結果」として表示する）
  function resultUrl() {
    return `${window.location.origin}/result/${type.id}`;
  }

  function shareToX() {
    const text = `私の推し活タイプは「${type.emoji}${type.name}」でした！\n${type.catchCopy}\n\n#${HASHTAG}`;
    const params = new URLSearchParams({ text, url: resultUrl() });
    recordShare(`/share/x/${type.id}`);
    window.open(
      `https://x.com/intent/post?${params}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(resultUrl());
      recordShare(`/share/copy/${type.id}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // クリップボードが使えない環境では何もしない
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        onClick={shareToX}
        className="w-full rounded-full bg-black py-4 text-lg font-extrabold text-white shadow-lg transition hover:scale-[1.02] active:scale-95"
      >
        𝕏 で結果をシェア
      </button>
      <button
        type="button"
        onClick={copyLink}
        className="w-full rounded-full border-2 border-slate-200 bg-white py-3 font-bold text-slate-600 transition hover:bg-slate-50"
      >
        {copied ? "コピーしました！" : "リンクをコピー"}
      </button>
    </div>
  );
}
