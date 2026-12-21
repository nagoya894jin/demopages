import { useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import BoxingBag3D from "./BoxingBag3D";
import HideOnError from "@/components/feature/HideOnError";

// 3Dは重いので、PC用とスマホ用のどちらか片方だけを動かす(768px は Tailwind の md と同じ)
const wide = window.matchMedia("(min-width: 768px)");
const watchWide = (onChange: () => void) => {
  wide.addEventListener("change", onChange);
  return () => wide.removeEventListener("change", onChange);
};

export default function SectionHero() {
  const isWide = useSyncExternalStore(watchWide, () => wide.matches);

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] z-40 lg:pl-16 grain"
    >
      {/* Full-bleed duotone media — extreme crop */}
      <div className="absolute inset-0 -z-10">
        <img
          src={__BASE_PATH__ + "images/jpbox-hero-301.jpg"}
          alt="東京・渋谷の地下にあるボクシングジムのリングと壁の落書き"
          className="w-full h-full object-cover object-top duotone-spray"
        />
        {/* Orange spray wash overlay */}
        <div className="absolute inset-0 bg-spray/20 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-tr from-ink-950 via-ink-950/40 to-transparent" />
        <div className="absolute inset-0 scrim-b" />
      </div>

      {/* Right-side stack: tag + 3D bag */}
      <div className="absolute top-24 right-6 md:right-12 lg:right-[max(4rem,calc(45vw-29rem))] z-50 hidden md:flex flex-col items-end gap-8">
        <div className="rotate-[-6deg]">
          <div className="font-display text-6xl lg:text-8xl text-spray/90 leading-none animate-flicker">
            TOKYO
          </div>
          <div className="font-mono text-bone/70 text-xs tracking-widest mt-2 ml-1">
            サンドバッグを打て
          </div>
        </div>

        {isWide && (
          <HideOnError>
            <BoxingBag3D className="-mt-8 md:w-[32rem] md:h-[50rem] lg:w-[36rem] lg:h-[56rem]" />
          </HideOnError>
        )}
      </div>

      {/* Vertical marker line */}
      <div className="absolute left-6 md:left-20 top-1/3 hidden md:flex flex-col items-center gap-3 z-10">
        <div className="h-24 w-px bg-spray" />
        <span className="font-mono text-[10px] text-spray tracking-widest [writing-mode:vertical-rl]">初心者歓迎 / 見学自由</span>
      </div>

      {/* Headline ladder — bottom-left anchor (not centered) */}
      <div className="relative z-20 flex items-end min-h-[100svh] px-4 sm:px-6 md:px-12 lg:px-24 pb-20 pt-32">
        <div className="w-full max-w-5xl animate-sprayIn">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-2 w-2 bg-spray animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-bone/70">2026 冬 — 新規入会受付中</span>
          </div>

          <h2 className="font-display uppercase leading-[1.02] tracking-tight text-bone">
            <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem]">Write your</span>
            <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] text-stroke-spray">Name in</span>
            <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem]">
              the night<span className="text-spray">.</span>
            </span>
          </h2>

          <p className="mt-5 font-mono text-[11px] md:text-xs tracking-[0.28em] text-spray/85">
            東京の夜に、拳で名を書け。
          </p>

          {/* スマホ用のサンドバッグ */}
          {!isWide && (
            <HideOnError>
              <BoxingBag3D className="mt-2 mb-8 h-[24rem]" />
            </HideOnError>
          )}

          <p className="mt-6 max-w-xl text-bone/80 text-base md:text-lg leading-relaxed">
            渋谷の地下、スプレーで埋まった壁とリングが並ぶボクシングジム。手ぶらで来て、グローブを借りて、19時には街でいちばんうるさい場所になります。
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#join"
              className="group inline-flex items-center gap-3 bg-spray text-ink-950 font-display text-sm tracking-wider px-6 py-4 border-2 border-spray hover:bg-bone hover:border-bone transition-colors cursor-pointer whitespace-nowrap"
            >
              初回体験を予約する
              <i className="ri-arrow-right-up-line text-lg group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a
              href="#programs"
              className="inline-flex items-center gap-3 bg-transparent text-bone font-display text-sm tracking-wider px-6 py-4 border-2 border-bone/40 hover:border-bone hover:bg-bone/5 transition-colors cursor-pointer whitespace-nowrap"
            >
              クラスを見る
            </a>
            <Link
              to="/classes"
              className="font-mono text-xs tracking-widest text-bone/60 hover:text-spray underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              料金を比較する →
            </Link>
          </div>

          {/* Ticker stats */}
          <div className="mt-14 grid grid-cols-3 max-w-xl gap-4 pt-6 border-t border-bone/15">
            <div>
              <div className="font-display text-3xl text-spray">07</div>
              <div className="font-mono text-[10px] tracking-widest text-bone/60 mt-1">クラス種目</div>
            </div>
            <div>
              <div className="font-display text-3xl text-bone">480<span className="text-spray">+</span></div>
              <div className="font-mono text-[10px] tracking-widest text-bone/60 mt-1">在籍会員</div>
            </div>
            <div>
              <div className="font-display text-3xl text-bone">6:30</div>
              <div className="font-mono text-[10px] tracking-widest text-bone/60 mt-1">朝の開館</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom tape strip */}
      <div className="absolute bottom-0 left-0 right-0 h-2 tape lg:ml-16" />
    </section>
  );
}