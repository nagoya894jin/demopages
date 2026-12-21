import { useState } from "react";

const CLASS_OPTIONS = [
  "はじめてのボクシング",
  "ミット打ち",
  "スパーリング",
  "フィットネスボクシング",
  "キッズボクシング",
  "女性限定ボクシング",
  "オープンジム",
  "まだ決めていない",
];

export default function SectionJoin() {
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    const email = String(fd.get("email") || "").trim();
    const name = String(fd.get("name") || "").trim();
    const message = String(fd.get("message") || "").trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("err");
      setMsg("メールアドレスの形式をご確認ください。");
      return;
    }
    if (!name) {
      setStatus("err");
      setMsg("お名前を入力してください。");
      return;
    }
    if (message.length > 500) {
      setStatus("err");
      setMsg("ご質問は500文字以内でお書きください。");
      return;
    }

    // デモのため、入力内容はどこにも送信しない。
    setStatus("ok");
    setMsg("デモサイトのため、実際の申し込みは行われません。入力内容はどこにも送信されていません。");
    form.reset();
  };

  return (
    <section id="join" className="relative bg-ink-950 lg:pl-16 overflow-hidden">
      {/* High-contrast spray CTA band */}
      <div className="relative bg-spray text-ink-950 py-20 md:py-28 grain">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-10 left-0 right-0 font-display text-[14vw] tracking-tight text-ink-950/10 whitespace-nowrap leading-none">
            入会 · 入会 · 入会 · 入会 · 入会
          </div>
        </div>

        <div className="relative px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-ink-950/70 mb-4">/ 05 — 入会</div>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[1.1]">
              2週間、<br />
              言い訳なし。<br />
              <span className="italic text-bone">初回体験は無料。</span>
            </h2>
            <p className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-ink-950/80">
              メールアドレスとお名前、やってみたいクラスを書いて送ってください。今週の体験枠と持ち物リストを折り返しご案内します。手ぶらで大丈夫です。
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs tracking-widest text-ink-950/70">
              <div className="flex items-center gap-2"><i className="ri-checkbox-circle-line text-base" /> 入会金0円</div>
              <div className="flex items-center gap-2"><i className="ri-checkbox-circle-line text-base" /> グローブ無料貸出</div>
              <div className="flex items-center gap-2"><i className="ri-checkbox-circle-line text-base" /> 初日にコーチが付き添い</div>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
              <div className="bg-ink-950 text-bone p-5 border-2 border-ink-950">
                <div className="font-mono text-[10px] tracking-widest text-spray mb-1">渋谷スタジオ</div>
                <p className="font-sans text-sm leading-relaxed text-bone/70">
                  〒000-0000 東京都渋谷区〇〇1-2-3 B1<br />
                  6:30 - 23:00 / 日曜定休
                </p>
              </div>
              <div className="bg-ink-950 text-bone p-5 border-2 border-ink-950">
                <div className="font-mono text-[10px] tracking-widest text-spray mb-1">神保町スタジオ</div>
                <p className="font-sans text-sm leading-relaxed text-bone/70">
                  〒000-0000 東京都千代田区〇〇1-2-3 2F<br />
                  10:00 - 22:00 / 年中無休
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 w-full min-w-0">
            <form
              id="join-the-riot"
              onSubmit={onSubmit}
              className="box-border w-full bg-ink-950 text-bone p-6 md:p-8 border-2 border-ink-950 mt-6"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-display text-lg tracking-tight text-spray">体験を申し込む</span>
                <span className="font-mono text-[10px] tracking-widest text-bone/50">FORM // 026</span>
              </div>

              <label className="block mb-4 min-w-0">
                <span className="font-mono text-[10px] tracking-widest text-bone/60">メールアドレス</span>
                <input
                  type="email"
                  name="email"
                  required
                  maxLength={120}
                  placeholder="you@example.jp"
                  className="box-border mt-2 w-full min-w-0 bg-ink-900 border-2 border-bone/10 focus:border-spray outline-none text-bone text-sm px-4 py-3 placeholder:text-bone/30 transition-colors"
                />
              </label>

              <label className="block mb-4 min-w-0">
                <span className="font-mono text-[10px] tracking-widest text-bone/60">お名前</span>
                <input
                  type="text"
                  name="name"
                  required
                  maxLength={60}
                  placeholder="山田 太郎"
                  className="box-border mt-2 w-full min-w-0 bg-ink-900 border-2 border-bone/10 focus:border-spray outline-none text-bone text-sm px-4 py-3 placeholder:text-bone/30 transition-colors"
                />
              </label>

              <label className="block mb-4 min-w-0">
                <span className="font-mono text-[10px] tracking-widest text-bone/60">希望クラス</span>
                <div className="relative mt-2">
                  <select
                    name="class"
                    defaultValue={CLASS_OPTIONS[0]}
                    className="box-border w-full min-w-0 bg-ink-900 border-2 border-bone/10 focus:border-spray outline-none text-bone text-sm px-4 py-3 pr-10 appearance-none cursor-pointer transition-colors"
                  >
                    {CLASS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  <i className="ri-arrow-down-s-line absolute right-3 top-1/2 -translate-y-1/2 text-bone/60 pointer-events-none" />
                </div>
              </label>

              <label className="block mb-6 min-w-0">
                <span className="font-mono text-[10px] tracking-widest text-bone/60">ご質問・目標（500文字まで）</span>
                <textarea
                  name="message"
                  maxLength={500}
                  rows={3}
                  placeholder="週2回、仕事帰りに通いたいです。"
                  className="box-border mt-2 w-full min-w-0 bg-ink-900 border-2 border-bone/10 focus:border-spray outline-none text-bone text-sm px-4 py-3 placeholder:text-bone/30 resize-none transition-colors"
                />
              </label>

              <button
                type="submit"
                className="box-border w-full bg-spray text-ink-950 font-display text-sm tracking-wider px-6 py-4 border-2 border-spray hover:bg-bone hover:border-bone transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60 inline-flex items-center justify-center gap-2"
              >
                体験を予約する
                <i className="ri-arrow-right-up-line" />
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
                送信いただいた内容は体験のご案内にのみ使用します。しつこい営業メールは送りません。
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}