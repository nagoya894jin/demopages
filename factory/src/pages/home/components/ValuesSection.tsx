import { useScrollReveal } from '@/hooks/useScrollReveal';
import SideDecorations from '@/components/feature/SideDecorations';

const values = [
  { en: 'Respect',    ja: '感謝と笑顔による一体感' },
  { en: 'Discipline', ja: '現場の基本の愚直な徹底' },
  { en: 'Execution',  ja: '決めたことをやり抜く力' },
  { en: 'Challenge',  ja: '新たな価値創造への挑戦' },
];

export default function ValuesSection() {
  const ref = useScrollReveal<HTMLElement>(0.1, 150);

  return (
    <section
      id="values"
      ref={ref}
      className="relative overflow-hidden bg-[#f2f3f5]"
      style={{ paddingTop: '100px', paddingBottom: '100px' }}
    >
      <SideDecorations variant="navy" pattern={2} />

      <div className="relative z-10 max-w-[1160px] mx-auto px-6 lg:px-10">
        {/* タイトル：ネイビー・大きめ（Aboutと同じサイズ感） */}
        <h2
          className="js-in-view mb-10 lg:mb-14"
          style={{
            fontFamily: "'Noto Sans JP', sans-serif",
            fontSize: 'clamp(26px, 2.2vw + 16px, 40px)',
            fontWeight: 700,
            lineHeight: 1.3,
            letterSpacing: '0.05em',
            color: '#00205B',
          }}
        >
          そんな私たちが、大事にしている
          <span className="whitespace-nowrap">価値観（ナギノの約束）</span>
          とは？
        </h2>

        {/* 写真 + バリューリスト：円に沿う密着配置 */}
        <div className="flex flex-col lg:flex-row lg:items-stretch gap-5 lg:gap-0">
          {/* 左側：ブランド写真（丸枠） */}
          <div className="w-full lg:w-[44%] flex-shrink-0 js-in-view flex justify-center lg:justify-start">
            <div
              className="relative img-zoom-wrap rounded-full overflow-hidden"
              style={{ width: 'min(100%, 440px)', aspectRatio: '1/1' }}
            >
              <img
                src={__BASE_PATH__ + "images/values-photo-1.jpg"}
                alt="バリュー"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* 右側：バリューリスト（写真の円に沿って縦方向にバランス配置） */}
          <div className="flex-1 min-w-0 w-full lg:-ml-12 lg:flex lg:flex-col lg:justify-between">
            <dl className="lg:flex lg:flex-col lg:justify-between lg:flex-1 w-full">
              {values.map((v, i) => (
                <div
                  key={v.en}
                  className={`js-in-view-slide-right p-values__item values-item-${i}`}
                >
                  <dt className="p-values__title">{v.en}</dt>
                  <dd className="p-values__text">{v.ja}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}