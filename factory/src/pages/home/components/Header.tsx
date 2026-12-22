import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { DEMO_LIST_URL } from '@/components/feature/DemoNotice';

const navItems = [
  { label: 'TOP', href: '#top' },
  { label: '私たちについて', href: '#about' },
  { label: '仕事紹介・働く仲間の声', href: '#voice' },
  { label: '社員座談会', href: '#roundtable' },
  { label: '研修制度・福利厚生', href: '#workstyle' },
  { label: '採用情報', href: '#recruit' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    if (isHome) {
      const id = href.replace('#', '');
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/${href}`);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 header-base${scrolled ? ' header-scrolled' : ''}`}
      >
        {/* ── Inner container: matches original l-header__inner ── */}
        <div className="w-full px-6 lg:px-10" style={{ maxWidth: '100%' }}>
          <div className="p-header flex items-center h-[56px] lg:h-[72px]" style={{ maxWidth: '1400px', margin: '0 auto' }}>

            {/* Hamburger (Mobile) — left side like original */}
            <button
              className="lg:hidden flex flex-col gap-[5px] p-2 mr-3 cursor-pointer flex-shrink-0"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="メニューを開く"
              aria-expanded={menuOpen}
              style={{ background: 'none', border: 'none' }}
            >
              <span className={`block w-[22px] h-[2px] bg-[#00205B] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`block w-[22px] h-[2px] bg-[#00205B] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-[22px] h-[2px] bg-[#00205B] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
            </button>

            {/* Logo — p-header-logo: width 128px on desktop */}
            <div className="flex-shrink-0">
              <a
                href={isHome ? '#top' : '/'}
                onClick={(e) => {
                  e.preventDefault();
                  if (isHome) {
                    const el = document.getElementById('top');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    navigate('/');
                  }
                }}
                className="flex flex-col leading-none gap-[3px] cursor-pointer no-underline"
              >
                {/* Logo mark: Montserrat Black, mimics SVG logo */}
                <div
                  className="flex items-baseline gap-0 leading-none"
                  style={{ width: '128px' }}
                >
                  <span
                    style={{
                      fontFamily: 'Montserrat, sans-serif',
                      fontWeight: 900,
                      fontSize: '22px',
                      color: '#00205B',
                      letterSpacing: '-0.01em',
                      lineHeight: 1,
                    }}
                  >
                    NAGINO
                  </span>
                </div>
                {/* RECRUITING SITE — matches SVG width ~95px */}
                <span
                  style={{
                    fontFamily: 'Montserrat, sans-serif',
                    fontWeight: 500,
                    fontSize: '9px',
                    color: '#00205B',
                    letterSpacing: '0.22em',
                    lineHeight: 1,
                    textTransform: 'uppercase',
                  }}
                >
                  RECRUITING SITE
                </span>
              </a>
            </div>

            <a
              href={DEMO_LIST_URL}
              className="hidden lg:inline-flex items-center h-11 ml-2 text-xs text-[#333333] hover:text-[#00205B] underline underline-offset-4 whitespace-nowrap"
            >
              デモ一覧へ戻る
            </a>

            {/* Desktop Nav — p-header-nav centered flex */}
            <nav className="hidden lg:flex items-center flex-1 justify-center px-1 xl:px-4">
              <ul className="flex items-center gap-0">
                {navItems.map((item) => (
                  <li key={item.label}>
                    <button
                      onClick={() => handleNavClick(item.href)}
                      className="px-[5px] xl:px-[10px] py-2 whitespace-nowrap cursor-pointer transition-colors duration-200 text-[#333333] hover:text-[#00205B]"
                      style={{
                        fontFamily: 'Noto Sans JP, sans-serif',
                        fontSize: '14px',
                        fontWeight: 500,
                        letterSpacing: '0.02em',
                        background: 'none',
                        border: 'none',
                        lineHeight: 1.5,
                      }}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* CTA Button — c-header-entry-button */}
            <div className="ml-auto flex items-center flex-shrink-0">
              <a
                href={isHome ? '#recruit' : '/#recruit'}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#recruit');
                }}
                className="whitespace-nowrap flex items-center cursor-pointer entry-btn"
                style={{
                  background: '#870004', // original site's red → we use navy
                  backgroundColor: '#00205B',
                  color: '#ffffff',
                  fontFamily: 'Noto Sans JP, sans-serif',
                  fontSize: '14px',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  padding: '10px clamp(12px, 4vw, 20px) 10px clamp(14px, 4.5vw, 24px)',
                  gap: '8px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  textDecoration: 'none',
                  borderRadius: '0',
                  transition: 'background 0.3s',
                  lineHeight: 1.4,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#003080')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#00205B')}
              >
                <span>応募する</span>
                {/* Arrow icon — original uses a red circle with white arrow */}
                <span
                  className="flex items-center justify-center rounded-full flex-shrink-0"
                  style={{
                    width: '22px',
                    height: '22px',
                    background: 'rgba(255,255,255,0.22)',
                  }}
                >
                  <i className="ri-arrow-right-line" style={{ fontSize: '12px', color: '#ffffff' }}></i>
                </span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#f2f3f5] flex flex-col transition-all duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="h-14 flex items-center px-6 justify-between">
          {/* Logo in overlay */}
          <span
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 900,
              fontSize: '18px',
              color: '#00205B',
            }}
          >
            NAGINO
          </span>
          <button
            onClick={() => setMenuOpen(false)}
            className="text-[#00205B] cursor-pointer w-8 h-8 flex items-center justify-center"
            style={{ background: 'none', border: 'none' }}
          >
            <i className="ri-close-line text-2xl"></i>
          </button>
        </div>
        <nav className="flex-1 flex flex-col items-center justify-center gap-7">
          {navItems.map((item, i) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.href)}
              className="text-[#00205B] font-medium tracking-widest cursor-pointer transition-opacity hover:opacity-70"
              style={{
                fontFamily: 'Noto Sans JP, sans-serif',
                fontSize: '15px',
                letterSpacing: '0.12em',
                background: 'none',
                border: 'none',
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateY(0)' : 'translateY(10px)',
                transition: `opacity 0.4s ease ${i * 0.05 + 0.1}s, transform 0.4s ease ${i * 0.05 + 0.1}s`,
              }}
            >
              {item.label}
            </button>
          ))}
          <a
            href={isHome ? '#recruit' : '/#recruit'}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#recruit');
            }}
            className="mt-4 bg-[#00205B] text-white font-medium px-10 py-3 text-sm tracking-widest whitespace-nowrap hover:bg-[#003080] transition-colors duration-200"
            style={{ fontFamily: 'Noto Sans JP, sans-serif', fontSize: '14px', borderRadius: '0' }}
          >
            応募する
          </a>
        </nav>
      </div>
    </>
  );
}