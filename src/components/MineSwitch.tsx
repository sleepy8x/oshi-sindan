"use client";

import { Suspense, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";

type Props = { mine: ReactNode; other: ReactNode };

function Inner({ mine, other }: Props) {
  // 診断を終えた本人なら ?me=1 が付いている
  return useSearchParams().get("me") === "1" ? mine : other;
}

/**
 * 診断した本人が見ているときは mine を、シェアされたリンクから来た人には other を表示する。
 * URLのクエリはブラウザで読むので、結果ページ自体は静的に生成できる。
 */
export default function MineSwitch(props: Props) {
  return (
    <Suspense fallback={props.other}>
      <Inner {...props} />
    </Suspense>
  );
}
