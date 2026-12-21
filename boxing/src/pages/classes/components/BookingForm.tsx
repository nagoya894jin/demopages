import { useState } from "react";
import type { ClassItem, ClassSession } from "../data";
import { formatYen } from "../data";

type Props = {
  cls: ClassItem;
  session: ClassSession | null;
};

const EXPERIENCE = ["はじめて", "経験あり（1年未満）", "経験あり（1年以上）", "試合に出たい"];

export default function BookingForm({ cls, session }: Props) {
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!session) {
      setStatus("err");
      setMsg("先に日程を選んでください。");
      return;
    }
    if (session.spots_left <= 0) {
      setStatus("err");
      setMsg("この枠は満席になりました。別の日程をお選びください。");
      return;
    }

    const form = e.currentTarget;
    const fd = new FormData(form);
    const fullName = String(fd.get("full_name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const notes = String(fd.get("notes") || "").trim();

    if (!fullName) {
      setStatus("err");
      setMsg("お名前を入力してください。");
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("err");
      setMsg("メールアドレスの形式をご確認ください。");
      return;
    }
    if (notes.length > 500) {
      setStatus("err");
      setMsg("ご要望は500文字以内でお書きください。");
      return;
    }

    // デモのため、入力内容はどこにも送信・保存しない。
    setStatus("ok");
    setMsg("デモサイトのため、実際の予約は行われません。入力内容はどこにも送信されていません。");
    form.reset();
  };

  return (
    <form
      id="rustriot-class-booking"
      onSubmit={onSubmit}
      className="box-border w-full bg-ink-900 text-bone p-6 md:p-7 border-2 border-bone/10"
    >
      <div className="flex items-center justify-between mb-5">
        <span className="font-display text-lg tracking-tight text-spray">この枠を予約する</span>
        <span className="font-mono text-[10px] tracking-widest text-bone/40">FORM // 037</span>
      </div>

      {/* 選択内容 */}
      <div className="bg-ink-950 border-2 border-spray/40 px-4 py-3 mb-5">
        <div className="font-mono text-[10px] tracking-widest text-spray mb-1">/ 選択中の内容</div>
        <div className="font-display text-base tracking-tight text-bone leading-tight">{cls.title}</div>
        {session ? (
          <div className="font-sans text-xs text-bone/70 mt-2 leading-relaxed">
            {session.date_label} · {session.time_label} · {session.duration}
            <br />
            担当：{session.coach} · {formatYen(cls.price)}
          </div>
        ) : (
          <div className="font-sans text-xs text-bone/50 mt-2">上で日程を選ぶと、ここに内容が出ます。</div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <label className="block min-w-0">
          <span className="font-mono text-[10px] tracking-widest text-bone/60">お名前</span>
          <input
            type="text"
            name="full_name"
            required
            maxLength={80}
            placeholder="山田 太郎"
            className="box-border mt-2 w-full min-w-0 bg-ink-950 border-2 border-bone/10 focus:border-spray outline-none text-bone text-sm px-4 py-3 placeholder:text-bone/30 transition-colors"
          />
        </label>
        <label className="block min-w-0">
          <span className="font-mono text-[10px] tracking-widest text-bone/60">電話番号</span>
          <input
            type="tel"
            name="phone"
            maxLength={40}
            placeholder="090-1234-5678"
            className="box-border mt-2 w-full min-w-0 bg-ink-950 border-2 border-bone/10 focus:border-spray outline-none text-bone text-sm px-4 py-3 placeholder:text-bone/30 transition-colors"
          />
        </label>
      </div>

      <label className="block mb-4 min-w-0">
        <span className="font-mono text-[10px] tracking-widest text-bone/60">メールアドレス</span>
        <input
          type="email"
          name="email"
          required
          maxLength={120}
          placeholder="you@example.jp"
          className="box-border mt-2 w-full min-w-0 bg-ink-950 border-2 border-bone/10 focus:border-spray outline-none text-bone text-sm px-4 py-3 placeholder:text-bone/30 transition-colors"
        />
      </label>

      <label className="block mb-4 min-w-0">
        <span className="font-mono text-[10px] tracking-widest text-bone/60">ボクシング経験</span>
        <div className="relative mt-2">
          <select
            name="experience"
            defaultValue={EXPERIENCE[0]}
            className="box-border w-full min-w-0 bg-ink-950 border-2 border-bone/10 focus:border-spray outline-none text-bone text-sm px-4 py-3 pr-10 appearance-none cursor-pointer transition-colors"
          >
            {EXPERIENCE.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <i className="ri-arrow-down-s-line absolute right-3 top-1/2 -translate-y-1/2 text-bone/60 pointer-events-none" />
        </div>
      </label>

      <label className="block mb-4 min-w-0">
        <span className="font-mono text-[10px] tracking-widest text-bone/60">ご要望・既往歴（500文字まで）</span>
        <textarea
          name="notes"
          maxLength={500}
          rows={3}
          placeholder="右肩に不安があります。初めてなので基本からお願いします。"
          className="box-border mt-2 w-full min-w-0 bg-ink-950 border-2 border-bone/10 focus:border-spray outline-none text-bone text-sm px-4 py-3 placeholder:text-bone/30 resize-none transition-colors"
        />
      </label>

      <label className="flex items-start gap-3 mb-6 cursor-pointer">
        <input
          type="checkbox"
          name="guest_pass"
          className="mt-1 w-4 h-4 accent-spray cursor-pointer shrink-0"
        />
        <span className="font-sans text-xs text-bone/70 leading-relaxed">
          友人を1名まで無料で招待する（1予約につき1枚）
        </span>
      </label>

      <button
        type="submit"
        disabled={!session}
        className="box-border w-full bg-spray text-ink-950 font-display text-sm tracking-wider px-6 py-4 border-2 border-spray hover:bg-bone hover:border-bone transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
      >
        {!session
          ? "先に日程を選んでください"
          : `${session.date_label} ${session.time_label} を予約`}
        {session && <i className="ri-arrow-right-up-line" />}
      </button>

      {status !== "idle" && (
        <div
          role="status"
          className={`mt-4 font-mono text-xs leading-relaxed ${status === "ok" ? "text-acid" : "text-spray-400"}`}
        >
          {msg}
        </div>
      )}

      <p className="mt-4 font-sans text-[11px] text-bone/40 leading-relaxed">
        料金は当日スタジオでお支払いください（現金・カード・交通系IC対応）。開始4時間前までキャンセル無料です。
      </p>
    </form>
  );
}