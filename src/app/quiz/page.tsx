"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS, judge, type TypeId } from "@/lib/shindan";

export default function QuizPage() {
  const router = useRouter();
  const [answers, setAnswers] = useState<TypeId[]>([]);

  const index = answers.length;
  const total = QUESTIONS.length;
  const finished = index >= total;
  const question = QUESTIONS[Math.min(index, total - 1)];

  function choose(type: TypeId) {
    if (finished) return;
    const next = [...answers, type];
    setAnswers(next);
    if (next.length === total) {
      router.push(`/result/${judge(next)}?me=1`);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 py-10">
      <div className="flex items-center justify-between text-sm font-bold text-slate-500">
        <button
          type="button"
          onClick={() => setAnswers((a) => a.slice(0, -1))}
          disabled={index === 0 || finished}
          className="rounded-full px-3 py-1 transition hover:bg-white/70 disabled:invisible"
        >
          ← 戻る
        </button>
        <span>
          Q{Math.min(index + 1, total)} / {total}
        </span>
      </div>

      <div
        className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/70"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={index}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-pink-400 to-violet-400 transition-all duration-300"
          style={{ width: `${(index / total) * 100}%` }}
        />
      </div>

      {finished ? (
        <p className="mt-24 text-center text-lg font-bold text-slate-500">
          診断中…
        </p>
      ) : (
        // key を変えて、質問が切り替わるたびにアニメーションを再生する
        <section key={index} className="pop-in mt-8">
          <h1 className="text-2xl font-extrabold leading-snug">
            {question.text}
          </h1>
          <ul className="mt-6 flex flex-col gap-3">
            {question.choices.map((c) => (
              <li key={c.text}>
                <button
                  type="button"
                  onClick={() => choose(c.type)}
                  className="w-full rounded-2xl border-2 border-white bg-white/80 px-5 py-4 text-left font-bold shadow-sm transition hover:border-pink-300 hover:bg-white active:scale-[0.98]"
                >
                  {c.text}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
