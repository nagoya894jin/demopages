const TAGS = [
  "JBC公認ジム",
  "東京・渋谷 / 神保町",
  "キッズからプロ志望まで",
  "手ぶらOK・グローブ無料貸出",
  "朝6:30 開館",
  "女性コーチ在籍",
  "初回体験 0円",
  "完全予約制",
];

const METRICS = [
  { k: "94%", v: "3ヶ月継続率" },
  { k: "480+", v: "在籍会員数" },
  { k: "12", v: "所属コーチ・トレーナー" },
  { k: "6:30", v: "朝の開館時間" },
];

export default function SectionProof() {
  return (
    <section id="proof" className="relative bg-bone text-ink-950 py-20 md:py-28 lg:pl-16 overflow-hidden">
      {/* Scrolling streetwear-tag marquee */}
      <div className="overflow-hidden border-y-2 border-ink-950 py-4 -mt-20 mb-20 bg-ink-950 text-bone">
        <div className="flex gap-12 animate-scrollX whitespace-nowrap">
          {[...TAGS, ...TAGS].map((t, i) => (
            <span key={i} className="font-display text-lg md:text-xl tracking-tight flex items-center gap-12">
              {t}
              <i className="ri-asterisk text-spray" />
            </span>
          ))}
        </div>
      </div>

      <div className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-14">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-spray mb-3">/ 01 — 実績</div>
            <h2 className="font-display text-3xl md:text-5xl tracking-tight leading-tight max-w-xl">
              通い続けた人が、<br />いちばん<span className="italic text-spray">強くなる。</span>
            </h2>
          </div>
          <p className="font-mono text-sm text-ink-950/70 max-w-sm leading-relaxed">
            過去12ヶ月の入会データ、退会理由の聞き取り、そして少し正直すぎる会員アンケートから出した数字です。
          </p>
        </div>

        {/* Metric grid — bento style, asymmetric weight */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 border-2 border-ink-950">
          {METRICS.map((m, i) => (
            <div
              key={m.k}
              className={`p-6 md:p-8 ${i !== 0 ? "border-l-2 border-ink-950 -ml-0.5" : ""} ${
                i < 2 ? "border-b-2 lg:border-b-0 border-ink-950" : ""
              } relative group cursor-default`}
            >
              <div className="font-display text-4xl md:text-6xl tracking-tight leading-none">
                {m.k}
              </div>
              <div className="font-mono text-[11px] tracking-widest text-ink-950/60 mt-3">{m.v}</div>
              <i className="ri-sparkling-line absolute top-4 right-4 text-spray opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}