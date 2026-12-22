import { useScrollReveal } from '@/hooks/useScrollReveal';
import SideDecorations from '@/components/feature/SideDecorations';

/* u-wordwrap — 参考サイトと同じ単語単位改行制御 */
function W(text: string) {
  return (
    <span className="u-wordwrap" style={{ display: 'inline-block' }}>
      {text}
    </span>
  );
}

export default function MessageSection() {
  const ref = useScrollReveal<HTMLElement>(0.12, 0);

  return (
    <section
      id="message"
      ref={ref}
      className="p-sec-message relative bg-[#f2f3f5]"
    >
      <div className="relative" style={{ paddingTop: '96px', paddingBottom: '96px' }}>
        {/* 両サイド装飾円 */}
        <SideDecorations variant="navy" pattern={0} />

        {/* テキストコンテンツ */}
        <div
          className="js-in-view relative z-10 mx-auto px-6 lg:px-10 space-y-[1.6em] bg-[#f2f3f5]"
          style={{ maxWidth: '940px' }}
        >
          <p
            style={{
              fontFamily: "'Noto Sans JP', sans-serif",
              fontSize: 'clamp(17px, 1.0vw + 13px, 24px)',
              fontWeight: 400,
              lineHeight: 2.0,
              letterSpacing: '0.04em',
              color: '#333333',
            }}
          >
            {W('私たちは、')}{W('独立系の')}{W('部品メーカーとして、')}{W('クルマを')}{W('動かす')}{W('エンジン部品と')}{W('変速機を、')}{W('国内外の')}{W('お客様へ')}{W('届けています。')}
          </p>

          <p
            style={{
              fontFamily: "'Noto Sans JP', sans-serif",
              fontSize: 'clamp(17px, 1.0vw + 13px, 24px)',
              fontWeight: 400,
              lineHeight: 2.0,
              letterSpacing: '0.04em',
              color: '#333333',
            }}
          >
            <strong style={{ color: '#00205B', fontWeight: 700 }}>
              {W('毎日の')}{W('移動を、')}{W('見えない')}{W('ところから')}{W('支える。')}{W('それが、')}{W('私たちの')}{W('仕事です。')}
            </strong>
          </p>

          <p
            style={{
              fontFamily: "'Noto Sans JP', sans-serif",
              fontSize: 'clamp(17px, 1.0vw + 13px, 24px)',
              fontWeight: 400,
              lineHeight: 2.0,
              letterSpacing: '0.04em',
              color: '#333333',
            }}
          >
            {W('簡単な')}{W('道のりではないからこそ、')}{W('工場の')}{W('生産現場から、')}{W('経理や')}{W('調達のような')}{W('オフィスの')}{W('仕事まで、')}{W('それぞれの')}{W('持ち場で')}{W('主体的に')}{W('動く')}
            <strong style={{ color: '#00205B', fontWeight: 700 }}>
              {W('「あなたの')}{W('存在」')}
            </strong>
            {W('が')}{W('必要です。')}
          </p>

          <p
            style={{
              fontFamily: "'Noto Sans JP', sans-serif",
              fontSize: 'clamp(17px, 1.0vw + 13px, 24px)',
              fontWeight: 400,
              lineHeight: 2.0,
              letterSpacing: '0.04em',
              color: '#333333',
            }}
          >
            {W('ナギノ機械工業で、')}{W('あなたの')}{W('手から、')}
            <strong style={{ color: '#00205B', fontWeight: 700 }}>
              {W('クルマが')}{W('動き出す')}{W('瞬間を')}{W('つくって')}{W('みませんか？')}
            </strong>
          </p>
        </div>
      </div>
    </section>
  );
}