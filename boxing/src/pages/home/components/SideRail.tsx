import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const SECTIONS = [
  { id: "hero", label: "00 / ジム" },
  { id: "proof", label: "01 / 実績" },
  { id: "programs", label: "02 / クラス" },
  { id: "manifesto", label: "03 / 理念" },
  { id: "coaches", label: "04 / コーチ" },
  { id: "join", label: "05 / 入会" },
];

export default function SideRail() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const navigate = useNavigate();

  const jump = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else navigate(`/#${id}`);
  };

  return (
    <aside
      aria-label="セクション一覧"
      className="hidden lg:flex fixed left-0 top-0 h-screen w-16 z-40 flex-col items-center justify-between py-6 border-r border-white/5 bg-ink-950/60 backdrop-blur-sm"
    >
      <Link to="/#hero" className="font-display text-spray text-lg rotate-180 [writing-mode:vertical-rl] tracking-widest cursor-pointer whitespace-nowrap">
        RUSTRIOT
      </Link>

      <nav className="flex flex-col gap-6 items-center">
        {SECTIONS.map((s) => {
          const isActive = active === s.id;
          return (
            <button
              key={s.id}
              onClick={() => jump(s.id)}
              className="group flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span
                className={`h-px transition-all duration-300 ${
                  isActive ? "w-8 bg-spray" : "w-3 bg-white/30 group-hover:w-6 group-hover:bg-white/70"
                }`}
              />
              <span
                className={`font-mono text-[10px] tracking-widest [writing-mode:vertical-rl] rotate-180 transition-colors ${
                  isActive ? "text-spray" : "text-white/40 group-hover:text-white/80"
                }`}
              >
                {s.label}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="flex flex-col items-center gap-3">
        <span className="h-10 w-px bg-white/10" />
        <i className="ri-instagram-line text-white/50 hover:text-spray transition-colors cursor-pointer" />
        <i className="ri-tiktok-line text-white/50 hover:text-spray transition-colors cursor-pointer" />
        <i className="ri-spotify-line text-white/50 hover:text-spray transition-colors cursor-pointer" />
      </div>
    </aside>
  );
}