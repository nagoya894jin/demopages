import { Link } from "react-router-dom";
import { useClasses } from "@/pages/classes/useClasses";
import { formatYen } from "@/pages/classes/data";

const SPANS = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
];

export default function SectionPrograms() {
  const { classes, loading } = useClasses();
  const items = classes.slice(0, 7);

  return (
    <section id="programs" className="relative bg-ink-950 py-20 md:py-28 lg:pl-16 grain overflow-hidden">
      <div className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-16">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-spray mb-3">/ 02 — クラス</div>
            <h2 className="font-display text-3xl md:text-5xl lg:text-6xl tracking-tight leading-tight text-bone max-w-3xl">
              7つのクラス。<br />
              <span className="text-stroke">7つの練習理由。</span>
            </h2>
          </div>
          <div className="flex flex-col items-start lg:items-end gap-3">
            <p className="font-mono text-sm text-bone/60 max-w-sm leading-relaxed">
              どのクラスも単発で予約できます。初回は「はじめてのボクシング」から。グローブとバンテージは無料で貸し出します。
            </p>
            <Link
              to="/classes"
              className="font-mono text-xs tracking-widest text-spray hover:text-bone underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              全クラスを見て予約する →
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 md:gap-5">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className={`border-2 border-bone/10 bg-ink-900 animate-pulse ${
                  i === 0 ? "lg:col-span-2 lg:row-span-2 min-h-[18rem]" : "lg:col-span-2 min-h-[14rem]"
                }`}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 lg:auto-rows-[17rem] gap-4 md:gap-5">
            {items.map((c, i) => (
              <Link
                key={c.id}
                to={`/classes?class=${c.slug}`}
                className={`group relative overflow-hidden border-2 border-bone/10 hover:border-spray/60 bg-ink-900 transition-colors cursor-pointer block ${SPANS[i] ?? "lg:col-span-2"}`}
              >
                <img
                  src={c.image}
                  alt={`${c.title}のクラス風景`}
                  className="absolute inset-0 w-full h-full object-cover object-top duotone-spray group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/50 to-transparent" />
                <div className="absolute inset-0 bg-spray/0 group-hover:bg-spray/15 mix-blend-multiply transition-colors duration-500" />

                <div className="absolute top-4 left-4 font-mono text-[10px] tracking-widest text-spray border border-spray px-2 py-1">
                  {c.tag}
                </div>
                <div className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center border border-bone/20 text-bone/60 group-hover:bg-spray group-hover:text-ink-950 group-hover:border-spray transition-colors">
                  <i className="ri-arrow-right-up-line" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                  <div className="font-mono text-[10px] tracking-widest text-spray mb-1">
                    {c.sub} · {formatYen(c.price)}
                  </div>
                  <h3 className="font-display text-xl md:text-3xl tracking-tight text-bone leading-tight group-hover:text-spray transition-colors">
                    {c.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-bone/70 mt-2 leading-relaxed max-w-md line-clamp-2">
                    {c.body}
                  </p>
                  <div className="flex items-center gap-2 mt-4 font-mono text-[10px] tracking-widest text-spray opacity-0 group-hover:opacity-100 transition-opacity">
                    このクラスを予約する <i className="ri-arrow-right-line" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}