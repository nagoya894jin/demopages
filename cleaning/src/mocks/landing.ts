export const services = [
  {
    id: "standard",
    title: "スタンダード清掃",
    blurb: "毎週・隔週の日常清掃で、どの部屋もすっきり心地よく。",
    image:
      __BASE_PATH__ + "images/service-standard-01.jpg",
    icon: "ri-home-smile-line",
  },
  {
    id: "deep",
    title: "ディープ清掃",
    blurb: "見落としがちな隅々までリセットする、とことん丁寧な仕上げ。",
    image:
      __BASE_PATH__ + "images/service-deep-02.jpg",
    icon: "ri-sparkling-2-line",
  },
  {
    id: "move",
    title: "退去清掃",
    blurb: "新しい入居者・オーナー様へ、きれいな状態で引き渡し。",
    image:
      __BASE_PATH__ + "images/service-moveout-03.jpg",
    icon: "ri-truck-line",
  },
  {
    id: "airbnb",
    title: "民泊・Airbnb清掃",
    blurb: "高評価を大切にする民泊ホストのための、スピーディーで確実な清掃。",
    image:
      __BASE_PATH__ + "images/service-airbnb-04.jpg",
    icon: "ri-key-2-line",
  },
] as const;

export const howItWorksSteps = [
  {
    number: "01",
    title: "お住まいのことを教えてください",
    blurb: "ご住所・広さ・気になるお部屋を入力するだけ。",
  },
  {
    number: "02",
    title: "ご都合の良い日を選ぶ",
    blurb: "当日でも週末でも、定期でも。好きな時間帯を選べます。",
  },
  {
    number: "03",
    title: "清掃スタッフを選ぶ",
    blurb: "本人確認済みのプロフィール・時給・レビューを見てから確定。",
  },
  {
    number: "04",
    title: "あとはお任せ",
    blurb: "スタッフが時間どおりに伺い、作業完了後にお支払いいただけます。",
  },
];

export const stats = [
  { value: "12,400+", label: "清掃実績" },
  { value: "4.9", label: "平均評価" },
  { value: "320+", label: "審査済みスタッフ" },
  { value: "98%", label: "リピート率" },
];

export const pricingPlans = [
  {
    name: "ライト",
    price: "¥8,900",
    cadence: "1回あたり",
    features: [
      "清掃時間 最大2時間",
      "キッチン・お風呂・リビング",
      "環境に優しい洗剤を使用",
      "平日午前の枠が対象",
    ],
    cta: "ライトを予約",
    featured: false,
    image:
      __BASE_PATH__ + "images/price-tidy-01c.jpg",
  },
  {
    name: "スタンダード",
    price: "¥14,900",
    cadence: "1回あたり",
    features: [
      "清掃時間 最大4時間",
      "全室のほこり取り・拭き掃除・掃除機",
      "環境に優しい洗剤を使用",
      "毎日いつでも予約可能",
      "日程変更が無料",
    ],
    cta: "スタンダードを予約",
    featured: true,
    image:
      __BASE_PATH__ + "images/price-standard-02c.jpg",
  },
  {
    name: "ディープ",
    price: "¥24,900",
    cadence: "1回あたり",
    features: [
      "清掃時間 最大7時間",
      "オーブン・冷蔵庫・収納内部",
      "窓枠・巾木まで",
      "スタッフ2名で対応",
      "優先予約枠あり",
    ],
    cta: "ディープを予約",
    featured: false,
    image:
      __BASE_PATH__ + "images/price-deep-03d.jpg",
  },
];

export const cleaners = [
  {
    id: "1",
    name: "佐藤 美咲",
    role: "シニアスタッフ・6年目",
    rate: "¥3,200/時",
    rating: 4.96,
    jobs: 612,
    image:
      __BASE_PATH__ + "images/cleaner-01.jpg",
  },
  {
    id: "2",
    name: "田中 健太",
    role: "ディープ清掃専門・4年目",
    rate: "¥3,600/時",
    rating: 4.92,
    jobs: 438,
    image:
      __BASE_PATH__ + "images/cleaner-02.jpg",
  },
  {
    id: "3",
    name: "鈴木 彩花",
    role: "エコ清掃リーダー・5年目",
    rate: "¥3,400/時",
    rating: 5.0,
    jobs: 521,
    image:
      __BASE_PATH__ + "images/cleaner-03.jpg",
  },
  {
    id: "4",
    name: "高橋 龍之介",
    role: "退去清掃スペシャリスト・3年目",
    rate: "¥3,000/時",
    rating: 4.88,
    jobs: 287,
    image:
      __BASE_PATH__ + "images/cleaner-04.jpg",
  },
];

export const testimonials = [
  {
    quote:
      "帰宅すると、陽だまりのように明るくなった部屋とカウンターの小さなオリーブの枝。まるで小さな旅から戻ってきたような気分でした。",
    name: "山本 恵理子",
    location: "渋谷区・毎週ご利用",
    avatar:
      __BASE_PATH__ + "images/test-avatar-01b.jpg",
    portrait:
      __BASE_PATH__ + "images/test-portrait-01b.jpg",
  },
  {
    quote:
      "予約はわずか90秒。田中さんは3時間で仕上げてくれました。送っていただいたビフォーアフターの写真は冷蔵庫に貼ってあります。",
    name: "小林 誠",
    location: "港区・毎月ご利用",
    avatar:
      __BASE_PATH__ + "images/test-avatar-02b.jpg",
    portrait:
      __BASE_PATH__ + "images/test-portrait-02b.jpg",
  },
  {
    quote:
      "民泊を3軒運営していて、清掃はすべてPureNestにお任せ。8か月間、5つ星が途切れていません。本当に助かっています。",
    name: "石井 彩",
    location: "新宿区・民泊ホスト",
    avatar:
      __BASE_PATH__ + "images/test-avatar-03b.jpg",
    portrait:
      __BASE_PATH__ + "images/test-portrait-03b.jpg",
  },
];

export const faqs = [
  {
    q: "スタンダード清掃には何が含まれますか？",
    a: "キッチンの作業台、お風呂・トイレ、ほこり取り、床掃除、ゴミの回収、ベッドメイキングが含まれます。洗濯物のたたみやオーブン・冷蔵庫・窓の清掃はご予約時に追加できます。",
  },
  {
    q: "清掃スタッフは身元審査と保険に加入していますか？",
    a: "はい。PureNestの全スタッフは、身元調査・本人確認・対面での技術審査に合格しています。すべての作業に2億円の賠償責任保険を付帯しています。",
  },
  {
    q: "仕上がりに満足できなかった場合は？",
    a: "すべてのご訪問に24時間の「Pure保証」をお付けしています。万が一の際は、翌日にスタッフを再派遣して無料で対応いたします。",
  },
  {
    q: "毎回同じスタッフにお願いできますか？",
    a: "もちろんです。相性の良いスタッフが見つかったら、定期的なご予約の担当として固定できます。",
  },
  {
    q: "支払い方法は？",
    a: "ご予約時にカードを登録いただき、清掃完了後にのみ請求いたします。チップや定期割引も自動で適用されます。",
  },
  {
    q: "清掃用具は持ってきてもらえますか？",
    a: "はい。環境認証済みの洗剤、マイクロファイバークロス、モップ、HEPAフィルターの掃除機を用意しています。ご自身の用具をご希望の場合は、ご予約時の備考欄にお書きください。",
  },
];

export const navLinks = [
  { label: "サービス", href: "#services" },
  { label: "ご利用の流れ", href: "#how-it-works" },
  { label: "料金", href: "#pricing" },
  { label: "清掃員", href: "#cleaners" },
  { label: "よくある質問", href: "#faq" },
];