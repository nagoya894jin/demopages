import { memo } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const stats = [
  {
    icon: 'ri-rocket-2-line',
    value: '3.2×',
    label: '納期の短縮',
    detail: '小さなチームほど、TASKS. に切り替えてから仕事を届けるスピードが3.2倍になりました。',
  },
  {
    icon: 'ri-user-follow-line',
    value: '94%',
    label: '定着率',
    detail: '新しいメンバーも、最初の1週間で完全に使いこなせます。',
  },
  {
    icon: 'ri-time-line',
    value: '週12時間',
    label: '取り戻せた時間',
    detail: '進捗会議とメール対応に使っていた時間から、週平均12時間を取り戻せます。',
  },
  {
    icon: 'ri-shield-check-line',
    value: '99.9%',
    label: '稼働率SLA',
    detail: '計画外の停止ゼロ。基幹業務にも使える安定性です。',
  },
  {
    icon: 'ri-group-line',
    value: '1,200+',
    label: '導入企業数',
    detail: '家族経営の町工場から、ソフトウェア開発会社まで、全国の中小企業で使われています。',
  },
  {
    icon: 'ri-star-smile-line',
    value: '4.9',
    label: 'ユーザー評価',
    detail: '数あるタスク管理ツールの中でも、高い評価をいただいています。',
  },
];

const FeatureStats = memo(() => {
  const headerRef = useScrollAnimation<HTMLDivElement>();
  const gridRef = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="w-full bg-white py-20 md:py-28 px-6 md:px-12">
      <div className="w-full max-w-7xl mx-auto">
        <div ref={headerRef} className="fade-up mb-14 md:mb-18">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-px bg-[#8896a4]" />
            <span className="text-xs font-medium tracking-[0.18em] text-[#8896a4] uppercase">
              数字で見るTASKS.
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] font-extrabold text-[#1c2b3a] leading-[1.15] tracking-tight max-w-xl">
              成果は、数字が語ります
            </h2>
          </div>
        </div>

        {/* Single observer on parent — CSS nth-child handles stagger */}
        <div ref={gridRef} className="stats-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 fade-up">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-[#e4eaf1] rounded-xl p-6 md:p-8 hover:border-[#c8d8e8] hover:bg-[#f4f6f9] transition-all duration-300 group"
            >
              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#eaf0f6] text-[#1c2b3a] text-xl mb-5 group-hover:bg-[#1c2b3a] group-hover:text-white transition-colors duration-300">
                <i className={stat.icon} />
              </div>
              <div className="text-3xl md:text-4xl font-extrabold text-[#1c2b3a] mb-2">{stat.value}</div>
              <div className="font-bold text-[#1c2b3a] text-base mb-2">{stat.label}</div>
              <p className="text-sm text-[#8896a4] leading-relaxed">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default FeatureStats;
