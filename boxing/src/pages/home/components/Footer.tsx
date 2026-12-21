import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative bg-ink-900 text-bone lg:pl-16 border-t border-bone/10">
      <div className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
          <div className="col-span-2">
            <div className="font-display text-3xl tracking-tight leading-none">
              RUST<span className="text-spray">RIOT</span>
              <span className="font-sans text-xs tracking-widest text-bone/50 ml-2">ボクシング</span>
            </div>
            <p className="font-mono text-xs tracking-widest text-bone/50 mt-3">東京の夜を、鍛える。</p>
            <p className="font-sans text-sm text-bone/60 mt-6 max-w-sm leading-relaxed">
              渋谷と神保町の地下にあるボクシングジム。初心者、キッズ、女性、プロ志望まで、7つのクラスで平日の夜と週末の朝を埋めています。
            </p>
            <div className="mt-6 space-y-1 font-sans text-xs text-bone/50 leading-relaxed">
              <p>渋谷スタジオ：〒000-0000 東京都渋谷区〇〇1-2-3 B1</p>
              <p>神保町スタジオ：〒000-0000 東京都千代田区〇〇1-2-3 2F</p>
              <p>電話：03-0000-0000（受付 10:00 - 21:00）</p>
            </div>
          </div>
          <div>
            <h4 className="font-mono text-[11px] tracking-widest text-spray mb-4">
              <Link to="/classes" className="hover:text-spray cursor-pointer">練習する</Link>
            </h4>
            <ul className="space-y-2 font-sans text-sm text-bone/70">
              <li><Link to="/classes" className="hover:text-spray cursor-pointer">全クラス一覧</Link></li>
              <li><Link to="/classes?class=first-boxing" className="hover:text-spray cursor-pointer">はじめてのボクシング</Link></li>
              <li><Link to="/classes?class=mitt-work" className="hover:text-spray cursor-pointer">ミット打ち</Link></li>
              <li><Link to="/classes?class=kids-boxing" className="hover:text-spray cursor-pointer">キッズボクシング</Link></li>
              <li><Link to="/classes?class=womens-boxing" className="hover:text-spray cursor-pointer">女性限定クラス</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-mono text-[11px] tracking-widest text-spray mb-4">
              <Link to="/#manifesto" className="hover:text-spray cursor-pointer">ジムについて</Link>
            </h4>
            <ul className="space-y-2 font-sans text-sm text-bone/70">
              <li><Link to="/#manifesto" className="hover:text-spray cursor-pointer">理念</Link></li>
              <li><Link to="/coaches" className="hover:text-spray cursor-pointer">コーチ紹介</Link></li>
              <li><Link to="/#join" className="hover:text-spray cursor-pointer">入会のご案内</Link></li>
              <li><Link to="/#join" className="hover:text-spray cursor-pointer">料金プラン</Link></li>
              <li><Link to="/#join" className="hover:text-spray cursor-pointer">アクセス</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-14 pt-6 border-t border-bone/10">
          <div className="font-mono text-[10px] tracking-widest text-bone/40">
            © 2026 RUSTRIOT BOXING CLUB · 東京都渋谷区〇〇1-2-3
          </div>
          <div className="flex items-center gap-4 text-bone/50">
            <a href="#" rel="nofollow" aria-label="Instagram" className="hover:text-spray cursor-pointer"><i className="ri-instagram-line text-lg" /></a>
            <a href="#" rel="nofollow" aria-label="TikTok" className="hover:text-spray cursor-pointer"><i className="ri-tiktok-line text-lg" /></a>
            <a href="#" rel="nofollow" aria-label="YouTube" className="hover:text-spray cursor-pointer"><i className="ri-youtube-line text-lg" /></a>
            <a href="#" rel="nofollow" aria-label="LINE" className="hover:text-spray cursor-pointer"><i className="ri-line-line text-lg" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}