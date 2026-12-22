import { useScrollReveal } from '@/hooks/useScrollReveal';
import SideDecorations from '@/components/feature/SideDecorations';

export default function AboutSection() {
  const ref = useScrollReveal<HTMLElement>(0.12, 150);

  return (
    <section
      id="about"
      ref={ref}
      className="p-sec-about relative overflow-hidden bg-[#f2f3f5]"
      style={{ paddingTop: '80px', paddingBottom: '80px' }}
    >
      {/* 両サイド装飾円 */}
      <SideDecorations variant="navy" pattern={0} />

      {/* l-container */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* 左右分割レイアウト（参考サイトと同じ） */}
        <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-16">

          {/* Left: h2 + text + VIEW MORE — 背景で円を隠す */}
          <div className="flex-shrink-0 w-full lg:w-[380px] lg:pt-4 bg-[#f2f3f5] relative z-10 py-4 px-4 -ml-4 rounded-lg">
            <h2
              className="js-in-view mb-6"
              style={{
                fontFamily: "'Noto Sans JP', sans-serif",
                fontSize: 'clamp(26px, 2.2vw + 16px, 40px)',
                fontWeight: 700,
                lineHeight: 1.3,
                letterSpacing: '0.05em',
                color: '#00205B',
              }}
            >
              私たちについて
            </h2>

            <p
              className="js-in-view mb-8"
              style={{
                fontFamily: "'Noto Sans JP', sans-serif",
                fontSize: 'clamp(16px, 0.8vw + 12px, 20px)',
                fontWeight: 400,
                lineHeight: 1.9,
                letterSpacing: '0.03em',
                color: '#555555',
              }}
            >
              ナギノ機械工業は、1962年の創業以来、エンジン部品や変速機など、クルマを動かす部品をつくり続けてきました。独立系の部品メーカーとして、国内外のお客様のものづくりを支えています。
            </p>

            <div className="js-in-view">
              <a
                href="#about"
                className="inline-flex items-center gap-2 group"
                onClick={(e) => e.preventDefault()}
              >
                <span
                  style={{
                    fontFamily: "'Noto Sans JP', sans-serif",
                    fontSize: '14px',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    color: '#00205B',
                  }}
                >
                  VIEW MORE
                </span>
                <span className="w-6 h-6 flex items-center justify-center rounded-full bg-[#00205B] text-white transition-transform group-hover:translate-x-1">
                  <i className="ri-arrow-right-line" style={{ fontSize: '12px' }} />
                </span>
              </a>
            </div>
          </div>

          {/* Right: photo — 大きく、右に広げる */}
          <div className="flex-1 w-full min-w-0 js-in-view lg:-mr-[calc((100vw-1200px)/2)]">
            <div
              className="relative w-full overflow-hidden"
              style={{ aspectRatio: '1326/778', borderRadius: '12px' }}
            >
              <img
                src={__BASE_PATH__ + "images/fx-about.jpg"}
                alt="私たちについて"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}