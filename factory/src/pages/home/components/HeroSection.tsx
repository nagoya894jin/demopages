export default function HeroSection() {
  /* ═══════════════════════════════════════════
     装飾円 — ステージ最下層 (z-index 0〜2)
     参考サイト(bg_md.svg) の装飾を div で再現
     ═══════════════════════════════════════════ */
  const circles = [
    // 大きなネイビー実線円（左上・画面外にはみ出す）
    { size: '34cqw', top: '-9%', left: '-11%', bg: '#00205B', opacity: 1, z: 1 },
    // 大きなネイビー実線円（右下・上下は内側に収める＝半円防止）
    { size: '26cqw', bottom: '6%', right: '-9%', bg: '#00205B', opacity: 1, z: 1 },
    // 大きなネイビー点線円（右上）
    { size: '22cqw', top: '-6%', right: '6%', border: 'dotted', z: 2 },
    // ネイビー点線円（左下）
    { size: '15cqw', bottom: '4%', left: '-4%', border: 'dotted', z: 2 },
    // 中ネイビー実線円（右上寄り）
    { size: '7cqw', top: '5%', right: '26%', bg: '#00205B', opacity: 1, z: 2 },
    // 中ネイビー実線円（右下寄り）
    { size: '5.5cqw', bottom: '20%', right: '19%', bg: '#00205B', opacity: 1, z: 2 },
    // 中ネイビー実線円（左中）
    { size: '5cqw', top: '52%', left: '11%', bg: '#00205B', opacity: 1, z: 2 },
    // 白実線円（右中・大）
    { size: '9cqw', top: '46%', right: '3%', bg: '#ffffff', opacity: 1, z: 2 },
    // 白実線円（左下寄り）
    { size: '6cqw', bottom: '26%', left: '32%', bg: '#ffffff', opacity: 1, z: 2 },
    // 白点線円（右下）
    { size: '13cqw', bottom: '2%', right: '2%', border: 'dotted-white', z: 2 },
    // 小ネイビー実線円（上部散らし）
    { size: '3cqw', top: '10%', left: '30%', bg: '#00205B', opacity: 1, z: 2 },
    { size: '2cqw', top: '3%', right: '40%', bg: '#00205B', opacity: 1, z: 2 },
    { size: '2.4cqw', top: '62%', right: '33%', bg: '#00205B', opacity: 1, z: 2 },
    // 小白実線円
    { size: '2.6cqw', top: '20%', left: '6%', bg: '#ffffff', opacity: 1, z: 2 },
    { size: '2cqw', top: '70%', left: '48%', bg: '#ffffff', opacity: 1, z: 2 },
    { size: '1.6cqw', bottom: '32%', right: '40%', bg: '#ffffff', opacity: 1, z: 2 },
  ];

  /* ═══════════════════════════════════════════
     円形写真 7枚 — ステージ下半分・端に配置
     タイトル領域(上部〜中央)を完全に避ける
     z-index: 4〜6 （タイトルの下層）
     ═══════════════════════════════════════════ */
  const photos = [
    // 左上: タイトルの下、左端 → 生産技術
    {
      size: '10cqw', top: '42%', left: '1%', z: 5,
      float: 'heroFloat1 6.5s ease-in-out 1.5s infinite',
      delay: '0.4s',
      img: __BASE_PATH__ + 'images/fx-dept-production.jpg',
    },
    // 右上: タイトルの上、右端（小さめで端に寄せる）→ 工機
    {
      size: '11cqw', top: '10%', right: '2%', z: 5,
      float: 'heroFloat2 7.2s ease-in-out 1.6s infinite',
      delay: '0.5s',
      img: __BASE_PATH__ + 'images/fx-dept-equipment.jpg',
    },
    // 右中: キャッチコピーより下 → 総務人事
    {
      size: '11cqw', top: '58%', right: '1%', z: 5,
      float: 'heroFloat3 8s ease-in-out 1.7s infinite',
      delay: '0.58s',
      img: __BASE_PATH__ + 'images/fx-dept-hr.jpg',
    },
    // 右下寄り → 経理
    {
      size: '12cqw', bottom: '10%', right: '4%', z: 5,
      float: 'heroFloat1 9s ease-in-out 1.8s infinite',
      delay: '0.64s',
      img: __BASE_PATH__ + 'images/fx-dept-accounting.jpg',
    },
    // 左下: 大きめ → 調達
    {
      size: '16cqw', bottom: '4%', left: '2%', z: 5,
      float: 'heroFloat2 7.5s ease-in-out 1.9s infinite',
      delay: '0.72s',
      img: __BASE_PATH__ + 'images/fx-dept-procurement.jpg',
    },
    // 左中: 左上写真と左下写真の間の空きスペース → 品質統括
    {
      size: '12cqw', top: '56%', left: '10%', z: 5,
      float: 'heroFloat3 6.8s ease-in-out 2s infinite',
      delay: '0.78s',
      img: __BASE_PATH__ + 'images/voice-p6-v3.jpg',
    },
    // 下右: エンジンの右下 → 生産管理
    {
      size: '12cqw', bottom: '4%', right: '24%', z: 5,
      float: 'heroFloat1 7s ease-in-out 2.1s infinite',
      delay: '0.85s',
      img: __BASE_PATH__ + 'images/fx-dept-control.jpg',
    },
  ];

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-[#f2f3f5] flex items-center justify-center"
      style={{ minHeight: '100vh' }}
    >
      {/* ═══ ステージ: 1332x979 の固定比率 ═══ */}
      <div
        className="hero-stage"
        style={{ animation: 'heroFadeIn 1s ease both' }}
      >
        {/* ── ① 装飾円 — 最下層 (z 0〜2) ── */}
        {circles.map((c, i) => (
          <div
            key={`c-${i}`}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: c.size,
              height: c.size,
              zIndex: c.z,
              ...(c.top !== undefined && { top: c.top }),
              ...(c.bottom !== undefined && { bottom: c.bottom }),
              ...(c.left !== undefined && { left: c.left }),
              ...(c.right !== undefined && { right: c.right }),
              ...(c.bg && { backgroundColor: c.bg, opacity: c.opacity }),
              ...(c.border === 'dotted' && {
                border: '0.18cqw dotted #00205B',
                backgroundColor: 'transparent',
              }),
              ...(c.border === 'dotted-white' && {
                border: '0.18cqw dotted #ffffff',
                backgroundColor: 'transparent',
              }),
            }}
          />
        ))}

        {/* ── ② 円形写真 7枚 — 中層 (z 5) ── */}
        {photos.map((p, i) => (
          <div
            key={`p-${i}`}
            className="absolute overflow-hidden pointer-events-none"
            style={{
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              border: '0.3cqw solid rgba(255,255,255,0.7)',
              zIndex: p.z,
              ...(p.top !== undefined && { top: p.top }),
              ...(p.bottom !== undefined && { bottom: p.bottom }),
              ...(p.left !== undefined && { left: p.left }),
              ...(p.right !== undefined && { right: p.right }),
              animation: `heroPhotoIn 0.85s cubic-bezier(0.22,0.61,0.36,1) ${p.delay} both, ${p.float}`,
            }}
          >
            <img
              src={p.img}
              alt=""
              className="w-full h-full object-cover object-top"
            />
          </div>
        ))}

        {/* ── ③ 大タイトル — 写真より上 (z 10) ── */}
        <div
          className="absolute pointer-events-none select-none"
          style={{
            top: '7%',
            left: '1%',
            zIndex: 10,
            animation: 'heroTitleIn 0.9s cubic-bezier(0.22,0.61,0.36,1) 0.1s both',
          }}
        >
          <p
            className="hero-outline"
            style={{
              fontSize: '9cqw',
              letterSpacing: '-0.02em',
              lineHeight: 0.9,
              fontFamily: "'Noto Sans JP', sans-serif",
            }}
          >
            NEW GRADUATE
          </p>
          <p
            className="hero-outline"
            style={{
              fontSize: '9cqw',
              marginTop: '0.2cqw',
              letterSpacing: '-0.02em',
              lineHeight: 0.9,
              fontFamily: "'Noto Sans JP', sans-serif",
            }}
          >
            RECRUITMENT
          </p>
        </div>

        {/* ── ⑤ キャッチコピー（右中・白背景ネイビー文字 z 17）── */}
        <div
          className="absolute pointer-events-none select-none flex flex-col items-end"
          style={{
            top: '32%',
            right: '0%',
            zIndex: 17,
            animation: 'heroFadeUp 0.9s ease 0.85s both',
          }}
        >
          <p
            className="whitespace-nowrap"
            style={{
              fontFamily: "'Noto Sans JP', sans-serif",
              fontWeight: 700,
              fontSize: '3.2cqw',
              letterSpacing: '0.03em',
              lineHeight: 1.6,
              color: '#00205B',
              backgroundColor: '#ffffff',
              textAlign: 'right',
              margin: 0,
              padding: '1.2cqw 1.8cqw',
              borderRadius: '0.6cqw',
            }}
          >
            動く力を、つくる
          </p>
          <p
            className="whitespace-nowrap"
            style={{
              fontFamily: "'Noto Sans JP', sans-serif",
              fontWeight: 700,
              fontSize: '3.2cqw',
              letterSpacing: '0.03em',
              lineHeight: 1.6,
              color: '#00205B',
              backgroundColor: '#ffffff',
              textAlign: 'right',
              margin: 0,
              marginTop: '0.6cqw',
              padding: '1.2cqw 1.8cqw',
              borderRadius: '0.6cqw',
            }}
          >
            毎日が、成長の舞台
          </p>
        </div>

        {/* ── ⑥ エンジン画像 — 最前面 (z 16) ── */}
        <div
          className="absolute bottom-0 left-1/2 pointer-events-none"
          style={{
            transform: 'translateX(-50%)',
            zIndex: 16,
            width: '54cqw',
          }}
        >
          <img
            src={__BASE_PATH__ + "images/fx-engine.webp"}
            alt=""
            style={{
              width: '100%',
              height: 'auto',
              objectFit: 'contain',
              display: 'block',
              filter: 'drop-shadow(0 1.2cqw 3cqw rgba(0,32,91,0.18))',
              animation: 'engineFloatUp 1.6s cubic-bezier(0.22,0.61,0.36,1) 0.5s both',
            }}
          />
        </div>
      </div>

      {/* ── スクロールインジケーター ── */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        style={{ zIndex: 20, animation: 'heroFadeIn 1s ease 1.6s both' }}
      >
        <span
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: '9px',
            letterSpacing: '0.28em',
            color: 'rgba(0,32,91,0.45)',
            textTransform: 'uppercase',
          }}
        >
          SCROLL
        </span>
        <div
          className="relative overflow-hidden"
          style={{ width: '1px', height: '40px', background: 'rgba(0,32,91,0.15)' }}
        >
          <div
            className="absolute top-0 left-0 w-full scroll-line"
            style={{ height: '100%', background: 'rgba(0,32,91,0.5)' }}
          />
        </div>
      </div>
    </section>
  );
}