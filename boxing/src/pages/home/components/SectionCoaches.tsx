import { Link } from "react-router-dom";
import { useCoaches } from "@/pages/coaches/useCoaches";

export default function SectionCoaches() {
  const { coaches, loading } = useCoaches();
  const visible = coaches.slice(0, 4);

  return (
    <section id="coaches" className="relative bg-ink-950 py-20 md:py-28 lg:pl-16 overflow-hidden">
      <div className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-spray mb-3">/ 04 — コーチ</div>
            <h2 className="font-display text-3xl md:text-5xl lg:text-6xl tracking-tight leading-tight text-bone max-w-3xl">
              壁に名前を<br />
              <span className="text-stroke-spray">書いてきた人たち。</span>
            </h2>
          </div>
          <Link
            to="/coaches"
            className="font-mono text-xs tracking-widest text-bone/70 hover:text-spray underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            コーチ一覧を見る（{coaches.length || 8}名）→
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className={`border-2 border-bone/10 bg-ink-900 animate-pulse ${i % 2 === 1 ? "lg:translate-y-8" : ""}`}>
                <div className="aspect-[3/4] bg-bone/5" />
                <div className="p-5 space-y-3">
                  <div className="h-5 w-1/2 bg-bone/10" />
                  <div className="h-3 w-2/3 bg-bone/10" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {visible.map((c, i) => (
              <Link
                to={`/coaches/${c.slug}`}
                key={c.id}
                className={`group relative border-2 border-bone/10 hover:border-spray/60 overflow-hidden bg-ink-900 transition-colors cursor-pointer block ${
                  i % 2 === 1 ? "lg:translate-y-8" : ""
                }`}
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={c.image}
                    alt={`${c.name}（${c.role}）のポートレート`}
                    className="w-full h-full object-cover object-top duotone-spray group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/30 to-transparent" />
                  <div className="absolute top-3 right-3 font-mono text-[10px] tracking-widest text-spray border border-spray px-2 py-0.5 bg-ink-950/60">
                    0{i + 1}
                  </div>
                </div>
                <div className="p-5 border-t-2 border-bone/10">
                  <h3 className="font-display text-xl tracking-tight text-bone leading-none group-hover:text-spray transition-colors">
                    {c.name}
                  </h3>
                  <div className="font-mono text-[10px] tracking-widest text-spray mt-2">{c.spec}</div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="font-sans text-xs text-bone/60">{c.role}</span>
                    <span className="font-mono text-[10px] text-bone/40">{c.handle}</span>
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