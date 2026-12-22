import { useScrollReveal } from '@/hooks/useScrollReveal';
import WaveDivider from './WaveDivider';
import SideDecorations from '@/components/feature/SideDecorations';

export default function WorkstyleBanner() {
  const ref = useScrollReveal<HTMLElement>(0.15, 100);

  return (
    <div className="relative bg-[#f2f3f5]">
      {/* Wave Top: #f2f3f5 → #00205B */}
      <WaveDivider type="wave3-top" fillColor="#00205B" bgColor="#f2f3f5" />

      <section
        id="workstyle"
        ref={ref}
        className="relative overflow-hidden cursor-pointer group"
        style={{ background: '#00205B' }}
        onClick={() => {}}
        aria-label="研修制度・福利厚生"
      >
        {/* 両サイド装飾円 — ネイビー背景なので白円 */}
        <SideDecorations variant="white" pattern={1} />
        <div className="absolute inset-y-0 right-0 w-full pointer-events-none">
          <img
            src={__BASE_PATH__ + "images/workstyle-banner-1.jpg"}
            alt=""
            className="absolute right-0 top-0 h-full w-auto max-w-none object-cover object-right transition-transform duration-700 group-hover:scale-105"
            style={{ minWidth: '60%', opacity: 0.4 }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to right, rgba(0,32,91,1) 0%, rgba(0,32,91,0.92) 30%, rgba(0,32,91,0.60) 55%, rgba(0,32,91,0.25) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1160px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
          <div className="flex flex-col gap-7">
            <h2
              className="js-in-view"
              style={{
                fontFamily: 'Noto Sans JP, sans-serif',
                fontSize: 'clamp(22px, 2.2vw + 10px, 32px)',
                fontWeight: 700,
                color: '#ffffff',
                letterSpacing: '0.06em',
                lineHeight: 1.5,
              }}
            >
              研修制度・福利厚生
            </h2>

            <div className="js-in-view">
              <a
                href="#workstyle"
                className="c-link-btn c-link-btn-light"
                onClick={(e) => e.preventDefault()}
              >
                <span>VIEW MORE</span>
                <span className="btn-arrow w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-right-line" style={{ fontSize: '12px' }}></i>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Wave Bottom: #00205B → #f2f3f5 */}
      <WaveDivider type="wave1-bottom" fillColor="#00205B" bgColor="#f2f3f5" />
    </div>
  );
}