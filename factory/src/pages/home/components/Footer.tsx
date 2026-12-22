import WaveDivider from './WaveDivider';

const navItems = [
  { label: 'TOP', href: '#top' },
  { label: '私たちについて', href: '#about' },
  { label: '仕事紹介・働く仲間の声', href: '#voice' },
  { label: '社員座談会', href: '#roundtable' },
  { label: '研修制度・福利厚生', href: '#workstyle' },
  { label: '採用情報', href: '#recruit' },
];

const legalLinks = [
  { label: 'コーポレートサイト', href: '#', external: true },
  { label: 'プライバシーポリシー', href: '#', external: true },
  { label: '特定個人情報の適正な取扱いに関する基本ポリシー', href: '#', external: true },
  { label: 'サイトポリシー', href: '#', external: true },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Wave footer: #f2f3f5 → #e8ecf3 */}
      <WaveDivider type="wave-footer" fillColor="#e8ecf3" bgColor="#f2f3f5" />

      {/*
        l-footer
        オリジナル: background と border-top で区切り
      */}
      <footer
        className="relative overflow-hidden"
        style={{ background: '#e8ecf3', borderTop: '1px solid #d4dae8' }}
      >
        <div className="max-w-[1160px] mx-auto px-6 lg:px-10 pt-10 pb-8">

          {/*
            p-footer-content__corp-logo: img width=128px
            p-footer-content__corp-name: font-size:12px, color:#888
          */}
          <div className="mb-7">
            <div className="mb-1">
              <span
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 900,
                  fontSize: '20px',
                  color: '#00205B',
                  letterSpacing: '-0.01em',
                  display: 'block',
                  lineHeight: 1,
                  marginBottom: '5px',
                }}
              >
                NAGINO
              </span>
            </div>
            <p
              style={{
                fontFamily: 'Noto Sans JP, sans-serif',
                fontSize: '13px',
                fontWeight: 400,
                color: '#888888',
                letterSpacing: '0.04em',
                lineHeight: 1.5,
                margin: 0,
              }}
            >
              ナギノ機械工業 新卒採用サイト
            </p>
          </div>

          {/*
            p-footer-sitemap
            オリジナル: ul flex wrap, gap-x:24px
            Computed: font-size:13px, letter-spacing:0.03em, color:#555
          */}
          <nav className="mb-8" aria-label="フッターナビゲーション">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navItems.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => handleNavClick(item.href)}
                    className="whitespace-nowrap cursor-pointer transition-colors duration-200 hover:text-[#00205B]"
                    style={{
                      fontFamily: 'Noto Sans JP, sans-serif',
                      fontSize: '14px',
                      fontWeight: 400,
                      color: '#555555',
                      letterSpacing: '0.03em',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      lineHeight: 1.6,
                    }}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Divider */}
          <div style={{ borderTop: '1px solid #c8d0df', marginBottom: '20px' }} />

          {/*
            p-footer-menu + l-footer__copyright
            Computed:
              menu links: font-size:11px, color:#999, letter-spacing:0.02em
              copyright: font-size:11px, color:#aaa
          */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="transition-colors duration-200 hover:text-[#555555]"
                    style={{
                      fontFamily: 'Noto Sans JP, sans-serif',
                      fontSize: '13px',
                      fontWeight: 400,
                      color: '#999999',
                      letterSpacing: '0.02em',
                      textDecoration: 'none',
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <small
              style={{
                fontFamily: 'Noto Sans JP, sans-serif',
                fontSize: '12px',
                fontWeight: 400,
                color: '#aaaaaa',
                letterSpacing: '0.02em',
                whiteSpace: 'nowrap',
              }}
            >
              Copyright &copy; NAGINO（架空の会社です） All rights reserved.
            </small>
          </div>
        </div>
      </footer>
    </div>
  );
}