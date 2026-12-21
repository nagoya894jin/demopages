import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import TopBar from "@/pages/home/components/TopBar";
import SideRail from "@/pages/home/components/SideRail";
import Footer from "@/pages/home/components/Footer";
import { CATEGORIES, formatYen } from "./data";
import ClassCard from "./components/ClassCard";
import SessionPicker from "./components/SessionPicker";
import BookingForm from "./components/BookingForm";
import { useClasses } from "./useClasses";
import { weekLabel } from "./demoData";

export default function ClassesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { classes, loading, error } = useClasses();

  const [category, setCategory] = useState<(typeof CATEGORIES)[number]["id"]>("ALL");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [selectedSessionId, setSelectedSessionId] = useState<number | null>(null);

  const bookingRef = useRef<HTMLDivElement | null>(null);

  // Pick active class once data loads
  useEffect(() => {
    if (!classes.length) return;
    const wantedSlug = searchParams.get("class");
    const match = wantedSlug ? classes.find((c) => c.slug === wantedSlug) : null;
    setActiveSlug((current) => current ?? (match ? match.slug : classes[0].slug));
  }, [classes, searchParams]);

  const visibleClasses = useMemo(() => {
    if (category === "ALL") return classes;
    return classes.filter((c) => c.category === category);
  }, [category, classes]);

  const activeClass = useMemo(
    () => classes.find((c) => c.slug === activeSlug) ?? classes[0] ?? null,
    [activeSlug, classes],
  );

  // Reset session when class changes
  useEffect(() => {
    setSelectedSessionId(null);
  }, [activeSlug]);

  // Sync URL query string
  useEffect(() => {
    if (!activeSlug) return;
    const current = searchParams.get("class");
    if (current !== activeSlug) {
      const next = new URLSearchParams(searchParams);
      next.set("class", activeSlug);
      setSearchParams(next, { replace: true });
    }
  }, [activeSlug, searchParams, setSearchParams]);

  const handleSelectClass = (slug: string) => {
    setActiveSlug(slug);
    if (bookingRef.current) {
      const top = bookingRef.current.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const selectedSession =
    activeClass?.sessions.find((s) => s.id === selectedSessionId) || null;
  const totalOpen = classes.reduce(
    (sum, c) => sum + c.sessions.reduce((s, ss) => s + ss.spots_left, 0),
    0,
  );

  return (
    <main className="relative bg-ink-950 text-bone min-h-screen">
      <SideRail />
      <TopBar />

      {/* HERO STRIP */}
      <section className="relative lg:pl-16 pt-28 md:pt-32 pb-16 md:pb-20 overflow-hidden grain">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              `url(${__BASE_PATH__}images/jpbox-classhero-302.jpg)`,
            backgroundSize: "cover",
            backgroundPosition: "top",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/85 via-ink-950/70 to-ink-950" />

        <div className="relative px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
          <div className="font-mono text-[11px] tracking-[0.3em] text-spray mb-4">
            / クラス &amp; 予約 — {weekLabel()}
          </div>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[1.1] text-bone max-w-5xl">
            クラスを選んで、<br />
            時間を選んで、<br />
            <span className="text-spray italic">自分の名を書く。</span>
          </h1>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mt-10">
            <p className="font-sans text-base text-bone/70 max-w-xl leading-relaxed">
              どのクラスも50〜120分。入会不要の都度払いです。初めての方は「はじめてのボクシング」からどうぞ。グローブとバンテージは無料でお貸しします。
            </p>
            <div className="flex items-center gap-6 font-mono text-[11px] tracking-widest">
              <div className="flex items-center gap-2 text-acid">
                <span className="w-2 h-2 rounded-full bg-acid animate-pulse" />
                残り {totalOpen} 枠
              </div>
              <div className="text-bone/50">{classes.length} クラス</div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY FILTER */}
      <section className="relative lg:pl-16 border-y-2 border-bone/10 bg-ink-900">
        <div className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto py-5 flex items-center gap-2 md:gap-3 overflow-x-auto">
          <span className="font-mono text-[10px] tracking-widest text-bone/40 mr-2 shrink-0">/ 絞り込み</span>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className={`shrink-0 font-mono text-[11px] tracking-widest px-3 py-2 border-2 transition-colors cursor-pointer whitespace-nowrap ${
                category === c.id
                  ? "bg-spray text-ink-950 border-spray"
                  : "bg-transparent text-bone/60 border-bone/15 hover:border-spray hover:text-spray"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </section>

      {/* CLASS GRID */}
      <section className="relative lg:pl-16 py-16 md:py-20">
        <div className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-8 md:mb-10">
            <div>
              <div className="font-mono text-[11px] tracking-[0.3em] text-spray mb-2">/ 01 — クラスを選ぶ</div>
              <h2 className="font-display text-2xl md:text-4xl tracking-tight leading-tight text-bone">
                今週のラインナップ。
              </h2>
            </div>
            <div className="hidden md:block font-mono text-xs text-bone/40">
              カードを押すとこの週の日程が出ます。
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="border-2 border-bone/10 bg-ink-900 animate-pulse">
                  <div className="aspect-[16/10] bg-bone/5" />
                  <div className="p-5 space-y-3">
                    <div className="h-6 w-2/3 bg-bone/10" />
                    <div className="h-3 w-1/3 bg-bone/10" />
                    <div className="h-3 w-full bg-bone/5" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="font-mono text-sm text-spray-400 py-10 text-center border-2 border-dashed border-bone/10">
              スケジュールを読み込めませんでした。{error}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {visibleClasses.map((cls) => (
                <ClassCard
                  key={cls.slug}
                  cls={cls}
                  active={cls.slug === activeSlug}
                  onSelect={handleSelectClass}
                />
              ))}
              {visibleClasses.length === 0 && (
                <div className="col-span-full font-mono text-sm text-bone/50 py-10 text-center border-2 border-dashed border-bone/10">
                  このカテゴリのクラスは今週ありません。別の絞り込みをどうぞ。
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* SESSION + BOOKING */}
      <section id="booking" ref={bookingRef} className="relative lg:pl-16 py-16 md:py-20 bg-ink-900 border-y-2 border-bone/10">
        <div className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
          {activeClass ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="font-mono text-[11px] tracking-[0.3em] text-spray mb-2">
                    / 02 — 日程を選ぶ
                  </div>
                  <h2 className="font-display text-2xl md:text-4xl tracking-tight leading-tight text-bone">
                    {activeClass.title}
                  </h2>
                  <p className="font-sans text-sm text-bone/60 mt-3 max-w-2xl leading-relaxed">{activeClass.body}</p>
                </div>

                {/* Stats strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 border-2 border-bone/10">
                  <div className="p-4 border-r border-bone/10">
                    <div className="font-mono text-[10px] tracking-widest text-bone/40">レベル</div>
                    <div className="font-display text-base text-spray tracking-tight mt-1">{activeClass.level}</div>
                  </div>
                  <div className="p-4 sm:border-r border-bone/10">
                    <div className="font-mono text-[10px] tracking-widest text-bone/40">時間</div>
                    <div className="font-display text-base text-bone tracking-tight mt-1">{activeClass.duration}</div>
                  </div>
                  <div className="p-4 border-r border-bone/10 border-t sm:border-t-0">
                    <div className="font-mono text-[10px] tracking-widest text-bone/40">都度払い</div>
                    <div className="font-display text-base text-bone tracking-tight mt-1">
                      {formatYen(activeClass.price)}
                    </div>
                  </div>
                  <div className="p-4 border-t sm:border-t-0">
                    <div className="font-mono text-[10px] tracking-widest text-bone/40">強度</div>
                    <div className="flex items-center gap-1 mt-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={`block w-2 h-3 ${i < activeClass.intensity ? "bg-spray" : "bg-bone/20"}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <SessionPicker
                  cls={activeClass}
                  selectedSessionId={selectedSessionId}
                  onPickSession={setSelectedSessionId}
                />
              </div>

              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-24">
                  <BookingForm cls={activeClass} session={selectedSession} />
                </div>
              </div>
            </div>
          ) : (
            <div className="font-mono text-sm text-bone/50 py-10 text-center">
              {loading ? "スケジュールを読み込んでいます…" : "クラスがありません。"}
            </div>
          )}
        </div>
      </section>

      {/* FAQ STRIP */}
      <section className="relative lg:pl-16 py-16 md:py-20">
        <div className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10">
            <div>
              <div className="font-mono text-[11px] tracking-[0.3em] text-spray mb-2">/ 03 — よくある質問</div>
              <h2 className="font-display text-2xl md:text-4xl tracking-tight leading-tight text-bone">
                来て、<br />
                <span className="text-stroke">打って、帰る。</span>
              </h2>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-px bg-bone/10 border-2 border-bone/10">
              {[
                {
                  q: "入会しないと予約できませんか？",
                  a: "いいえ、入会しなくても予約できます。どのクラスも都度払いです。会員の方は優先枠と、会員限定の夜間開放が使えます。",
                },
                {
                  q: "まったくの初心者ですが大丈夫？",
                  a: "クラスの半分は初級者向けです。予約時の備考に「初めて」と書いていただければ、コーチが個別にフォームを見ます。",
                },
                {
                  q: "持ち物は何が必要ですか？",
                  a: "運動できる服と室内シューズだけ。グローブ、バンテージ、縄跳び、タオルは無料で貸し出します。",
                },
                {
                  q: "キャンセルはできますか？",
                  a: "開始4時間前までは無料でキャンセルできます。それ以降は枠が確定し、料金が発生します。",
                },
              ].map((f) => (
                <div key={f.q} className="bg-ink-950 p-6">
                  <h4 className="font-display text-base md:text-lg tracking-tight text-bone leading-snug">
                    <a href="#booking" className="hover:text-spray cursor-pointer">{f.q}</a>
                  </h4>
                  <p className="font-sans text-sm text-bone/60 mt-3 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}