import LogoMark from './LogoMark';
import { Link, useNavigate } from 'react-router-dom';

export default function Footer() {
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToAccess = () => {
    navigate('/');
    setTimeout(() => {
      const el = document.getElementById('access');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  return (
    <footer className="bg-[#2A2A2A] text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-10 md:mb-12">
          <div className="col-span-2 md:col-span-1">
            <LogoMark className="h-10 md:h-12 w-auto mb-4" />
            <p className="text-gray-400 text-sm leading-relaxed">アルミニウムダイカスト専門メーカー</p>
          </div>

          <div>
            <h4 className="text-base font-bold mb-4">会社情報</h4>
            <ul className="space-y-2">
              <li><Link to="/company" onClick={scrollToTop} className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">会社案内</Link></li>
              <li><Link to="/quality" onClick={scrollToTop} className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">品質・環境方針</Link></li>
              <li><button onClick={goToAccess} className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer bg-transparent border-none">アクセス</button></li>
              <li><Link to="/privacy" onClick={scrollToTop} className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">個人情報保護方針</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-bold mb-4">製品・設備</h4>
            <ul className="space-y-2">
              <li><Link to="/products" onClick={scrollToTop} className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">製品情報</Link></li>
              <li><Link to="/equipment" onClick={scrollToTop} className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">設備情報</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-bold mb-4">採用情報</h4>
            <ul className="space-y-2">
              <li><Link to="/recruit" onClick={scrollToTop} className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">募集職種</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 md:pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-gray-400 text-xs md:text-sm">© 2026 MINAMO LIGHT METALS CO., LTD. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
