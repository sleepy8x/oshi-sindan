// 推し活タイプ診断のデータとスコア計算ロジック

export const TYPE_IDS = [
  "genba",
  "saidan",
  "kousatsu",
  "fukyou",
  "sousaku",
  "mimamori",
] as const;

export type TypeId = (typeof TYPE_IDS)[number];

export type OshiType = {
  id: TypeId;
  emoji: string;
  name: string;
  catchCopy: string;
  description: string;
  aruaru: string[];
  bestMatch: TypeId;
  /** グラデーションの開始色と終了色 */
  colors: [string, string];
};

export const TYPES: Record<TypeId, OshiType> = {
  genba: {
    id: "genba",
    emoji: "🎫",
    name: "遠征ハンター",
    catchCopy: "推しに会うためなら、どこへでも。",
    description:
      "画面越しより同じ空間の空気を吸いたい、現場主義のあなた。日程が出た瞬間に交通手段と有給の算段を始め、チケットの当落で一喜一憂。行動力はすべてのタイプでNo.1です。",
    aruaru: [
      "夜行バスのおすすめ路線に詳しい",
      "カレンダーが現場の予定で埋まっている",
      "「次の現場まで生きる」が口ぐせ",
    ],
    bestMatch: "fukyou",
    colors: ["#ff6b9d", "#ffb36b"],
  },
  saidan: {
    id: "saidan",
    emoji: "🏛️",
    name: "祭壇建築士",
    catchCopy: "私の部屋、もはや神殿。",
    description:
      "推しの存在を形に残したいあなた。アクスタの並べ方には一家言あり、保存用・観賞用・予備の3点買いは基本です。祭壇の写真を撮る時間がいちばん幸せかもしれません。",
    aruaru: [
      "100均の推し活コーナーを全部把握している",
      "同じグッズを複数買う理由を説明できる",
      "引っ越し先の条件は「祭壇が置けること」",
    ],
    bestMatch: "sousaku",
    colors: ["#a78bfa", "#f0abfc"],
  },
  kousatsu: {
    id: "kousatsu",
    emoji: "🔍",
    name: "解釈考察学者",
    catchCopy: "その一言、10000字で語れます。",
    description:
      "推しの言葉や表情の奥にある意味を読み解かずにいられないあなた。インタビューは3周読み、過去の発言と照らし合わせて解釈を深めます。あなたの考察が界隈の共通認識になっていることも。",
    aruaru: [
      "スクショのフォルダが「資料」と化している",
      "「〇年〇月の発言と矛盾しない」が言える",
      "解釈違いには静かに距離をとる",
    ],
    bestMatch: "mimamori",
    colors: ["#38bdf8", "#818cf8"],
  },
  fukyou: {
    id: "fukyou",
    emoji: "📣",
    name: "布教エバンジェリスト",
    catchCopy: "この良さ、世界に届けたい。",
    description:
      "推しの魅力を一人でも多くの人に知ってほしいあなた。友達向けの「入門セット」を常に用意し、布教用の円盤を貸し出すのが趣味です。あなたがきっかけでハマった人はきっと少なくありません。",
    aruaru: [
      "おすすめ動画の再生リストを自作している",
      "布教用のグッズを持っている",
      "友達が沼に落ちた日を記念日にしている",
    ],
    bestMatch: "genba",
    colors: ["#f59e0b", "#f97316"],
  },
  sousaku: {
    id: "sousaku",
    emoji: "🎨",
    name: "創作錬金術師",
    catchCopy: "推しへの愛は、作品に変える。",
    description:
      "受け取った感情を、絵や文章やモノづくりで表現せずにいられないあなた。推しの新しい一面を見るたびに創作意欲があふれ出します。あなたの作品は、界隈のみんなの栄養になっています。",
    aruaru: [
      "新情報が出るとまずラフを描く",
      "締め切り前に推しの新規供給が来て悲鳴をあげる",
      "画材や印刷代が推し活費の大半",
    ],
    bestMatch: "saidan",
    colors: ["#34d399", "#22d3ee"],
  },
  mimamori: {
    id: "mimamori",
    emoji: "👻",
    name: "壁になりたい守護霊",
    catchCopy: "推しが元気なら、それでいい。",
    description:
      "前に出るより、そっと見守りたいあなた。推しが笑っているだけで一日がんばれる、愛の深さでは誰にも負けない控えめな強火です。いいねは押すけどリプはしない、それがあなたの美学。",
    aruaru: [
      "推しが健康でいてくれることを毎日祈っている",
      "鍵アカウントで静かに叫んでいる",
      "「推しの部屋の観葉植物になりたい」と思ったことがある",
    ],
    bestMatch: "kousatsu",
    colors: ["#94a3b8", "#c4b5fd"],
  },
};

export type Choice = {
  text: string;
  type: TypeId;
};

export type Question = {
  text: string;
  choices: Choice[];
};

export const QUESTIONS: Question[] = [
  {
    text: "推しの新情報が発表された！最初にすることは？",
    choices: [
      { text: "日程を確認して、有給の算段を始める", type: "genba" },
      { text: "予約できるグッズを全部チェック", type: "saidan" },
      { text: "告知文を一文字ずつ読み込む", type: "kousatsu" },
      { text: "友達に「見て！！」と即LINE", type: "fukyou" },
    ],
  },
  {
    text: "予定のない休日、何してる？",
    choices: [
      { text: "どこかの現場へ遠征中", type: "genba" },
      { text: "推しの絵や小説を作っている", type: "sousaku" },
      { text: "過去の映像を見返して考察", type: "kousatsu" },
      { text: "布団の中で推しのSNSを眺めてにっこり", type: "mimamori" },
    ],
  },
  {
    text: "あなたの部屋はどんな感じ？",
    choices: [
      { text: "推しのグッズを飾った立派な祭壇がある", type: "saidan" },
      { text: "チケットの半券や銀テープが飾ってある", type: "genba" },
      { text: "画材や作業机が占領している", type: "sousaku" },
      { text: "一見ふつう。でもスマホの中は推しだらけ", type: "mimamori" },
    ],
  },
  {
    text: "「推しの好きなところを教えて」と言われたら？",
    choices: [
      { text: "資料つきで3時間プレゼンする", type: "fukyou" },
      { text: "「あの日のあの表情が…」と具体的に語る", type: "kousatsu" },
      { text: "言葉にできない。存在がありがたい", type: "mimamori" },
      { text: "言葉より絵や文章で表現させて", type: "sousaku" },
    ],
  },
  {
    text: "推し活費、一番多く使っているのは？",
    choices: [
      { text: "チケット代と交通費", type: "genba" },
      { text: "グッズ（同じものを複数買う）", type: "saidan" },
      { text: "人に配る布教用の円盤や本", type: "fukyou" },
      { text: "画材・印刷代・材料費", type: "sousaku" },
    ],
  },
  {
    text: "推しがSNSに意味深な一言を投稿した。どうする？",
    choices: [
      { text: "元ネタを探して考察を書く", type: "kousatsu" },
      { text: "推しの発言から創作して何かを作る", type: "sousaku" },
      { text: "意味は分からないけど元気そうでよかった", type: "mimamori" },
      { text: "すぐスクショして友達に共有", type: "fukyou" },
    ],
  },
  {
    text: "ライブやイベントで一番の楽しみは？",
    choices: [
      { text: "推しと同じ空間にいられること", type: "genba" },
      { text: "会場限定グッズ", type: "saidan" },
      { text: "セトリや演出に込められた意図", type: "kousatsu" },
      { text: "初めて連れてきた友達の反応", type: "fukyou" },
    ],
  },
  {
    text: "推し活で一番大事にしていることは？",
    choices: [
      { text: "直接、想いを届けに行くこと", type: "genba" },
      { text: "推しの世界観を身の回りに再現すること", type: "saidan" },
      { text: "推しの迷惑にならないこと", type: "mimamori" },
      { text: "自分も何かを生み出すこと", type: "sousaku" },
    ],
  },
  {
    text: "推しが表紙の雑誌の発売日！",
    choices: [
      { text: "保存用・観賞用・予備の3冊を買う", type: "saidan" },
      { text: "インタビューを熟読してメモを取る", type: "kousatsu" },
      { text: "本屋で平積みされている姿を見守る", type: "mimamori" },
      { text: "表紙を見た瞬間にラフを描き始める", type: "sousaku" },
    ],
  },
  {
    text: "あなたにとって推しとは？",
    choices: [
      { text: "会いに行くための光", type: "genba" },
      { text: "人生の教科書", type: "kousatsu" },
      { text: "世界に広めたい宝物", type: "fukyou" },
      { text: "存在してくれるだけでいい", type: "mimamori" },
    ],
  },
];

/**
 * 回答（各質問で選んだタイプ）から結果のタイプを決める。
 * 同点のときは、後の質問で選んだタイプを優先する
 * （最後のほうの回答ほど「今の気分」に近いと考えるため）。
 */
export function judge(answers: TypeId[]): TypeId {
  const scores = Object.fromEntries(TYPE_IDS.map((id) => [id, 0])) as Record<
    TypeId,
    number
  >;
  const lastPicked = { ...scores };

  answers.forEach((type, i) => {
    scores[type] += 1;
    lastPicked[type] = i;
  });

  return [...TYPE_IDS].sort(
    (a, b) => scores[b] - scores[a] || lastPicked[b] - lastPicked[a],
  )[0];
}

export function isTypeId(value: string): value is TypeId {
  return (TYPE_IDS as readonly string[]).includes(value);
}

export const SITE_NAME = "推し活タイプ診断";
export const HASHTAG = "推し活タイプ診断";
