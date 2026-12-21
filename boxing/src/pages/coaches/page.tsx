import { Link } from "react-router-dom";
import TopBar from "@/pages/home/components/TopBar";
import SideRail from "@/pages/home/components/SideRail";
import Footer from "@/pages/home/components/Footer";
import { useCoaches } from "./useCoaches";

export default function CoachesPage() {
  const { coaches, loading, error } = useCoaches();

  const totalYears = coaches.reduce((sum, c) => sum + (c.years || 0), 0);

  return (
    <main className="relative bg-ink-950 text-bone min-h-screen">
      <SideRail />
      <TopBar />

      {/* HERO */}
      <section className="relative lg:pl-16 pt-28 md:pt-32 pb-16 md:pb-20 overflow-hidden grain">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              `url(${__BASE_PATH__}images/jpbox-coachhero-303.jpg)`,
            backgroundSize: "cover",
            backgroundPosition: "top",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/85 via-ink-950/70 to-ink-950" />

        <div className="relative px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
          <div className="font-mono text-[11px] tracking-[0.3em] text-spray mb-4">
            / コーチ紹介 — RUSTRIOT ボクシング
          </div>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[1.1] text-bone max-w-5xl">
            壁に名前を書いてきた<br />
            人たちが、<br />
            <span className="text-spray italic">あなたのフォームを見る。</span>
          </h1>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mt-10">
            <p className="font-sans text-base text-bone/70 max-w-xl leading-relaxed">
              渋谷と神保町のフロアを回すコーチ陣。元プロ、アマチュアのタイトルホルダー、体育大出身、そして教員免許を持つキッズ担当まで。
            </p>
            <div className="flex items-center gap-6 font-mono text-[11px] tracking-widest">
              <div className="text-acid">{coaches.length} 名のコーチ</div>
              <div className="text-bone/50">経験年数 合計 {totalYears} 年</div>
            </div>
          </div>
        </div>
      </section>

      {/* GRID */}
      <section className="relative lg:pl-16 py-16 md:py-20">
        <div className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="border-2 border-bone/10 bg-ink-900 animate-pulse">
                  <div className="aspect-[3/4] bg-bone/5" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 w-1/2 bg-bone/10" />
                    <div className="h-3 w-2/3 bg-bone/10" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="font-mono text-sm text-spray-400 py-10 text-center border-2 border-dashed border-bone/10">
              コーチ情報を読み込めませんでした。{error}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
              {coaches.map((c, i) => (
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
                    <div className="absolute top-3 left-3 w-8 h-8 flex items-center justify-center border border-bone/20 text-bone/70 group-hover:bg-spray group-hover:text-ink-950 group-hover:border-spray transition-colors">
                      <i className="ri-arrow-right-up-line" />
                    </div>
                    {c.hometown && (
                      <div className="absolute bottom-3 left-3 font-mono text-[10px] tracking-widest text-bone/80 bg-ink-950/60 border border-bone/20 px-2 py-1">
                        {c.hometown}
                      </div>
                    )}
                  </div>
                  <div className="p-5 border-t-2 border-bone/10">
                    <h3 className="font-display text-lg tracking-tight text-bone leading-none group-hover:text-spray transition-colors">
                      {c.name}
                    </h3>
                    <div className="font-mono text-[10px] tracking-widest text-spray mt-2">{c.spec}</div>
                    <div className="flex items-center justify-between mt-3 gap-2">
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

      <Footer />
    </main>
  );
}