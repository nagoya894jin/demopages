import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '@/pages/home/home.css';

export default function NotFound() {
  useEffect(() => {
    document.title = 'ページが見つかりません｜FOLD.';
  }, []);

  return (
    <main className="min-h-screen bg-[#F5F1EB] text-[#171515] flex items-center">
      <div className="fold-shell w-full py-24">
        <p className="fold-label text-[#8A8580]">404</p>
        <h1 className="mt-5 fold-serif uppercase leading-[0.92] tracking-[-0.03em] text-[13vw] sm:text-[9vw] lg:text-[6rem]">
          この棚には、<br /><span className="italic">何もありません。</span>
        </h1>
        <p className="mt-6 max-w-[420px] text-[15px] leading-[1.75] text-[#45403c]">
          お探しのページは移転したか、削除された可能性があります。パンと焼き菓子は、コレクションにございます。
        </p>
        <nav className="mt-10 flex flex-wrap gap-x-8 gap-y-3" aria-label="ページ案内">
          <Link to="/" className="fold-label fold-link whitespace-nowrap cursor-pointer">ホームへ戻る</Link>
          <Link to="/collection" className="fold-label fold-link whitespace-nowrap cursor-pointer">コレクションを見る</Link>
        </nav>
      </div>
    </main>
  );
}