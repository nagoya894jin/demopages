import { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import WaveDivider from './WaveDivider';
import SideDecorations from '@/components/feature/SideDecorations';

const deptLinkMap: Record<string, string> = {
  '生産技術': 'production',
  '工機': 'equipment',
  '総務人事': 'hr',
  '経理': 'accounting',
  '調達': 'procurement',
  '品質統括': 'quality',
  '生産管理': 'production-control',
  'コーポレートマネジメント': 'corporate',
};

const photos = [
  {
    src: __BASE_PATH__ + 'images/fx-dept-production.jpg',
    label: '生産技術',
  },
  {
    src: __BASE_PATH__ + 'images/fx-dept-equipment.jpg',
    label: '工機',
  },
  {
    src: __BASE_PATH__ + 'images/fx-dept-hr.jpg',
    label: '総務人事',
  },
  {
    src: __BASE_PATH__ + 'images/fx-dept-procurement.jpg',
    label: '調達',
  },
  {
    src: __BASE_PATH__ + 'images/fx-dept-accounting.jpg',
    label: '経理',
  },
  {
    src: __BASE_PATH__ + 'images/voice-p6-v3.jpg',
    label: '品質統括',
  },
  {
    src: __BASE_PATH__ + 'images/fx-dept-control.jpg',
    label: '生産管理',
  },
  {
    src: __BASE_PATH__ + 'images/fx-dept-corporate.jpg',
    label: 'コーポレートマネジメント',
  },
];

const marqueePhotos = [...photos, ...photos];

export default function VoiceSection() {
  const navigate = useNavigate();
  const navyRef = useScrollReveal<HTMLDivElement>(0.1, 130);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const goToDept = (label: string) => {
    const id = deptLinkMap[label];
    if (id) navigate(`/jobs/${id}`);
  };

  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;
    const targets = el.querySelectorAll<HTMLElement>('.js-in-view:not(.is-in-view)');
    if (targets.length === 0) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          targets.forEach((node, i) => setTimeout(() => node.classList.add('is-in-view'), i * 100));
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="voice" className="p-sec-voice relative">
      <WaveDivider type="wave1-top" fillColor="#00205B" bgColor="#f2f3f5" />

      <div ref={navyRef} className="bg-[#00205B] relative overflow-hidden">
        <SideDecorations variant="white" pattern={0} />
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />

        <div className="relative z-10 max-w-[1160px] mx-auto px-6 lg:px-10 pt-14 lg:pt-16">
          <h2 className="js-in-view c-title-a c-title-a--light mb-6">
            仕事紹介・働く仲間の声
          </h2>

          <p
            className="js-in-view mb-10 lg:mb-12"
            style={{
              fontFamily: 'Noto Sans JP, sans-serif',
              fontSize: 'clamp(15px, 0.8vw + 11px, 21px)',
              fontWeight: 400,
              lineHeight: 1.9,
              letterSpacing: '0.03em',
              color: 'rgba(255,255,255,0.85)',
            }}
          >
            そんな価値観を大切にする私たちは、さまざまな職種の社員が協力し合い、
            業務を行っています。
            <br className="hidden lg:block" />
            ここでは各職種の仕事内容、また業務に携わる仲間たちの声を紹介します。
          </p>
        </div>

        {/* === 躍動感ある重なり写真 === */}
        <div className="js-in-view relative z-10 px-4 lg:px-10 pb-10">
          <div
            className="relative mx-auto"
            style={{ maxWidth: '1100px', height: 'clamp(320px, 40vw, 460px)' }}
          >
            {/* 装飾: 白い塗りつぶし円 */}
            <div
              className="absolute rounded-full bg-white pointer-events-none"
              style={{
                width: 'clamp(50px, 6vw, 90px)',
                height: 'clamp(50px, 6vw, 90px)',
                left: '32%',
                top: '-6%',
              }}
            />
            <div
              className="absolute rounded-full bg-white pointer-events-none"
              style={{
                width: 'clamp(35px, 4vw, 60px)',
                height: 'clamp(35px, 4vw, 60px)',
                left: '55%',
                top: '-2%',
              }}
            />
            <div
              className="absolute rounded-full bg-white pointer-events-none"
              style={{
                width: 'clamp(55px, 7vw, 100px)',
                height: 'clamp(55px, 7vw, 100px)',
                right: '15%',
                top: '5%',
              }}
            />
            <div
              className="absolute rounded-full bg-white pointer-events-none"
              style={{
                width: 'clamp(25px, 3vw, 45px)',
                height: 'clamp(25px, 3vw, 45px)',
                left: '8%',
                bottom: '8%',
              }}
            />
            <div
              className="absolute rounded-full bg-white pointer-events-none"
              style={{
                width: 'clamp(30px, 3.5vw, 50px)',
                height: 'clamp(30px, 3.5vw, 50px)',
                right: '8%',
                bottom: '18%',
              }}
            />
            <div
              className="absolute rounded-full bg-white pointer-events-none"
              style={{
                width: 'clamp(20px, 2.5vw, 38px)',
                height: 'clamp(20px, 2.5vw, 38px)',
                right: '5%',
                bottom: '5%',
              }}
            />
            <div
              className="absolute rounded-full bg-white pointer-events-none"
              style={{
                width: 'clamp(18px, 2vw, 32px)',
                height: 'clamp(18px, 2vw, 32px)',
                left: '2%',
                top: '18%',
              }}
            />

            {/* 装飾: 枠線だけの円（細い白線） */}
            <div
              className="absolute rounded-full border border-white/40 pointer-events-none"
              style={{
                width: 'clamp(60px, 8vw, 110px)',
                height: 'clamp(60px, 8vw, 110px)',
                left: '-3%',
                top: '8%',
              }}
            />
            <div
              className="absolute rounded-full border border-white/35 pointer-events-none"
              style={{
                width: 'clamp(45px, 6vw, 85px)',
                height: 'clamp(45px, 6vw, 85px)',
                left: '5%',
                top: '55%',
              }}
            />
            <div
              className="absolute rounded-full border border-white/30 pointer-events-none"
              style={{
                width: 'clamp(80px, 10vw, 140px)',
                height: 'clamp(80px, 10vw, 140px)',
                left: '-5%',
                bottom: '-8%',
              }}
            />
            <div
              className="absolute rounded-full border border-white/35 pointer-events-none"
              style={{
                width: 'clamp(40px, 5vw, 75px)',
                height: 'clamp(40px, 5vw, 75px)',
                left: '48%',
                bottom: '-4%',
              }}
            />
            <div
              className="absolute rounded-full border border-white/25 pointer-events-none"
              style={{
                width: 'clamp(70px, 9vw, 120px)',
                height: 'clamp(70px, 9vw, 120px)',
                right: '-4%',
                top: '35%',
              }}
            />
            <div
              className="absolute rounded-full border border-white/30 pointer-events-none"
              style={{
                width: 'clamp(35px, 4vw, 60px)',
                height: 'clamp(35px, 4vw, 60px)',
                right: '28%',
                bottom: '2%',
              }}
            />
            <div
              className="absolute rounded-full border border-white/20 pointer-events-none"
              style={{
                width: 'clamp(25px, 3vw, 45px)',
                height: 'clamp(25px, 3vw, 45px)',
                right: '2%',
                top: '20%',
              }}
            />

            {/* 写真1: 左下・大きめ */}
            <button
              onClick={() => goToDept(photos[0].label)}
              className="absolute overflow-hidden shadow-xl cursor-pointer group"
              style={{
                width: 'clamp(170px, 27vw, 330px)',
                height: 'clamp(170px, 27vw, 330px)',
                left: '0%',
                top: '22%',
                borderRadius: '50%',
                background: 'none',
                border: 'none',
                padding: 0,
              }}
            >
              <img
                src={photos[0].src}
                alt={photos[0].label}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
              />
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'rgba(0,32,91,0.6)', borderRadius: '50%' }}
              >
                <span
                  style={{
                    fontFamily: "'Noto Sans JP', sans-serif",
                    fontSize: 'clamp(12px, 1.5vw, 16px)',
                    fontWeight: 700,
                    color: '#ffffff',
                    letterSpacing: '0.04em',
                  }}
                >
                  {photos[0].label}
                </span>
              </div>
            </button>

            {/* 写真2: 中央左・上寄り・中くらい */}
            <button
              onClick={() => goToDept(photos[1].label)}
              className="absolute overflow-hidden shadow-xl cursor-pointer group"
              style={{
                width: 'clamp(150px, 23vw, 280px)',
                height: 'clamp(150px, 23vw, 280px)',
                left: '19%',
                top: '0%',
                borderRadius: '50%',
                background: 'none',
                border: 'none',
                padding: 0,
              }}
            >
              <img
                src={photos[1].src}
                alt={photos[1].label}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
              />
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'rgba(0,32,91,0.6)', borderRadius: '50%' }}
              >
                <span
                  style={{
                    fontFamily: "'Noto Sans JP', sans-serif",
                    fontSize: 'clamp(12px, 1.5vw, 16px)',
                    fontWeight: 700,
                    color: '#ffffff',
                    letterSpacing: '0.04em',
                  }}
                >
                  {photos[1].label}
                </span>
              </div>
            </button>

            {/* 写真3: 中央・下寄り・小さめ */}
            <button
              onClick={() => goToDept(photos[2].label)}
              className="absolute overflow-hidden shadow-xl cursor-pointer group"
              style={{
                width: 'clamp(130px, 20vw, 250px)',
                height: 'clamp(130px, 20vw, 250px)',
                left: '40%',
                top: '32%',
                borderRadius: '50%',
                background: 'none',
                border: 'none',
                padding: 0,
              }}
            >
              <img
                src={photos[2].src}
                alt={photos[2].label}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
              />
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'rgba(0,32,91,0.6)', borderRadius: '50%' }}
              >
                <span
                  style={{
                    fontFamily: "'Noto Sans JP', sans-serif",
                    fontSize: 'clamp(12px, 1.5vw, 16px)',
                    fontWeight: 700,
                    color: '#ffffff',
                    letterSpacing: '0.04em',
                  }}
                >
                  {photos[2].label}
                </span>
              </div>
            </button>

            {/* 写真4: 右側・上寄り・大きめ */}
            <button
              onClick={() => goToDept(photos[3].label)}
              className="absolute overflow-hidden shadow-xl cursor-pointer group"
              style={{
                width: 'clamp(160px, 25vw, 310px)',
                height: 'clamp(160px, 25vw, 310px)',
                left: '60%',
                top: '3%',
                borderRadius: '50%',
                background: 'none',
                border: 'none',
                padding: 0,
              }}
            >
              <img
                src={photos[3].src}
                alt={photos[3].label}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
              />
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'rgba(0,32,91,0.6)', borderRadius: '50%' }}
              >
                <span
                  style={{
                    fontFamily: "'Noto Sans JP', sans-serif",
                    fontSize: 'clamp(12px, 1.5vw, 16px)',
                    fontWeight: 700,
                    color: '#ffffff',
                    letterSpacing: '0.04em',
                  }}
                >
                  {photos[3].label}
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* VIEW MORE */}
        <div className="js-in-view relative z-10 flex justify-end max-w-[1160px] mx-auto px-6 lg:px-10 pb-14 lg:pb-16">
          <button
            onClick={() => goToDept('生産技術')}
            className="c-link-btn c-link-btn-light"
            style={{ background: 'none', border: 'none' }}
          >
            <span>VIEW MORE</span>
            <span className="btn-arrow w-4 h-4 flex items-center justify-center">
              <i className="ri-arrow-right-line" style={{ fontSize: '12px' }}></i>
            </span>
          </button>
        </div>
      </div>

      <WaveDivider type="wave1-bottom" fillColor="#00205B" bgColor="#f2f3f5" />

      {/* Infinite marquee */}
      <div ref={marqueeRef} className="bg-[#f2f3f5] overflow-hidden py-10">
        <div
          className="marquee-wrapper select-none"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="marquee-track"
            style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
          >
            {marqueePhotos.map((p, i) => (
              <button
                key={i}
                onClick={() => goToDept(p.label)}
                className="flex-shrink-0 flex flex-col items-center gap-3 mx-5 cursor-pointer"
                style={{ background: 'none', border: 'none', padding: 0 }}
              >
                <div
                  className="img-zoom-wrap overflow-hidden border-2 border-[#00205B]/20"
                  style={{ width: 'clamp(160px, 18vw, 200px)', height: 'clamp(160px, 18vw, 200px)', borderRadius: '50%' }}
                >
                  <img
                    src={p.src}
                    alt={p.label}
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <span
                  style={{
                    fontFamily: 'Noto Sans JP, sans-serif',
                    fontSize: 'clamp(14px, 0.85vw + 8px, 17px)',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    color: '#00205B',
                  }}
                >
                  {p.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}