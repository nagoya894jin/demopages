export type BookingService = {
  id: string;
  title: string;
  description: string;
  basePrice: number;
  duration: string;
  icon: string;
};

export const bookingServices: BookingService[] = [
  {
    id: "standard",
    title: "スタンダード清掃",
    description: "キッチン・お風呂・リビング。ほこり取り・拭き掃除・掃除機・ゴミ回収。",
    basePrice: 14900,
    duration: "約3〜4時間",
    icon: "ri-home-smile-line",
  },
  {
    id: "deep",
    title: "ディープ清掃",
    description: "スタンダードの内容に加え、巾木・オーブン内部・冷蔵庫内部まで。",
    basePrice: 24900,
    duration: "約6〜7時間",
    icon: "ri-sparkling-2-line",
  },
  {
    id: "move",
    title: "退去清掃",
    description: "オーナー様・新入居者様向けの、空室まるごとリセット。",
    basePrice: 28900,
    duration: "約6〜8時間",
    icon: "ri-truck-line",
  },
  {
    id: "airbnb",
    title: "民泊・Airbnb清掃",
    description: "ゲスト間のリネン交換・補充・清掃をスピーディーに。",
    basePrice: 11900,
    duration: "約2〜3時間",
    icon: "ri-key-2-line",
  },
];

export const frequencyOptions = [
  { id: "once", label: "単発", discount: 0, sublabel: "通常料金" },
  { id: "monthly", label: "毎月", discount: 0.05, sublabel: "5%お得" },
  { id: "biweekly", label: "隔週", discount: 0.1, sublabel: "10%お得" },
  { id: "weekly", label: "毎週", discount: 0.15, sublabel: "15%お得・一番人気" },
] as const;

export const bedroomOptions = ["ワンルーム", "1LDK", "2LDK", "3LDK", "4LDK", "5LDK以上"];
export const bathroomOptions = ["1", "1.5", "2", "2.5", "3", "3.5以上"];

export const addOns = [
  { id: "laundry", label: "洗濯・たたみ", price: 2500, icon: "ri-shirt-line" },
  { id: "fridge", label: "冷蔵庫内部", price: 3000, icon: "ri-fridge-line" },
  { id: "oven", label: "オーブン内部", price: 3500, icon: "ri-fire-line" },
  { id: "windows", label: "室内窓", price: 4000, icon: "ri-window-line" },
  { id: "cabinets", label: "収納内部", price: 3000, icon: "ri-archive-line" },
  { id: "pets", label: "ペットの毛対策", price: 2000, icon: "ri-emotion-happy-line" },
];

export const timeSlots = [
  "8:00",
  "9:30",
  "11:00",
  "12:30",
  "14:00",
  "15:30",
  "17:00",
];

export type BookingCleaner = {
  id: string;
  name: string;
  role: string;
  rate: number;
  rating: number;
  jobs: number;
  bio: string;
  highlights: string[];
  available: string[];
  image: string;
};

export const bookingCleaners: BookingCleaner[] = [
  {
    id: "maya",
    name: "佐藤 美咲",
    role: "シニアスタッフ",
    rate: 3200,
    rating: 4.96,
    jobs: 612,
    bio: "PureNest歴6年。水あとひとつ残さないキッチン仕上げが得意です。",
    highlights: ["エコ洗剤", "ペット可", "日本語・英語"],
    available: ["8:00", "11:00", "14:00"],
    image:
      __BASE_PATH__ + "images/book-cleaner-01.jpg",
  },
  {
    id: "daniel",
    name: "田中 健太",
    role: "ディープ清掃専門",
    rate: 3600,
    rating: 4.92,
    jobs: 438,
    bio: "細部へのこだわりは人一倍。気づけばビフォーアフター写真を送ってくれます。",
    highlights: ["ディープ清掃認定", "アレルギー対応", "日本語・英語"],
    available: ["9:30", "12:30", "15:30"],
    image:
      __BASE_PATH__ + "images/book-cleaner-02.jpg",
  },
  {
    id: "aisha",
    name: "鈴木 彩花",
    role: "エコ清掃リーダー",
    rate: 3400,
    rating: 5.0,
    jobs: 521,
    bio: "植物由来の洗剤のみ使用。気づけばスパイスラックを整理整頓してくれます。",
    highlights: ["100%エコ", "植物由来", "日本語"],
    available: ["8:00", "11:00", "12:30", "17:00"],
    image:
      __BASE_PATH__ + "images/book-cleaner-03.jpg",
  },
  {
    id: "liam",
    name: "高橋 龍之介",
    role: "退去清掃のプロ",
    rate: 3000,
    rating: 4.88,
    jobs: 287,
    bio: "マンション退去の達人。脚立を自分で持ち込み、いつも早めに到着します。",
    highlights: ["退去清掃専門", "重量物OK", "日本語"],
    available: ["9:30", "14:00", "15:30", "17:00"],
    image:
      __BASE_PATH__ + "images/book-cleaner-04.jpg",
  },
  {
    id: "sofia",
    name: "伊藤 ソフィア",
    role: "ファミリー向け専門",
    rate: 3300,
    rating: 4.94,
    jobs: 489,
    bio: "子ども部屋・ペットの毛・ベタベタ汚れ。どんな汚れも平気です。",
    highlights: ["家族に優しい洗剤", "ペット可", "日本語・英語"],
    available: ["11:00", "14:00", "15:30"],
    image:
      __BASE_PATH__ + "images/book-cleaner-05.jpg",
  },
  {
    id: "jonah",
    name: "朴 ジョナ",
    role: "ワンルーム・民泊のプロ",
    rate: 3100,
    rating: 4.9,
    jobs: 356,
    bio: "速く、静かで、的確。ホストからの信頼も厚い短時間ターンオーバーの達人。",
    highlights: ["短時間仕上げ", "リネン交換", "日本語・韓国語"],
    available: ["8:00", "9:30", "12:30"],
    image:
      __BASE_PATH__ + "images/book-cleaner-06.jpg",
  },
];