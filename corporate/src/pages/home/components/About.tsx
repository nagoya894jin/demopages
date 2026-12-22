import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const stats = [
  { value: '98%', label: '顧客満足度' },
  { value: '3.2×', label: '納期の短縮' },
  { value: '1,200+', label: '導入企業数' },
  { value: '99.9%', label: '稼働率SLA' },
];

const About = () => {
  const leftRef = useScrollAnimation<HTMLDivElement>({ rootMargin: '0px 0px -60px 0px' });
  const rightRef = useScrollAnimation<HTMLDivElement>({ rootMargin: '0px 0px -60px 0px' });

  return (
    <section id="about" className="w-full bg-[#eaf0f6] overflow-hidden">
      <div className="w-full flex flex-col lg:flex-row min-h-[640px]">

        {/* ── Left: full-bleed image ── */}
        <div
          ref={leftRef}
          className="w-full lg:w-[52%] relative overflow-hidden slide-left"
          style={{ minHeight: '420px' }}
        >
          <img
            src={__BASE_PATH__ + "images/about-hero-img-001.jpg"}
            alt="Japanese small business team collaborating in a Tokyo office"
            className="w-full h-full object-cover object-center"
            style={{ minHeight: '420px' }}
          />

          {/* Floating stat badge */}
          <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-sm rounded-2xl px-5 py-4 flex items-center gap-4">
            <div className="w-10 h-10 flex items-center justify-center bg-[#1c2b3a] rounded-xl">
              <i className="ri-team-line text-white text-lg"></i>
            </div>
            <div>
              <p className="font-black text-gray-900 text-xl leading-none">1,200+</p>
              <p className="text-xs text-gray-500 mt-0.5">社の中小企業がTASKS.を利用中</p>
            </div>
          </div>
        </div>

        {/* ── Right: text content ── */}
        <div
          ref={rightRef}
          className="w-full lg:w-[48%] flex flex-col justify-center px-10 md:px-16 py-16 lg:py-20 slide-right relative overflow-hidden"
        >
          {/* Grid texture */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.02]"
            style={{
              backgroundImage:
                'linear-gradient(#1c2b3a 1px, transparent 1px), linear-gradient(90deg, #1c2b3a 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          {/* Corner dot accent top-right */}
          <div
            className="absolute top-0 right-0 w-32 h-32 pointer-events-none opacity-25"
            style={{
              backgroundImage: 'radial-gradient(circle, #1c2b3a 1.5px, transparent 1.5px)',
              backgroundSize: '16px 16px',
            }}
          />
          {/* Corner dot accent bottom-left */}
          <div
            className="absolute bottom-0 left-0 w-24 h-24 pointer-events-none opacity-20"
            style={{
              backgroundImage: 'radial-gradient(circle, #1c2b3a 1.5px, transparent 1.5px)',
              backgroundSize: '16px 16px',
            }}
          />
          {/* Label */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#1c2b3a]" />
            <span className="text-xs font-bold tracking-widest text-[#1c2b3a]/60 uppercase">
              TASKS.について
            </span>
          </div>

          {/* Heading */}
          <h2 className="font-black text-4xl md:text-5xl text-gray-900 leading-tight mb-6">
            散らかった仕事を、<br />整った流れに。
          </h2>

          {/* Body */}
          <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-md">
            TASKS. は、ある小さな不満から生まれました。ツールが多すぎて、肝心の仕事に集中できない。そこで私たちは、タスクも締め切りもメンバーの動きも、すべてが一つにつながるワークスペースをつくりました。散らばった表計算も、引き継ぎ漏れもありません。残るのは、整った仕事の流れだけです。
          </p>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4 mb-10">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-white rounded-xl px-5 py-4 flex flex-col gap-1"
              >
                <span className="font-black text-2xl text-gray-900 leading-none">{s.value}</span>
                <span className="text-xs text-gray-400 font-medium">{s.label}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <button className="flex items-center gap-3 text-sm font-bold text-gray-900 hover:gap-5 transition-all duration-200 cursor-pointer whitespace-nowrap group w-fit">
            私たちについて
            <span className="w-8 h-8 flex items-center justify-center rounded-full border-2 border-gray-900 group-hover:bg-gray-900 group-hover:text-white transition-all">
              <i className="ri-arrow-right-line text-sm"></i>
            </span>
          </button>
        </div>

      </div>
    </section>
  );
};

export default About;
