import { Link, useParams } from "react-router-dom";
import TopBar from "@/pages/home/components/TopBar";
import SideRail from "@/pages/home/components/SideRail";
import Footer from "@/pages/home/components/Footer";
import { useCoach, useCoaches } from "./useCoaches";

export default function CoachDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { coach, loading, error } = useCoach(slug);
  const { coaches } = useCoaches();

  const otherCoaches = coaches.filter((c) => c.slug !== slug).slice(0, 3);

  return (
    <main className="relative bg-ink-950 text-bone min-h-screen">
      <SideRail />
      <TopBar />

      {loading && (
        <section className="relative lg:pl-16 pt-32 pb-20">
          <div className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-pulse">
              <div className="lg:col-span-5 aspect-[3/4] bg-bone/5" />
              <div className="lg:col-span-7 space-y-4">
                <div className="h-12 w-3/4 bg-bone/10" />
                <div className="h-4 w-1/3 bg-bone/10" />
                <div className="h-3 w-full bg-bone/5" />
                <div className="h-3 w-5/6 bg-bone/5" />
              </div>
            </div>
          </div>
        </section>
      )}

      {!loading && (error || !coach) && (
        <section className="relative lg:pl-16 pt-32 pb-20">
          <div className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto text-center">
            <div className="font-mono text-[11px] tracking-[0.3em] text-spray mb-4">/ 404</div>
            <h1 className="font-display text-3xl md:text-5xl tracking-tight leading-tight text-bone">
              そのコーチは見つかりませんでした。
            </h1>
            <p className="font-mono text-sm text-bone/60 mt-6">{error || "コーチ一覧からお探しください。"}</p>
            <Link
              to="/coaches"
              className="inline-flex items-center gap-2 mt-8 bg-spray text-ink-950 font-display text-sm tracking-wider px-5 py-3 border-2 border-spray hover:bg-bone hover:border-bone transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-arrow-left-line" /> コーチ一覧に戻る
            </Link>
          </div>
        </section>
      )}

      {!loading && coach && (
        <>
          {/* HERO PORTRAIT + INFO */}
          <section className="relative lg:pl-16 pt-24 md:pt-28 pb-16 md:pb-20 overflow-hidden">
            <div className="absolute inset-0 grain pointer-events-none" />
            <div className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
              <div className="mb-8">
                <Link
                  to="/coaches"
                  className="font-mono text-[11px] tracking-[0.3em] text-spray hover:text-bone cursor-pointer inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <i className="ri-arrow-left-line" /> コーチ一覧
                </Link>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Portrait */}
                <div className="lg:col-span-5 relative">
                  <div className="relative aspect-[3/4] overflow-hidden border-2 border-bone/10 bg-ink-900">
                    <img
                      src={coach.image}
                      alt={`${coach.name}（${coach.role}）のポートレート`}
                      className="w-full h-full object-cover object-top duotone-spray"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
                    <div className="absolute top-4 right-4 font-mono text-[10px] tracking-widest text-spray border border-spray px-2 py-1 bg-ink-950/60">
                      コーチ紹介
                    </div>
                  </div>
                  {coach.hometown && (
                    <div className="hidden lg:block absolute -bottom-3 -right-3 bg-spray text-ink-950 font-display tracking-tight text-base px-4 py-2 border-2 border-ink-950">
                      {coach.hometown}
                    </div>
                  )}
                </div>

                {/* Header info */}
                <div className="lg:col-span-7">
                  <div className="font-mono text-[11px] tracking-[0.3em] text-spray mb-3">
                    / {coach.role}
                  </div>
                  <h1 className="font-display text-4xl md:text-6xl tracking-tight leading-[1.1] text-bone">
                    {coach.name}
                  </h1>
                  <div className="font-mono text-sm text-bone/60 mt-4">{coach.handle}</div>

                  {coach.philosophy && (
                    <blockquote className="border-l-4 border-spray pl-5 mt-8">
                      <p className="font-display text-xl md:text-2xl tracking-tight text-bone italic leading-relaxed">
                        「{coach.philosophy}」
                      </p>
                    </blockquote>
                  )}

                  {coach.bio && (
                    <p className="font-sans text-base text-bone/75 mt-6 leading-relaxed max-w-xl">
                      {coach.bio}
                    </p>
                  )}

                  {/* Stats row */}
                  <div className="grid grid-cols-3 border-2 border-bone/10 mt-8">
                    <div className="p-4 border-r border-bone/10">
                      <div className="font-mono text-[10px] tracking-widest text-bone/40">専門</div>
                      <div className="font-display text-sm md:text-base text-spray tracking-tight mt-1">{coach.spec}</div>
                    </div>
                    <div className="p-4 border-r border-bone/10">
                      <div className="font-mono text-[10px] tracking-widest text-bone/40">経験年数</div>
                      <div className="font-display text-base text-bone tracking-tight mt-1">{coach.years}年</div>
                    </div>
                    <div className="p-4">
                      <div className="font-mono text-[10px] tracking-widest text-bone/40">看板クラス</div>
                      <div className="font-display text-sm md:text-base text-bone tracking-tight mt-1">
                        {coach.signature_class || "—"}
                      </div>
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-wrap items-center gap-3 mt-8">
                    <Link
                      to="/classes"
                      className="inline-flex items-center gap-2 bg-spray text-ink-950 font-display text-sm tracking-wider px-5 py-3 border-2 border-spray hover:bg-bone hover:border-bone transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {coach.name.split(" ")[0]}のクラスを予約 <i className="ri-arrow-right-up-line" />
                    </Link>
                    {coach.handle && (
                      <a
                        href="#"
                        rel="nofollow"
                        className="inline-flex items-center gap-2 bg-transparent text-bone font-mono text-xs tracking-widest px-5 py-3 border-2 border-bone/30 hover:border-spray hover:text-spray transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <i className="ri-instagram-line text-base" /> {coach.handle}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CERTIFICATIONS + DETAIL STRIP */}
          <section className="relative lg:pl-16 py-16 md:py-20 bg-ink-900 border-y-2 border-bone/10">
            <div className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10">
                <div>
                  <div className="font-mono text-[11px] tracking-[0.3em] text-spray mb-3">
                    / 資格・実績
                  </div>
                  <h2 className="font-display text-2xl md:text-4xl tracking-tight leading-tight text-bone">
                    壁に飾ってある<br />
                    <span className="text-stroke">紙の数々。</span>
                  </h2>
                </div>
                <div className="lg:col-span-2">
                  {coach.certifications.length === 0 ? (
                    <div className="font-mono text-sm text-bone/40">登録されている資格はありません。</div>
                  ) : (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-bone/10 border-2 border-bone/10">
                      {coach.certifications.map((cert) => (
                        <li key={cert} className="bg-ink-950 p-5 flex items-start gap-3">
                          <i className="ri-medal-2-line text-spray text-xl mt-0.5" />
                          <div>
                            <div className="font-sans text-sm md:text-base text-bone leading-relaxed">
                              {cert}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* OTHER COACHES */}
          <section className="relative lg:pl-16 py-16 md:py-20">
            <div className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
              <div className="flex items-end justify-between mb-8 md:mb-10">
                <div>
                  <div className="font-mono text-[11px] tracking-[0.3em] text-spray mb-2">
                    / ほかのコーチ
                  </div>
                  <h2 className="font-display text-2xl md:text-4xl tracking-tight leading-tight text-bone">
                    壁の別の名前。
                  </h2>
                </div>
                <Link
                  to="/coaches"
                  className="font-mono text-xs tracking-widest text-bone/70 hover:text-spray underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  一覧を見る →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                {otherCoaches.map((c) => (
                  <Link
                    to={`/coaches/${c.slug}`}
                    key={c.id}
                    className="group relative border-2 border-bone/10 hover:border-spray/60 overflow-hidden bg-ink-900 transition-colors cursor-pointer block"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <img
                        src={c.image}
                        alt={`${c.name}（${c.role}）のポートレート`}
                        className="w-full h-full object-cover object-top duotone-spray group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/30 to-transparent" />
                    </div>
                    <div className="p-5 border-t-2 border-bone/10">
                      <h3 className="font-display text-lg tracking-tight text-bone leading-none group-hover:text-spray transition-colors">
                        {c.name}
                      </h3>
                      <div className="font-mono text-[10px] tracking-widest text-spray mt-2">{c.spec}</div>
                      <div className="font-sans text-xs text-bone/60 mt-2">{c.role}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <Footer />
    </main>
  );
}