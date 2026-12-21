import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section id="cta" className="px-3 md:px-5 py-10 md:py-16">
      <div className="relative h-[80vh] min-h-[560px] rounded-[28px] overflow-hidden">
        <img
          src={__BASE_PATH__ + "images/cta-pure-2026.jpg"}
          alt="人を迎える玄関"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-foreground-950/40 via-foreground-950/15 to-foreground-950/55"></div>

        <div className="relative z-10 h-full w-full flex flex-col justify-between p-6 md:p-12 lg:p-16">
          <div className="max-w-2xl">
            <h2 className="font-heading text-background-50 text-4xl md:text-6xl lg:text-7xl font-medium leading-[1.05] lowercase">
              静かな心で、<br />帰る家を。
            </h2>
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <Link
              to="/booking"
              className="group inline-flex items-center justify-between gap-3 bg-background-50 text-foreground-950 pl-6 pr-2 py-2.5 rounded-full w-fit hover:bg-background-100 transition-colors"
            >
              <span className="text-sm font-medium whitespace-nowrap">予約をはじめる</span>
              <span className="w-9 h-9 flex items-center justify-center rounded-full bg-foreground-950 text-background-50">
                <i className="ri-arrow-right-line"></i>
              </span>
            </Link>

            <p className="text-background-100 text-sm md:text-base leading-relaxed max-w-xs md:text-right">
              最短24時間で初回訪問可能。<br />
              サブスクなし・しばりなし。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}