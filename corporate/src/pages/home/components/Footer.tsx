const Footer = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#0e1a26] py-16 md:py-20 px-8 md:px-12 relative overflow-hidden">
      {/* subtle dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle, #4a7a9b 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      {/* top edge glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#3a6080]/60 to-transparent" />

      <div className="relative w-full">
        {/* Top row */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-0 justify-between mb-16">
          {/* Brand */}
          <div className="lg:w-64">
            <h2 className="font-black text-4xl md:text-5xl text-white mb-6">TASKS.</h2>
            <div className="w-12 h-px bg-white/20 mb-6" />
            <p className="text-sm text-white/50 leading-relaxed mb-6 max-w-xs">
              速く動き、しっかり考えるチームのためのタスク管理プラットフォーム。
            </p>
            <div className="flex items-center gap-3">
              {[
                { href: 'https://www.instagram.com', icon: 'ri-instagram-line' },
                { href: 'https://www.linkedin.com', icon: 'ri-linkedin-line' },
                { href: 'https://www.twitter.com', icon: 'ri-twitter-x-line' },
              ].map((s) => (
                <a
                  key={s.icon}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer nofollow"
                  className="w-8 h-8 flex items-center justify-center rounded-lg border border-white/10 text-white/40 hover:text-white hover:border-white/30 hover:bg-white/10 transition-all duration-300 cursor-pointer"
                >
                  <i className={`${s.icon} text-base`} />
                </a>
              ))}
            </div>
          </div>

          {/* Menu */}
          <div>
            <p className="text-xs font-bold tracking-widest text-white/30 uppercase mb-5">メニュー</p>
            <nav className="flex flex-col gap-3">
              {[
                { label: 'ホーム', id: 'hero' },
                { label: '機能', id: 'features' },
                { label: 'サービス', id: 'plans' },
                { label: 'お問い合わせ', id: 'contact' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className="text-sm text-white/50 hover:text-white transition-colors text-left cursor-pointer whitespace-nowrap"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Legal */}
          <div>
            <p className="text-xs font-bold tracking-widest text-white/30 uppercase mb-5">規約・情報</p>
            <div className="flex flex-col gap-3">
              {['プライバシーポリシー', '利用規約', 'Cookieポリシー', 'アクセシビリティ'].map((p) => (
                <a
                  key={p}
                  href="#"
                  className="text-sm text-white/50 hover:text-white transition-colors whitespace-nowrap"
                >
                  {p}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-bold tracking-widest text-white/30 uppercase mb-5">お問い合わせ</p>
            <div className="flex flex-col gap-2">
              <a href="mailto:hello@tasks.jp" className="text-sm text-white/50 hover:text-white transition-colors">
                hello@tasks.jp
              </a>
              <p className="text-sm text-white/50">03-6800-2400</p>
              <p className="text-sm text-white/50">〒103-0027 東京都中央区日本橋2-1-1</p>
              <p className="text-sm text-white/50">日本橋ビル 8階</p>
            </div>
          </div>

          {/* Follow */}
          <div>
            <p className="text-xs font-bold tracking-widest text-white/30 uppercase mb-5">SNS</p>
            <div className="flex flex-col gap-3">
              {[
                { label: 'Instagram', href: 'https://www.instagram.com' },
                { label: 'LinkedIn', href: 'https://www.linkedin.com' },
                { label: 'X (Twitter)', href: 'https://www.twitter.com' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer nofollow"
                  className="text-sm text-white/50 hover:text-white transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <p className="text-xs text-white/25">
            © 2026 TASKS. All rights reserved.
          </p>
          <p className="text-xs text-white/25">
            動き続けるチームのために。
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
