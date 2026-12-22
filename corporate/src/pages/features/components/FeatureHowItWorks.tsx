import { memo } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const steps = [
  {
    num: '01',
    badge: '5分で開始',
    title: 'ワークスペースをつくる',
    desc: 'プロジェクトを作成し、メンバーを招待し、既存のタスクを数分で取り込めます。専門知識は不要です。',
    img: __BASE_PATH__ + 'images/features-step1-collab-2026.jpg',
    imgAlt: 'Japanese colleagues setting up a project workspace on a laptop',
  },
  {
    num: '02',
    badge: 'ボードで可視化',
    title: '計画して割り当てる',
    desc: 'ロードマップを描き、作業を期間ごとに分けて、期限と担当者をはっきり決められます。',
    img: __BASE_PATH__ + 'images/features-step2-collab-2026.jpg',
    imgAlt: 'Japanese team planning tasks on a whiteboard in a small Tokyo office',
  },
  {
    num: '03',
    badge: 'リアルタイムに把握',
    title: '進めて、届ける',
    desc: '進み具合を見守り、遅れのサインを早めに捉えて、すべての納期を守れます。',
    img: __BASE_PATH__ + 'images/features-step3-collab-2026.jpg',
    imgAlt: 'Japanese team reviewing progress and delivery results on a large screen',
  },
];

const FeatureHowItWorks = memo(() => {
  const headerRef = useScrollAnimation<HTMLDivElement>();
  const gridRef = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="w-full bg-[#eaf0f6] py-14 md:py-20 px-6 md:px-12">
      <div className="w-full max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="fade-up mb-10 md:mb-14">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-px bg-[#8896a4]" />
            <span className="text-xs font-medium tracking-[0.18em] text-[#8896a4] uppercase">
              はじめかた
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] font-extrabold text-[#1c2b3a] leading-[1.15] tracking-tight max-w-xl">
              最初のタスクから納品まで、3つのステップ
            </h2>
          </div>
        </div>

        {/* Steps with images */}
        <div ref={gridRef} className="fade-up grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {steps.map((step) => (
            <div key={step.num} className="flex flex-col items-center text-center">
              {/* Image card with step badge */}
              <div className="relative mb-6 w-full">
                <div className="w-full rounded-xl overflow-hidden border border-[#e4eaf1] bg-white shadow-sm aspect-[16/10]">
                  <img
                    src={step.img}
                    alt={step.imgAlt}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                    width="600"
                    height="380"
                  />
                </div>
                {/* Overlapping step badge */}
                <div className="absolute -top-2.5 -right-2.5">
                  <div className="w-7 h-7 rounded-full bg-[#1c2b3a] flex items-center justify-center border-2 border-[#eaf0f6]">
                    <span className="text-[10px] font-bold text-white">{step.num}</span>
                  </div>
                </div>
              </div>

              {/* Pill badge */}
              <span className="text-[10px] font-semibold tracking-wider uppercase text-[#6b7b8d] px-3 py-0.5 rounded-full border border-[#d1d9e2] bg-white mb-3">
                {step.badge}
              </span>

              {/* Title */}
              <h3 className="text-base font-bold text-[#1c2b3a] mb-2">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#8896a4] leading-relaxed max-w-xs">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default FeatureHowItWorks;
