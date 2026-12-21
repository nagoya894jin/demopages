import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const trigger = 320;
      const next = Math.min(Math.max(window.scrollY / trigger, 0), 1);
      setProgress(next);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const sidePadding = progress * 20;
  const topPadding = progress * 20;
  const radius = progress * 28;
  const heightVh = 100 - progress * 12;
  const minHeight = 640;

  return (
    <section
      className="relative"
      style={{
        paddingLeft: `${sidePadding}px`,
        paddingRight: `${sidePadding}px`,
        paddingTop: `${topPadding}px`,
      }}
    >
      <div
        className="relative overflow-hidden transition-[border-radius] duration-200 ease-out"
        style={{
          height: `${heightVh}vh`,
          minHeight: `${minHeight}px`,
          borderRadius: `${radius}px`,
        }}
      >
        <img
          src={__BASE_PATH__ + "images/hero-pure-2026.jpg"}
          alt="陽射しの入るリビングルーム"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground-950/30 via-foreground-950/12 to-foreground-950/40"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_58%_46%_at_50%_44%,oklch(var(--foreground-950)/0.32),transparent_72%)]"></div>

        <div className="relative z-10 h-full w-full flex flex-col items-center justify-center text-center px-4 md:px-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-background-50/45 text-background-50 text-[11px] md:text-xs font-medium tracking-[0.18em] backdrop-blur-sm animate-fade-up">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-400"></span>
            春のご予約受付中
          </span>

          <h1 className="font-heading text-background-50 text-4xl sm:text-5xl md:text-7xl lg:text-[84px] font-bold leading-[1.12] tracking-[-0.01em] mt-6 max-w-5xl animate-fade-up [text-shadow:0_2px_24px_oklch(var(--foreground-950)/0.55),0_1px_3px_oklch(var(--foreground-950)/0.5)]">
            きれいな住まいを、<br className="hidden sm:block" />
            もっと気軽に。
          </h1>

          <p className="mt-7 text-background-50 text-base sm:text-lg md:text-[21px] font-medium max-w-[46rem] leading-[1.85] tracking-[0.01em] animate-fade-up [text-shadow:0_2px_16px_oklch(var(--foreground-950)/0.6),0_1px_2px_oklch(var(--foreground-950)/0.5)]">
            審査済み・保険加入のプロ清掃スタッフ。<br className="hidden md:block" />
            空き状況もリアルタイムで確認でき、再予約はワンタップ。<br className="hidden md:block" />
            後回しにしていた家事を、楽しみな時間に変えます。
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center gap-3 animate-fade-up">
            <Link
              to="/booking"
              className="group inline-flex items-center gap-2 bg-background-50 text-foreground-950 pl-6 pr-2 py-2 rounded-full text-sm font-medium whitespace-nowrap hover:bg-background-100 transition-colors"
            >
              90秒で予約完了
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-primary-500 group-hover:bg-primary-600 transition-colors">
                <i className="ri-arrow-right-line text-background-50"></i>
              </span>
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 text-background-50 text-sm font-medium px-5 py-3 rounded-full border border-background-50/40 hover:bg-background-50/10 whitespace-nowrap transition-colors"
            >
              <i className="ri-play-circle-line text-lg"></i>
              ご利用の流れを見る
            </a>
          </div>

          <div className="mt-12 md:mt-14 hidden md:flex items-center gap-10 text-background-50 animate-fade-up [text-shadow:0_1px_10px_oklch(var(--foreground-950)/0.55)]">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <img
                  src={__BASE_PATH__ + "images/hero-stack-a1.jpg"}
                  alt="清掃スタッフ 美咲"
                  className="w-9 h-9 rounded-full border-2 border-background-50 object-cover object-top"
                />
                <img
                  src={__BASE_PATH__ + "images/hero-stack-b2.jpg"}
                  alt="清掃スタッフ 健太"
                  className="w-9 h-9 rounded-full border-2 border-background-50 object-cover object-top"
                />
                <img
                  src={__BASE_PATH__ + "images/hero-stack-c3.jpg"}
                  alt="清掃スタッフ 彩花"
                  className="w-9 h-9 rounded-full border-2 border-background-50 object-cover object-top"
                />
                <img
                  src={__BASE_PATH__ + "images/hero-stack-d4.jpg"}
                  alt="清掃スタッフ 龍之介"
                  className="w-9 h-9 rounded-full border-2 border-background-50 object-cover object-top"
                />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold">320名以上の審査済みスタッフ</p>
                <p className="text-[13px] font-medium text-background-50/85">身元調査済み・保険加入</p>
              </div>
            </div>
            <div className="h-9 w-px bg-background-50/40"></div>
            <div className="flex items-center gap-2">
              <div className="flex text-secondary-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <i key={i} className="ri-star-fill text-sm"></i>
                ))}
              </div>
              <p className="text-sm font-semibold">12,400件の清掃実績で4.9</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}