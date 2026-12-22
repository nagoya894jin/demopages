import LogoMark from './LogoMark';
import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

// デモ一覧(このデモの1つ上の階層)。例: /demopages/manufacturing/ → /demopages/
const DEMO_LIST_URL = __BASE_PATH__.replace(/[^/]+\/$/, '');

interface NavigationProps {
  activePage?: string;
}

export default function Navigation({ activePage }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const goToAccess = () => {
    setIsMobileMenuOpen(false);
    navigate('/');
    setTimeout(() => {
      const el = document.getElementById('access');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { to: '/', label: 'ホーム', id: 'home' },
    { to: '/company', label: '会社案内', id: 'company' },
    { to: '/products', label: '製品情報', id: 'products' },
    { to: '/equipment', label: '設備情報', id: 'equipment' },
    { to: '/quality', label: '品質・環境', id: 'quality' },
    { to: '/recruit', label: '採用情報', id: 'recruit' },
    { to: '/privacy', label: '個人情報保護方針', id: 'privacy' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
        <div className="px-4 md:px-8 py-3 md:py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" onClick={scrollToTop} className="flex items-center gap-2">
              <LogoMark className="h-8 md:h-10 w-auto" />
              <span
                className={`text-sm md:text-xl lg:text-lg xl:text-xl whitespace-nowrap font-bold transition-colors ${isScrolled ? 'text-gray-900' : 'text-white'}`}
                style={{ fontFamily: '"Noto Sans JP", "Hiragino Kaku Gothic ProN", "Hiragino Sans", sans-serif', letterSpacing: '0.05em' }}
              >
                株式会社 ミナモ軽金属
              </span>
            </Link>

            <a
              href={DEMO_LIST_URL}
              className={`ml-auto mr-2 lg:mr-6 inline-flex items-center h-11 text-xs underline underline-offset-4 whitespace-nowrap transition-colors ${isScrolled ? 'text-gray-700 hover:text-[#1A4B8C]' : 'text-white hover:text-white/80'}`}
            >
              デモ一覧へ戻る
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-3 xl:gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  to={link.to}
                  onClick={scrollToTop}
                  className={`text-sm font-medium transition-colors whitespace-nowrap ${
                    activePage === link.id
                      ? isScrolled ? 'text-[#1A4B8C] font-bold' : 'text-white font-bold'
                      : isScrolled ? 'text-gray-700 hover:text-[#1A4B8C]' : 'text-white hover:text-white/80'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={goToAccess}
                className={`text-sm font-medium transition-colors whitespace-nowrap bg-transparent border-none cursor-pointer ${isScrolled ? 'text-gray-700 hover:text-[#1A4B8C]' : 'text-white hover:text-white/80'}`}
              >
                アクセス
              </button>
            </div>

            {/* Hamburger Button */}
            <button
              className={`lg:hidden w-10 h-10 flex items-center justify-center rounded-lg transition-colors cursor-pointer ${isScrolled ? 'text-gray-800 hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="メニュー"
            >
              <i className={`${isMobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/40" onClick={() => setIsMobileMenuOpen(false)}>
          <div
            className="absolute top-0 right-0 w-72 h-full bg-white shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <span className="text-lg font-bold text-gray-900">メニュー</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 cursor-pointer"
              >
                <i className="ri-close-line text-xl text-gray-600"></i>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  to={link.to}
                  onClick={scrollToTop}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    activePage === link.id
                      ? 'bg-[#1A4B8C]/10 text-[#1A4B8C] font-bold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={goToAccess}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 bg-transparent border-none cursor-pointer text-left"
              >
                アクセス
              </button>
            </div>
            <div className="px-6 py-4 border-t border-gray-100">
              <p className="text-xs text-gray-400 text-center">© 2026 MINAMO LIGHT METALS CO., LTD.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
