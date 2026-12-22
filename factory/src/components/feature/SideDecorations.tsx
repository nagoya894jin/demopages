import { useMemo } from 'react';

/* ================================================================
   円装飾 — セクション両サイドに配置。
   【重要ルール】
   - 円は絶対にセクションの上下境界をまたがない（半円防止）。
     → top / bottom は必ず正の値のみ。負の値は禁止。
   - 左右方向のみ端からはみ出してよい（左右の負値は許可）。
   - 塗り（ネイビー / 白 / 赤）・点線 のバリエーションを混在させる。
   ================================================================ */

interface CircleDef {
  size: number;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  bg?: string;
  border?: 'dotted-navy' | 'dotted-white' | 'dotted-red';
  opacity?: number;
  z: number;
}

interface SideDecorationsProps {
  /** navy = 明るい背景に濃紺系の円 / white = 濃紺背景に白系の円 / red = 明るい背景に赤系の円 */
  variant: 'navy' | 'white' | 'red';
  pattern?: number;
}

function buildCircles(variant: 'navy' | 'white' | 'red', pattern: number): CircleDef[] {
  const isNavy = variant === 'navy';
  const isRed = variant === 'red';
  const red = '#E60012';
  const navy = '#00205B';
  const white = '#ffffff';
  const dotted: 'dotted-navy' | 'dotted-white' | 'dotted-red' = isNavy
    ? 'dotted-navy'
    : isRed
      ? 'dotted-red'
      : 'dotted-white';

  // pattern が奇数なら左右反転してセクションごとに変化をつける
  const flip = pattern % 2 === 1;
  const L: 'left' | 'right' = flip ? 'right' : 'left';
  const R: 'left' | 'right' = flip ? 'left' : 'right';
  // pattern によるサイズの微揺らぎ
  const scale = 1 + (pattern % 3) * 0.05;
  const s = (n: number) => Math.round(n * scale);

  const solid = isRed ? red : isNavy ? navy : white;

  const solidOpLarge = isNavy ? 1 : isRed ? 0.9 : 0.16;
  const solidOpMid = isNavy ? 1 : isRed ? 1 : 0.15;
  const solidOpSmall = isNavy ? 1 : isRed ? 1 : 0.25;

  const whiteOp = isNavy ? 0.9 : isRed ? 0.9 : 0.22;
  const whiteOp2 = isNavy ? 0.85 : isRed ? 0.85 : 0.2;
  const whiteOp3 = isNavy ? 0.8 : isRed ? 0.8 : 0.26;
  const whiteOp4 = isNavy ? 0.9 : isRed ? 0.9 : 0.3;
  const whiteOp5 = isNavy ? 0.85 : isRed ? 0.85 : 0.28;

  const list: CircleDef[] = [
    // ── 大型（左右はみ出し・上下は完全に内側）──
    { size: s(230), top: '7%', [L]: '-8%', bg: solid, opacity: solidOpLarge, z: 0 },
    { size: s(190), bottom: '9%', [R]: '-7%', bg: solid, opacity: solidOpLarge, z: 0 },

    // ── 白い塗り円（バリエーション）──
    { size: s(96), top: '20%', [R]: '4%', bg: white, opacity: whiteOp, z: 1 },
    { size: s(60), bottom: '24%', [L]: '5%', bg: white, opacity: whiteOp2, z: 1 },

    // ── 中型ソリッド ──
    { size: s(74), top: '42%', [L]: '2%', bg: solid, opacity: solidOpMid, z: 1 },
    { size: s(52), bottom: '20%', [R]: '9%', bg: solid, opacity: solidOpMid, z: 1 },

    // ── 点線円（バリエーション）──
    { size: s(140), top: '13%', [R]: '1%', border: dotted, z: 1 },
    { size: s(100), bottom: '10%', [L]: '0%', border: dotted, z: 1 },

    // ── 小さなアクセント（塗り／白の混在）──
    { size: s(24), top: '16%', [L]: '13%', bg: solid, opacity: solidOpSmall, z: 1 },
    { size: s(18), top: '60%', [R]: '16%', bg: white, opacity: whiteOp4, z: 1 },
    { size: s(30), bottom: '34%', [R]: '20%', bg: solid, opacity: solidOpMid, z: 1 },
    { size: s(16), top: '48%', [R]: '11%', bg: white, opacity: whiteOp5, z: 1 },
    { size: s(22), bottom: '40%', [L]: '18%', bg: solid, opacity: solidOpMid, z: 1 },
    { size: s(14), top: '30%', [L]: '9%', bg: white, opacity: whiteOp3, z: 1 },
  ];

  return list;
}

/** 濃紺の円は、画面が狭いと文字に重なって読めなくなるので、外側へ寄せる(小さいものは消す)。 */
function solidClass(variant: SideDecorationsProps['variant'], c: CircleDef) {
  if (variant !== 'navy' || c.bg !== '#00205B') return '';
  if (c.size < 60) return 'deco-small';
  return c.left !== undefined ? 'deco-left' : 'deco-right';
}

export default function SideDecorations({ variant, pattern = 0 }: SideDecorationsProps) {
  const circles = useMemo(() => buildCircles(variant, pattern), [variant, pattern]);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {circles.map((c, i) => (
        <div
          key={`dc-${i}`}
          className={`absolute rounded-full ${solidClass(variant, c)}`}
          style={{
            width: c.size,
            height: c.size,
            zIndex: c.z,
            ...(c.top !== undefined && { top: c.top }),
            ...(c.bottom !== undefined && { bottom: c.bottom }),
            ...(c.left !== undefined && { left: c.left }),
            ...(c.right !== undefined && { right: c.right }),
            ...(c.bg && { backgroundColor: c.bg, opacity: c.opacity }),
            ...(c.border === 'dotted-navy' && {
              border: '2px dotted rgba(0,32,91,0.28)',
              backgroundColor: 'transparent',
            }),
            ...(c.border === 'dotted-white' && {
              border: '2px dotted rgba(255,255,255,0.3)',
              backgroundColor: 'transparent',
            }),
            ...(c.border === 'dotted-red' && {
              border: '2px dotted rgba(230,0,18,0.28)',
              backgroundColor: 'transparent',
            }),
          }}
        />
      ))}
    </div>
  );
}