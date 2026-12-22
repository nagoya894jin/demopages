import { useState, useEffect, useRef } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const testimonials = [
  {
    name: '佐藤 美咲',
    role: 'プロダクトマネージャー',
    company: '寿システム株式会社',
    avatar: __BASE_PATH__ + 'images/avatar-01.jpg',
    quote: '以前は進捗が3つのExcelファイルと大量のメールに散らばっていました。今は45名のチーム全員が、同じタイミングで同じ状況を共有できています。スプリント計画にかかる時間は半分になりました。',
    rating: 5,
    stat: '計画づくりが半分に',
  },
  {
    name: '石川 拓海',
    role: '技術マネージャー',
    company: '上野電機製作所',
    avatar: __BASE_PATH__ + 'images/avatar-02.jpg',
    quote: '小さな製造業なので、事務作業に時間をかけられません。自動化ルールがリマインドや製造と設計の引き継ぎを静かに処理してくれています。週に約8時間を取り戻せました。',
    rating: 5,
    stat: '週8時間の削減',
  },
  {
    name: '中村 結衣',
    role: '取締役',
    company: 'さくら食品株式会社',
    avatar: __BASE_PATH__ + 'images/avatar-03.jpg',
    quote: '週次レポートは以前、マネージャーが半日がかりで手作業でまとめていました。今は月曜の朝に自動で仕上がり、営業と物流の数字もようやく一致するようになりました。',
    rating: 5,
    stat: '週次報告を自動化',
  },
  {
    name: '田中 宏',
    role: '工場長',
    company: '町田精密工業',
    avatar: __BASE_PATH__ + 'images/avatar-04.jpg',
    quote: '工場ではこれまでプロジェクト管理ツールを使ったことがありませんでした。画面がシンプルなので、チームは午前中だけで使いこなせるように。新しい社員も初日から同じ流れで動けます。',
    rating: 5,
    stat: '初日から使いこなせる',
  },
  {
    name: '小林 愛子',
    role: 'プロジェクトリーダー',
    company: '日本橋ロジスティクス株式会社',
    avatar: __BASE_PATH__ + 'images/avatar-05.jpg',
    quote: '2年で12名から32名に増えましたが、配送の進捗を見失うことはありませんでした。TASKS. は私たちと一緒に段階的に成長してくれました。今となっては、これなしでチームを回す姿は想像できません。',
    rating: 5,
    stat: '32名規模に対応',
  },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-1">
    {Array.from({ length: 5 }).map((_, i) => (
      <i
        key={i}
        className={`text-sm ${i < rating ? 'ri-star-fill text-[#1c2b3a]' : 'ri-star-line text-[#c8d8e8]'}`}
      />
    ))}
  </div>
);

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const headerRef = useScrollAnimation<HTMLDivElement>();
  const bodyRef = useScrollAnimation<HTMLDivElement>({ rootMargin: '0px 0px -60px 0px' });
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = (idx: number) => {
    if (animating || idx === activeIndex) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveIndex(idx);
      setAnimating(false);
    }, 300);
  };

  const resetAuto = () => {
    if (autoRef.current) clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
  };

  useEffect(() => {
    resetAuto();
    return () => { if (autoRef.current) clearInterval(autoRef.current); };
  }, []);

  const active = testimonials[activeIndex];
  const visibleCards = [
    testimonials[(activeIndex - 1 + testimonials.length) % testimonials.length],
    active,
    testimonials[(activeIndex + 1) % testimonials.length],
  ];

  return (
    <section className="w-full bg-[#eaf0f6] py-20 md:py-32 px-6 md:px-12 relative overflow-hidden">
      {/* subtle grid bg */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(#c8d8e8 1px, transparent 1px), linear-gradient(90deg, #c8d8e8 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,transparent_30%,#eaf0f6_100%)]" />

      <div className="relative w-full">
        {/* Header */}
        <div ref={headerRef} className="fade-up mb-16 md:mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#1c2b3a]" />
            <span className="text-xs font-mono font-semibold tracking-[0.2em] text-[#5a7a96] uppercase">
              お客様の声
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="text-4xl md:text-6xl font-black text-[#1c2b3a] leading-[1.05]">
              使っているチームの、<br />リアルな声。
            </h2>
            <div className="flex items-center gap-6 lg:pb-2">
              <div className="text-right">
                <div className="text-3xl font-black font-mono text-[#1c2b3a]">1,200+</div>
                <div className="text-xs text-[#8aafc8]">社の中小企業が導入</div>
              </div>
              <div className="w-px h-10 bg-[#c8d8e8]" />
              <div className="text-right">
                <div className="text-3xl font-black font-mono text-[#1c2b3a]">4.9★</div>
                <div className="text-xs text-[#8aafc8]">平均評価</div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel */}
        <div ref={bodyRef} className="fade-up">
          {/* Cards row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {visibleCards.map((t, pos) => {
              const isCenter = pos === 1;
              return (
                <div
                  key={`${t.name}-${pos}`}
                  onClick={() => {
                    if (pos === 0) { goTo((activeIndex - 1 + testimonials.length) % testimonials.length); resetAuto(); }
                    if (pos === 2) { goTo((activeIndex + 1) % testimonials.length); resetAuto(); }
                  }}
                  className={`relative rounded-2xl border p-6 flex flex-col gap-5 transition-all duration-500 ${
                    isCenter
                      ? 'bg-[#1c2b3a] border-[#1c2b3a] scale-[1.02] cursor-default'
                      : 'bg-white/50 border-[#c8d8e8] opacity-60 hover:opacity-80 cursor-pointer scale-[0.97]'
                  } ${animating ? 'opacity-0 scale-95' : ''}`}
                  style={{ transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)' }}
                >
                  {/* dot pattern on active */}
                  {isCenter && (
                    <div
                      className="absolute inset-0 rounded-2xl opacity-10 pointer-events-none"
                      style={{
                        backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                      }}
                    />
                  )}

                  {/* Quote mark */}
                  <div className={`text-5xl font-black leading-none select-none ${isCenter ? 'text-white/20' : 'text-[#c8d8e8]'}`}>
                    &ldquo;
                  </div>

                  {/* Quote text */}
                  <blockquote className={`text-sm leading-relaxed flex-1 ${isCenter ? 'text-white/80' : 'text-[#5a7a96]'}`}>
                    {t.quote}
                  </blockquote>

                  {/* Stat badge */}
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold w-fit ${
                    isCenter ? 'bg-white/15 text-white' : 'bg-[#eaf0f6] text-[#5a7a96]'
                  }`}>
                    <i className="ri-bar-chart-2-line text-xs" />
                    {t.stat}
                  </div>

                  {/* Divider */}
                  <div className={`w-full h-px ${isCenter ? 'bg-white/15' : 'bg-[#c8d8e8]'}`} />

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border-2 border-white/20">
                      <img src={t.avatar} alt={t.name} className="w-full h-full object-cover object-top" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className={`text-sm font-bold truncate ${isCenter ? 'text-white' : 'text-[#1c2b3a]'}`}>
                        {t.name}
                      </div>
                      <div className={`text-xs truncate ${isCenter ? 'text-white/50' : 'text-[#8aafc8]'}`}>
                        {t.role} · {t.company}
                      </div>
                    </div>
                    <StarRating rating={t.rating} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => { goTo(i); resetAuto(); }}
                  className={`rounded-full transition-all duration-500 cursor-pointer ${
                    activeIndex === i
                      ? 'w-8 h-2 bg-[#1c2b3a]'
                      : 'w-2 h-2 bg-[#c8d8e8] hover:bg-[#8aafc8]'
                  }`}
                />
              ))}
            </div>

            {/* Prev / Next */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => { goTo((activeIndex - 1 + testimonials.length) % testimonials.length); resetAuto(); }}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-[#c8d8e8] bg-white/60 text-[#1c2b3a] hover:bg-[#1c2b3a] hover:text-white hover:border-[#1c2b3a] transition-all duration-300 cursor-pointer"
              >
                <i className="ri-arrow-left-line text-sm" />
              </button>
              <button
                type="button"
                onClick={() => { goTo((activeIndex + 1) % testimonials.length); resetAuto(); }}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-[#c8d8e8] bg-white/60 text-[#1c2b3a] hover:bg-[#1c2b3a] hover:text-white hover:border-[#1c2b3a] transition-all duration-300 cursor-pointer"
              >
                <i className="ri-arrow-right-line text-sm" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;