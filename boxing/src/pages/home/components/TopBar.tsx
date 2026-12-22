import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// デモ一覧(このデモの1つ上の階層)。例: /demopages/boxing/ → /demopages/
const DEMO_LIST_URL = __BASE_PATH__.replace(/[^/]+\/$/, "");

export default function TopBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 lg:pl-16 transition-colors duration-300 ${
        scrolled ? "bg-ink-950/85 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 md:px-12">
        {/* H1 wraps logo per SEO rules */}
        <h1 className="font-display text-2xl tracking-tightest leading-none lg:hidden">
          <Link to="/" className="text-bone cursor-pointer inline-flex items-baseline gap-2">
            RUST<span className="text-spray">RIOT</span>
            <span className="font-sans text-[10px] tracking-widest text-bone/50">ボクシング</span>
          </Link>
        </h1>

        <a
          href={DEMO_LIST_URL}
          className="inline-flex items-center gap-1 h-11 ml-auto mr-2 md:mr-0 lg:ml-0 font-sans text-xs text-bone underline underline-offset-4 hover:text-spray transition-colors cursor-pointer whitespace-nowrap"
        >
          <i className="hidden sm:inline ri-arrow-left-line" aria-hidden="true" /> デモ一覧へ戻る
        </a>

        {/* Off-grid: nav pushed hard right, asymmetric */}
        <nav className="hidden md:flex items-center gap-8 ml-auto mr-6">
          <Link to="/" className="font-mono text-xs uppercase tracking-widest text-white/70 hover:text-spray transition-colors cursor-pointer whitespace-nowrap">ホーム</Link>
          <Link to="/classes" className="font-mono text-xs uppercase tracking-widest text-white/70 hover:text-spray transition-colors cursor-pointer whitespace-nowrap">クラス</Link>
          <Link to="/coaches" className="font-mono text-xs uppercase tracking-widest text-white/70 hover:text-spray transition-colors cursor-pointer whitespace-nowrap">コーチ</Link>
        </nav>

        <Link
          to="/classes"
          className="hidden sm:inline-flex items-center gap-2 bg-spray text-ink-950 font-display text-xs tracking-wider px-4 py-2 border-2 border-bone hover:bg-bone hover:text-ink-950 transition-colors cursor-pointer whitespace-nowrap"
        >
          体験を予約 <i className="ri-arrow-right-up-line" />
        </Link>

        <button
          aria-label="メニューを開く"
          onClick={() => setOpen((o) => !o)}
          className="md:hidden w-10 h-10 flex items-center justify-center text-bone cursor-pointer"
        >
          <i className={open ? "ri-close-line text-2xl" : "ri-menu-line text-2xl"} />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-ink-950 border-t border-white/10 px-6 py-6 flex flex-col gap-4">
          <Link to="/" onClick={() => setOpen(false)} className="font-display text-xl text-bone hover:text-spray cursor-pointer">
            ホーム
          </Link>
          <Link to="/classes" onClick={() => setOpen(false)} className="font-display text-xl text-bone hover:text-spray cursor-pointer">
            クラス
          </Link>
          <Link to="/coaches" onClick={() => setOpen(false)} className="font-display text-xl text-bone hover:text-spray cursor-pointer">
            コーチ
          </Link>
          <Link to="/#join" onClick={() => setOpen(false)} className="font-display text-xl text-bone hover:text-spray cursor-pointer">
            体験予約
          </Link>
        </div>
      )}
    </header>
  );
}