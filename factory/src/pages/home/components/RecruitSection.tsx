import { useScrollReveal } from '@/hooks/useScrollReveal';
import SideDecorations from '@/components/feature/SideDecorations';

export default function RecruitSection() {
  const ref = useScrollReveal<HTMLElement>(0.1, 150);

  return (
    <section
      id="recruit"
      ref={ref}
      className="p-sec-recruit-guide relative overflow-hidden bg-[#f2f3f5]"
      style={{ paddingTop: '80px', paddingBottom: '80px' }}
    >
      {/* 両サイド装飾円 — ネイビーバリアント */}
      <SideDecorations variant="navy" pattern={0} />

      <div className="relative z-10 max-w-[1160px] mx-auto px-6 lg:px-10">
        <div className="text-center">

          <h2 className="js-in-view c-title-a mb-6">
            採用情報
          </h2>

          <p
            className="js-in-view mx-auto mb-10 lg:mb-12"
            style={{
              fontFamily: 'Noto Sans JP, sans-serif',
              fontSize: 'clamp(15px, 0.8vw + 11px, 21px)',
              fontWeight: 400,
              lineHeight: 1.95,
              letterSpacing: '0.03em',
              color: '#555555',
              maxWidth: '640px',
            }}
          >
            確かな技術とモノづくりで、世界中の「豊かな日常」を支える。
            <br />
            グローバルなモビリティを支えるフィールドで、
            <br />
            あなたらしさを活かしてみませんか？
            <br />
            見えないところから社会を動かし、
            <br />
            共に挑戦する仲間を募集しています。
          </p>

          <div className="js-in-view flex flex-col sm:flex-row items-center justify-center gap-5 md:gap-8">
            <a
              href="#recruit"
              onClick={(e) => e.preventDefault()}
              className="c-guide-btn group"
            >
              <span>募集要項</span>
              <span className="btn-arrow-guide">
                <i className="ri-arrow-right-line text-sm"></i>
              </span>
            </a>
            <a
              href="#apply"
              onClick={(e) => e.preventDefault()}
              className="c-guide-btn group"
            >
              <span>応募する</span>
              <span className="btn-arrow-guide">
                <i className="ri-external-link-line text-sm"></i>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}