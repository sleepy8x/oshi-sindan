import Link from "next/link";
import { QUESTIONS, SITE_NAME, TYPES, TYPE_IDS } from "@/lib/shindan";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-5 py-12">
      <section className="pop-in w-full rounded-3xl bg-white/80 p-8 text-center shadow-xl shadow-pink-200/50 backdrop-blur">
        <p className="text-sm font-bold tracking-widest text-pink-400">
          ＼ {QUESTIONS.length}問でわかる ／
        </p>
        <h1 className="mt-3 whitespace-nowrap text-[2rem] font-extrabold leading-tight sm:text-4xl">
          {SITE_NAME}
        </h1>
        <p className="mt-4 leading-relaxed text-slate-600">
          あなたの推し方は6タイプのどれ？
          <br />
          結果をシェアして、推し仲間と比べてみよう。
        </p>
        <Link
          href="/quiz"
          className="mt-8 inline-block w-full rounded-full bg-gradient-to-r from-pink-400 to-violet-400 py-4 text-lg font-extrabold text-white shadow-lg shadow-pink-300/60 transition hover:scale-[1.02] active:scale-95"
        >
          診断をはじめる
        </Link>
        <p className="mt-3 text-xs text-slate-400">所要時間 約1分・登録不要</p>
      </section>

      <section className="mt-10 w-full">
        <h2 className="text-center text-sm font-bold text-slate-500">
          6つのタイプ
        </h2>
        <ul className="mt-4 grid grid-cols-2 gap-3">
          {TYPE_IDS.map((id) => {
            const t = TYPES[id];
            return (
              <li key={id}>
                <Link
                  href={`/result/${id}`}
                  className="flex items-center gap-2 rounded-2xl bg-white/70 px-3 py-3 text-sm font-bold shadow-sm transition hover:bg-white"
                >
                  <span className="text-2xl">{t.emoji}</span>
                  <span>{t.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
