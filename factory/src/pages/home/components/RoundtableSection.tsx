import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function RoundtableSection() {
  const ref = useScrollReveal<HTMLElement>(0.1, 150);

  return (
    <section
      id="roundtable"
      ref={ref}
      className="p-sec-roundtable relative overflow-hidden"
      style={{ background: '#f2f3f5', paddingTop: '80px', paddingBottom: '80px' }}
    >
      <div className="max-w-[1160px] mx-auto px-6 lg:px-10">

        <hgroup className="mb-7">
          <p className="js-in-view c-hgroup-a__subtitle">
            会社の仕組みを知る
          </p>
          <h2 className="js-in-view c-title-a">
            社員座談会
          </h2>
        </hgroup>

        <p
          className="js-in-view mb-10 lg:mb-14"
          style={{
            fontFamily: 'Noto Sans JP, sans-serif',
            fontSize: 'clamp(15px, 0.8vw + 11px, 21px)',
            fontWeight: 400,
            lineHeight: 1.9,
            letterSpacing: '0.03em',
            color: '#555555',
          }}
        >
          ミッションを果たすべく、日々さまざまな挑戦に取り組んでいます。
          <br />
          ここではその軌跡と、プロジェクトに懸ける社員の想いを紐解いていきます。
        </p>

        {/* 重なりレイアウト */}
        <div className="js-in-view relative" style={{ minHeight: '480px' }}>
          {/* Photo — 元の大きさのまま左側、z-indexを上げて最前面 */}
          <div className="relative w-full lg:w-[62%] overflow-hidden rounded-2xl z-20" style={{ aspectRatio: '4/3' }}>
            <img
              src={__BASE_PATH__ + "images/roundtable-photo-1.jpg"}
              alt="社員座談会"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Text Block — 元の位置関係のまま画像の背面に配置、テキストは左パディングで画像と重ならない位置に逃がす */}
          <div
            className="lg:absolute lg:left-[48%] lg:top-[18%] w-full lg:w-[54%] rounded-2xl flex flex-col justify-center px-7 py-8 lg:pl-[190px] lg:pr-10 lg:py-10 mt-6 lg:mt-0 z-10"
            style={{ background: '#00205B' }}
          >
            <h3
              className="mb-5"
              style={{
                fontFamily: 'Noto Sans JP, sans-serif',
                fontSize: 'clamp(17px, 1.0vw + 10px, 22px)',
                fontWeight: 700,
                color: '#ffffff',
                letterSpacing: '0.04em',
                lineHeight: 1.8,
              }}
            >
              確かな技術と、<br />
              のびのびと<br />
              力を発揮できる環境
            </h3>

            <div className="space-y-4 mb-8">
              <p
                style={{
                  fontFamily: 'Noto Sans JP, sans-serif',
                  fontSize: 'clamp(13px, 0.5vw + 10px, 16px)',
                  fontWeight: 400,
                  color: 'rgba(255,255,255,0.80)',
                  lineHeight: 1.9,
                  letterSpacing: '0.03em',
                }}
              >
                私たちの会社で活躍している社員は、日頃、どんな仕事を通じて、どんなことを感じているのでしょうか。若手社員に普段の仕事を通じて感じていることや会社の雰囲気などを率直に語り合ってもらいました。
              </p>
              <p
                style={{
                  fontFamily: 'Noto Sans JP, sans-serif',
                  fontSize: 'clamp(13px, 0.5vw + 10px, 16px)',
                  fontWeight: 400,
                  color: 'rgba(255,255,255,0.80)',
                  lineHeight: 1.9,
                  letterSpacing: '0.03em',
                }}
              >
                入社の決め手、仕事のやりがい、社内の雰囲気など、さまざまなテーマで語り合った若手社員のリアルな声をぜひご覧ください。
              </p>
            </div>

            <a
              href="#roundtable"
              className="c-link-btn c-link-btn-light self-start"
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
  );
}