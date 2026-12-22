/**
 * WaveDivider — SVGインライン記述による波形区切りコンポーネント
 * 
 *
 * ■ SVG仕様（オリジナルのDevTools Computed値より）
 *   wave1-top    : viewBox="0 0 1440 74" — グレー背景→ネイビー
 *   wave1-bottom : viewBox="0 0 1440 74" — ネイビー背景→グレー
 *   wave2-bottom : viewBox="0 0 1440 60" — グレー→薄グレー
 *   wave3-top    : viewBox="0 0 1440 74" — 薄グレー→ネイビー（WorkstyleBanner上）
 *   wave-footer  : viewBox="0 0 1440 48" — グレー→フッターグレー
 *
 * preserveAspectRatio="none" で幅100%に引き伸ばす（レスポンシブ対応）
 * margin -1px で縫い目を完全に消す
 */

interface WaveDividerProps {
  type: 'wave1-top' | 'wave1-bottom' | 'wave2-bottom' | 'wave3-top' | 'wave-footer';
  /** SVG fill色 = 「これから始まるセクション」の背景色 */
  fillColor: string;
  /** このdivの背景色 = 「直前のセクション」の背景色 */
  bgColor?: string;
  className?: string;
}

export default function WaveDivider({
  type,
  fillColor,
  bgColor = 'transparent',
  className = '',
}: WaveDividerProps) {

  /**
   * wave1-top
   * 上: #f2f3f5 (ライトグレー) → 下: #00205B (ネイビー)
   * SVG高さ: 74px, オリジナルpath: 左端から緩やかに下がり右端で盛り上がる曲線
   */
  if (type === 'wave1-top') {
    return (
      <div
        className={`relative w-full leading-none pointer-events-none ${className}`}
        style={{ backgroundColor: bgColor, marginBottom: '-1px', display: 'block' }}
        aria-hidden="true"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 74"
          preserveAspectRatio="none"
          style={{ display: 'block', width: '100%', height: '74px' }}
        >
          {/* オリジナル c-boundary--wave1-top の path */}
          <path
            d="M0,74 L0,37 C180,74 360,74 540,55.5 C720,37 900,0 1080,0 C1260,0 1350,18.5 1440,37 L1440,74 Z"
            fill={fillColor}
          />
        </svg>
      </div>
    );
  }

  /**
   * wave1-bottom
   * 上: #00205B (ネイビー) → 下: #f2f3f5 (ライトグレー)
   * ネイビーブロックの下端に重ねる → fillColor = ライトグレー
   */
  if (type === 'wave1-bottom') {
    return (
      <div
        className={`relative w-full leading-none pointer-events-none ${className}`}
        style={{ backgroundColor: bgColor, marginTop: '-1px', display: 'block' }}
        aria-hidden="true"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 74"
          preserveAspectRatio="none"
          style={{ display: 'block', width: '100%', height: '74px' }}
        >
          {/* 滑らかな山形の波 — 中央付近で最大高さ74px */}
          <path
            d="M0,0 L0,28 C240,0 480,0 720,28 C960,74 1200,74 1440,28 L1440,0 Z"
            fill={fillColor}
          />
        </svg>
      </div>
    );
  }

  /**
   * wave2-bottom
   * より緩やかな一山波形 (Interview → Roundtable 境界)
   * オリジナル: c-boundary--wave2-bottom
   */
  if (type === 'wave2-bottom') {
    return (
      <div
        className={`relative w-full leading-none pointer-events-none ${className}`}
        style={{ backgroundColor: bgColor, marginTop: '-1px', display: 'block' }}
        aria-hidden="true"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          style={{ display: 'block', width: '100%', height: '60px' }}
        >
          <path
            d="M0,0 C240,0 360,60 720,60 C1080,60 1200,0 1440,0 L1440,60 L0,60 Z"
            fill={fillColor}
          />
        </svg>
      </div>
    );
  }

  /**
   * wave3-top
   * WorkstyleBanner上部 (#e4e8f0 → #00205B)
   * オリジナル: p-guide-banner上のc-boundary
   */
  if (type === 'wave3-top') {
    return (
      <div
        className={`relative w-full leading-none pointer-events-none ${className}`}
        style={{ backgroundColor: bgColor, marginBottom: '-1px', display: 'block' }}
        aria-hidden="true"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 74"
          preserveAspectRatio="none"
          style={{ display: 'block', width: '100%', height: '74px' }}
        >
          <path
            d="M0,74 L0,55.5 C360,18.5 720,0 1080,18.5 C1260,27.75 1350,37 1440,55.5 L1440,74 Z"
            fill={fillColor}
          />
        </svg>
      </div>
    );
  }

  /**
   * wave-footer
   * フッター上部の波形 (#f2f3f5 → #e8ecf3)
   */
  if (type === 'wave-footer') {
    return (
      <div
        className={`relative w-full leading-none pointer-events-none ${className}`}
        style={{ backgroundColor: bgColor, marginTop: '-1px', display: 'block' }}
        aria-hidden="true"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          style={{ display: 'block', width: '100%', height: '48px' }}
        >
          <path
            d="M0,0 C360,48 1080,48 1440,0 L1440,48 L0,48 Z"
            fill={fillColor}
          />
        </svg>
      </div>
    );
  }

  return null;
}