export type ClassSession = {
  id: number;
  class_id: number;
  day: string;
  date_label: string;
  time_label: string;
  duration: string;
  coach: string;
  capacity: number;
  spots_left: number;
  sort_order: number;
};

export type ClassItem = {
  id: number;
  slug: string;
  tag: string;
  title: string;
  sub: string;
  body: string;
  intensity: number;
  level: string;
  duration: string;
  price: number;
  image: string;
  category: string;
  sort_order: number;
  sessions: ClassSession[];
};

export function formatYen(price: number) {
  if (!price || price <= 0) return "無料";
  return `¥${price.toLocaleString("ja-JP")}`;
}

export const CATEGORIES = [
  { id: "ALL", label: "すべて" },
  { id: "BEGINNER", label: "はじめて" },
  { id: "TECHNIQUE", label: "テクニック" },
  { id: "SPARRING", label: "スパーリング" },
  { id: "FITNESS", label: "フィットネス" },
  { id: "KIDS", label: "キッズ" },
  { id: "WOMENS", label: "女性限定" },
  { id: "OPEN", label: "オープンジム" },
] as const;