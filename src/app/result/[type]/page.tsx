import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import MineSwitch from "@/components/MineSwitch";
import ShareButtons from "@/components/ShareButtons";
import { TYPES, TYPE_IDS, isTypeId } from "@/lib/shindan";

type Props = {
  params: Promise<{ type: string }>;
};

// 6タイプ分のページをビルド時に生成する
export function generateStaticParams() {
  return TYPE_IDS.map((type) => ({ type }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { type } = await params;
  if (!isTypeId(type)) return {};
  const t = TYPES[type];
  return {
    title: `${t.emoji}${t.name}`,
    description: `${t.catchCopy} ${t.description}`,
  };
}

export default async function ResultPage({ params }: Props) {
  const { type } = await params;
  // 6タイプ以外のURLは404にする
  if (!isTypeId(type)) notFound();

  const t = TYPES[type];
  const best = TYPES[t.bestMatch];
  const [from, to] = t.colors;

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 py-10">
      <section className="pop-in overflow-hidden rounded-3xl bg-white shadow-xl shadow-violet-200/50">
        <div
          className="px-6 pt-8 pb-10 text-center text-white"
          style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
        >
          <p className="text-sm font-bold opacity-90">
            <MineSwitch mine="あなたの推し活タイプは…" other="推し活タイプ" />
          </p>
          <div className="mt-3 text-7xl drop-shadow">{t.emoji}</div>
          <h1 className="mt-3 whitespace-nowrap text-2xl font-extrabold drop-shadow-sm sm:text-3xl">
            {t.name}
          </h1>
          <p className="mt-2 font-bold">{t.catchCopy}</p>
        </div>

        <div className="space-y-6 px-6 py-7">
          <p className="leading-relaxed text-slate-700">{t.description}</p>

          <div>
            <h2 className="text-sm font-extrabold text-slate-500">
              このタイプのあるある
            </h2>
            <ul className="mt-2 space-y-2">
              {t.aruaru.map((a) => (
                <li
                  key={a}
                  className="rounded-xl bg-slate-50 px-4 py-2 text-sm font-bold"
                >
                  ✔ {a}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-extrabold text-slate-500">
              相性のいい推し仲間
            </h2>
            <Link
              href={`/result/${best.id}`}
              className="mt-2 flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 font-bold transition hover:bg-slate-100"
            >
              <span className="text-3xl">{best.emoji}</span>
              <span>
                {best.name}
                <span className="block text-xs font-normal text-slate-500">
                  {best.catchCopy}
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <div className="mt-8">
        <MineSwitch
          mine={
            <>
              <ShareButtons type={t} />
              <Link
                href="/quiz"
                className="mt-4 block text-center text-sm font-bold text-slate-500 underline underline-offset-4"
              >
                もう一度診断する
              </Link>
            </>
          }
          other={
            // シェアされたリンクから来た人を診断に誘導する
            <Link
              href="/quiz"
              className="block w-full rounded-full bg-gradient-to-r from-pink-400 to-violet-400 py-4 text-center text-lg font-extrabold text-white shadow-lg shadow-pink-300/60 transition hover:scale-[1.02] active:scale-95"
            >
              あなたも診断してみる
            </Link>
          }
        />
        <Link
          href="/"
          className="mt-4 block text-center text-sm font-bold text-slate-400"
        >
          トップへ
        </Link>
      </div>
    </main>
  );
}
