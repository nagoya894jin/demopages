import type { ClassItem, ClassSession } from "./data";

/**
 * デモ用に保存した内容。元のサイトはデータベースから読み込んでいたが、
 * デモではどこにも接続せず、ここに書かれた内容を表示する。
 */
const img = (name: string) => `${__BASE_PATH__}images/${name}.jpg`;

const DAYS = ["月", "火", "水", "木", "金", "土", "日"];

/** 今週の月曜日から offset 日後を「12/21」の形で返す。 */
const dateInWeek = (offset: number) => {
  const d = new Date();
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + offset);
  return `${d.getMonth() + 1}/${d.getDate()}`;
};

export const weekLabel = () => `${dateInWeek(0)}(月) - ${dateInWeek(6)}(日)`;

const dateLabel = (day: string) => {
  const i = DAYS.indexOf(day);
  return i < 0 ? `${dateInWeek(0)} - ${dateInWeek(6)}` : `${dateInWeek(i)}(${day})`;
};

const SESSIONS: Omit<ClassSession, "date_label">[] = [
  {"id": 8, "class_id": 4, "day": "月", "time_label": "07:00 - 08:00", "duration": "60分", "coach": "藤井 彩", "capacity": 16, "spots_left": 9, "sort_order": 1},
  {"id": 1, "class_id": 1, "day": "月", "time_label": "19:00 - 20:00", "duration": "60分", "coach": "佐藤 健太", "capacity": 12, "spots_left": 5, "sort_order": 1},
  {"id": 15, "class_id": 7, "day": "毎日", "time_label": "10:00 - 22:00", "duration": "120分", "coach": "フリー", "capacity": 30, "spots_left": 12, "sort_order": 1},
  {"id": 11, "class_id": 5, "day": "水", "time_label": "17:00 - 17:50", "duration": "50分", "coach": "山本 大地", "capacity": 10, "spots_left": 4, "sort_order": 1},
  {"id": 6, "class_id": 3, "day": "金", "time_label": "20:00 - 21:30", "duration": "90分", "coach": "高橋 隼人", "capacity": 8, "spots_left": 4, "sort_order": 1},
  {"id": 13, "class_id": 6, "day": "火", "time_label": "11:00 - 12:00", "duration": "60分", "coach": "小林 美咲", "capacity": 8, "spots_left": 3, "sort_order": 1},
  {"id": 4, "class_id": 2, "day": "火", "time_label": "19:30 - 20:45", "duration": "75分", "coach": "森川 凌", "capacity": 10, "spots_left": 3, "sort_order": 1},
  {"id": 16, "class_id": 7, "day": "毎日", "time_label": "20:00 - 22:00", "duration": "120分", "coach": "フリー", "capacity": 30, "spots_left": 20, "sort_order": 2},
  {"id": 2, "class_id": 1, "day": "水", "time_label": "10:30 - 11:30", "duration": "60分", "coach": "石井 蓮", "capacity": 12, "spots_left": 8, "sort_order": 2},
  {"id": 5, "class_id": 2, "day": "木", "time_label": "20:00 - 21:15", "duration": "75分", "coach": "森川 凌", "capacity": 10, "spots_left": 1, "sort_order": 2},
  {"id": 7, "class_id": 3, "day": "日", "time_label": "11:00 - 12:30", "duration": "90分", "coach": "高橋 隼人", "capacity": 8, "spots_left": 0, "sort_order": 2},
  {"id": 9, "class_id": 4, "day": "水", "time_label": "19:00 - 20:00", "duration": "60分", "coach": "藤井 彩", "capacity": 16, "spots_left": 6, "sort_order": 2},
  {"id": 12, "class_id": 5, "day": "土", "time_label": "10:30 - 11:20", "duration": "50分", "coach": "山本 大地", "capacity": 10, "spots_left": 7, "sort_order": 2},
  {"id": 14, "class_id": 6, "day": "木", "time_label": "19:00 - 20:00", "duration": "60分", "coach": "中村 楓", "capacity": 8, "spots_left": 5, "sort_order": 2},
  {"id": 10, "class_id": 4, "day": "土", "time_label": "09:00 - 10:00", "duration": "60分", "coach": "小林 美咲", "capacity": 16, "spots_left": 11, "sort_order": 3},
  {"id": 3, "class_id": 1, "day": "土", "time_label": "14:00 - 15:00", "duration": "60分", "coach": "佐藤 健太", "capacity": 12, "spots_left": 2, "sort_order": 3},
];

const CLASSES: Omit<ClassItem, "sessions">[] = [
  {"id": 1, "slug": "first-boxing", "tag": "A1", "title": "はじめてのボクシング", "sub": "グローブの巻き方から基本のジャブまで", "body": "初回体験クラス。バンテージの巻き方、構え、ジャブとストレートの基本を60分で。運動経験ゼロでも大丈夫。グローブとバンテージは無料レンタルできます。", "category": "BEGINNER", "level": "初級", "intensity": 2, "duration": "60分", "price": 2200, "sort_order": 1, "image": img("jpbox-beginner-101")},
  {"id": 2, "slug": "mitt-work", "tag": "A2", "title": "ミット打ち", "sub": "ミットを叩いてフォームを固める", "body": "コーチのミットを叩きながら、重心移動とパンチの軌道を矯正します。1ラウンド3分を6セット。手を止めずに打ち続ける体力も同時に鍛えます。", "category": "TECHNIQUE", "level": "初中級", "intensity": 3, "duration": "75分", "price": 2800, "sort_order": 2, "image": img("jpbox-mitt-102")},
  {"id": 3, "slug": "sparring", "tag": "A3", "title": "スパーリング", "sub": "ヘッドギア着用・実戦形式", "body": "公認ジム同士のスパーリング枠。ヘッドギアとマウスピースは必須です。見学のみの参加も可能。初回はコーチの許可が必要です。", "category": "SPARRING", "level": "中上級", "intensity": 5, "duration": "90分", "price": 3300, "sort_order": 3, "image": img("jpbox-sparring-103")},
  {"id": 4, "slug": "fitness-boxing", "tag": "A4", "title": "フィットネスボクシング", "sub": "打たないボクシングフィットネス", "body": "シャドーボクシング、縄跳び、サーキットを45分。スパーリングは一切なし。仕事帰りに汗を流したい人向けの高強度クラスです。", "category": "FITNESS", "level": "初級", "intensity": 3, "duration": "60分", "price": 2000, "sort_order": 4, "image": img("jpbox-fitness-104")},
  {"id": 5, "slug": "kids-boxing", "tag": "A5", "title": "キッズボクシング", "sub": "小学生対象・礼儀と体力づくり", "body": "小学1年生から6年生まで。挨拶と礼、集中力を軸に、ミット打ちと鬼ごっこで思いきり体を動かします。保護者の見学は自由です。", "category": "KIDS", "level": "小学生", "intensity": 2, "duration": "50分", "price": 1500, "sort_order": 5, "image": img("jpbox-kids-105")},
  {"id": 6, "slug": "womens-boxing", "tag": "A6", "title": "女性限定ボクシング", "sub": "女性コーチによる少人数レッスン", "body": "女性コーチが担当する少人数クラス。ミット打ちを中心に、体幹と肩まわりを整えます。着替えスペースとパウダールームあり。", "category": "WOMENS", "level": "初級", "intensity": 3, "duration": "60分", "price": 2500, "sort_order": 6, "image": img("jpbox-womens-106")},
  {"id": 7, "slug": "open-gym", "tag": "A7", "title": "オープンジム", "sub": "リング・サンドバッグ使い放題", "body": "コーチの指導なしで自由に使える枠。リング1面、サンドバッグ5台、シャドースペース、ウエイトエリア。1枠2時間、出入り自由です。", "category": "OPEN", "level": "全レベル", "intensity": 2, "duration": "120分", "price": 1100, "sort_order": 7, "image": img("jpbox-opengym-107")},
];

export const demoClasses: ClassItem[] = CLASSES.map((c) => ({
  ...c,
  sessions: SESSIONS.filter((s) => s.class_id === c.id).map((s) => ({ ...s, date_label: dateLabel(s.day) })),
}));
