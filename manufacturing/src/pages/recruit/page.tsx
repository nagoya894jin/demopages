import { useState, useEffect } from 'react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import ContactFloatingButton from '../../components/ContactFloatingButton';
import ContactFormModal from '../../components/ContactFormModal';

export default function RecruitPage() {
  const [formData, setFormData] = useState({
    name: '',
    furigana: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    // デモのため、どこにも送信しない
    e.preventDefault();
    setFormStatus('success');
    setFormData({ name: '', furigana: '', email: '', phone: '', position: '', experience: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation activePage="recruit" />

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-32 pb-16 md:pb-24">
        <div className="absolute inset-0">
          <img
            src={__BASE_PATH__ + 'images/recruit-hero.jpg'}
            alt="採用情報"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-[#0d1f3c]/75"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center text-white">
            <div className="inline-block px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-4 md:mb-6">RECRUIT</div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black mb-4 md:mb-6">採用情報</h1>
            <p className="text-base md:text-xl text-white/90">ものづくりの未来を共に</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center mb-12 md:mb-24">
            <div>
              <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-5 md:mb-6 leading-tight">
                ものづくりの<br />
                未来を共に
              </h2>
              <p className="text-gray-600 text-sm md:text-lg leading-relaxed mb-6 md:mb-8">
                ミナモ軽金属では、一緒に働く仲間を募集しています。未経験者も歓迎。充実した福利厚生で、あなたのキャリアをサポートします。
              </p>
              <div className="grid grid-cols-3 gap-3 md:gap-4">
                <div className="bg-gray-50 rounded-xl p-3 md:p-4 text-center">
                  <div className="text-[#1A4B8C] font-black text-lg md:text-2xl mb-1">未経験</div>
                  <div className="text-gray-600 text-xs md:text-sm">歓迎</div>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 md:p-4 text-center">
                  <div className="text-[#1A4B8C] font-black text-lg md:text-2xl mb-1">121日</div>
                  <div className="text-gray-600 text-xs md:text-sm">年間休日</div>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 md:p-4 text-center">
                  <div className="text-[#1A4B8C] font-black text-lg md:text-2xl mb-1">食事</div>
                  <div className="text-gray-600 text-xs md:text-sm">補助制度</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src={__BASE_PATH__ + 'images/inspection.jpg'}
                alt="採用情報"
                className="w-full h-72 md:h-[600px] object-cover rounded-3xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 募集職種 */}
      <section className="py-12 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 md:mb-16">
            <div className="inline-block px-4 py-1 bg-[#1A4B8C]/10 rounded-full text-[#1A4B8C] text-sm font-medium mb-3 md:mb-4">POSITIONS</div>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-3 md:mb-4">募集職種</h2>
            <p className="text-gray-600 text-sm md:text-lg">あなたのスキルと経験を活かせるポジションをご用意しています</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
            {[
              {
                color: 'from-[#1A4B8C] to-[#2d5fa3]',
                icon: 'ri-settings-3-line',
                iconColor: 'text-[#1A4B8C]',
                iconBg: 'bg-[#1A4B8C]/10',
                title: '生産技術職',
                desc: 'ダイカスト製品の生産工程の改善・管理を担当します。品質向上や生産効率化に向けた技術的な取り組みをリードしていただきます。',
                items: ['生産工程の管理・改善', '設備、金型の保全・メンテナンス', '未経験者歓迎・研修制度あり'],
              },
              {
                color: 'from-[#2d5fa3] to-[#4CAF50]',
                icon: 'ri-tools-line',
                iconColor: 'text-[#4CAF50]',
                iconBg: 'bg-[#4CAF50]/10',
                title: 'ダイカストオペレーター',
                desc: 'ダイカストマシンを操作し、アルミニウム製品の鋳造を担当します。機械の操作から品質チェックまで幅広く携わっていただきます。',
                items: ['ダイカストマシンの操作', '製品の品質チェック', '未経験者歓迎・OJT研修あり'],
              },
              {
                color: 'from-[#4CAF50] to-[#66bb6a]',
                icon: 'ri-shield-check-line',
                iconColor: 'text-[#1A4B8C]',
                iconBg: 'bg-[#1A4B8C]/10',
                title: '品質管理職',
                desc: '製品の品質基準の策定・管理を担当します。検査業務や品質改善活動を通じて、高品質な製品づくりを支えていただきます。',
                items: ['製品検査・品質基準の管理', '品質改善活動の推進', '資格取得支援制度あり'],
              },
            ].map((pos, i) => (
              <div key={i} className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className={`h-3 bg-gradient-to-r ${pos.color}`}></div>
                <div className="p-6 md:p-8">
                  <div className={`w-12 h-12 md:w-16 md:h-16 ${pos.iconBg} rounded-2xl flex items-center justify-center mb-4 md:mb-6`}>
                    <i className={`${pos.icon} text-2xl md:text-3xl ${pos.iconColor}`}></i>
                  </div>
                  <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2 md:mb-3">{pos.title}</h3>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4 md:mb-6">{pos.desc}</p>
                  <div className="space-y-2">
                    {pos.items.map((item, j) => (
                      <div key={j} className="flex items-center gap-2 text-xs md:text-sm text-gray-600">
                        <i className="ri-check-line text-[#4CAF50]"></i>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 福利厚生 */}
      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 md:mb-16">
            <div className="inline-block px-4 py-1 bg-[#4CAF50]/10 rounded-full text-[#4CAF50] text-sm font-medium mb-3 md:mb-4">BENEFITS</div>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-3 md:mb-4">福利厚生</h2>
            <p className="text-gray-600 text-sm md:text-lg">社員が安心して長く働けるよう、充実した制度を整えています</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { grad: 'from-[#1A4B8C] to-[#2d5fa3]', icon: 'ri-calendar-check-line', num: '121日', label: '年間休日', desc: '土日祝日を中心にしっかり休める環境を整えています' },
              { grad: 'from-[#4CAF50] to-[#66bb6a]', icon: 'ri-restaurant-line', num: '食事', label: '補助制度', desc: '社員食堂・食事補助により毎日の食事をサポートします' },
              { grad: 'from-[#2d5fa3] to-[#1A4B8C]', icon: 'ri-heart-pulse-line', num: '保険', label: '各種完備', desc: '健康保険・厚生年金・雇用保険・労災保険を完備しています' },
              { grad: 'from-[#66bb6a] to-[#4CAF50]', icon: 'ri-award-line', num: '資格', label: '取得の推奨', desc: '業務に関連する資格取得を会社が積極的に支援します' },
            ].map((b, i) => (
              <div key={i} className={`bg-gradient-to-br ${b.grad} rounded-2xl md:rounded-3xl p-5 md:p-8 text-white text-center hover:scale-105 transition-transform`}>
                <div className="w-12 h-12 md:w-16 md:h-16 bg-white/20 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-5">
                  <i className={`${b.icon} text-2xl md:text-3xl text-white`}></i>
                </div>
                <div className="text-2xl md:text-4xl font-black mb-1 md:mb-2">{b.num}</div>
                <div className="text-white/80 font-medium text-sm md:text-lg mb-2 md:mb-3">{b.label}</div>
                <p className="text-white/70 text-xs md:text-sm leading-relaxed hidden md:block">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Message / Process */}
      <section className="py-12 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 md:mb-6">採用フロー</h2>
            <p className="text-gray-600 text-sm md:text-lg">ミナモ軽金属の採用プロセス</p>
          </div>

          {/* Mobile: vertical flow */}
          <div className="block md:hidden space-y-4 mb-10">
            {[
              { n: '1', icon: 'ri-mail-send-line', color: 'from-[#1A4B8C] to-[#2d5fa3]', title: '応募', desc: 'お電話またはメールにてご応募ください。' },
              { n: '2', icon: 'ri-file-list-3-line', color: 'from-[#1A4B8C] to-[#2d5fa3]', title: '書類選考', desc: '結果は1週間以内にご連絡いたします。' },
              { n: '3', icon: 'ri-user-voice-line', color: 'from-[#2d5fa3] to-[#4CAF50]', title: '面接', desc: '1〜2回の面接を実施いたします。' },
              { n: '4', icon: 'ri-thumb-up-line', color: 'from-[#4CAF50] to-[#66bb6a]', title: '内定', desc: '入社準備について丁寧にサポートいたします。' },
            ].map((step, i) => (
              <div key={i} className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm">
                <div className={`w-12 h-12 bg-gradient-to-br ${step.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white font-black text-xl">{step.n}</span>
                </div>
                <div>
                  <h3 className="text-base font-black text-gray-900">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: horizontal flow */}
          <div className="hidden md:block relative mb-16">
            <div className="absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-[#1A4B8C] via-[#2d5fa3] to-[#4CAF50]"></div>
            <div className="grid grid-cols-4 gap-8 relative">
              {[
                { n: '1', icon: 'ri-mail-send-line', color: 'from-[#1A4B8C] to-[#2d5fa3]', iconColor: 'text-[#1A4B8C]', title: '応募', desc: 'お電話またはメールにてご応募ください。履歴書・職務経歴書をお送りいただきます。' },
                { n: '2', icon: 'ri-file-list-3-line', color: 'from-[#1A4B8C] to-[#2d5fa3]', iconColor: 'text-[#1A4B8C]', title: '書類選考', desc: '履歴書・職務経歴書による選考を実施。結果は1週間以内にご連絡いたします。' },
                { n: '3', icon: 'ri-user-voice-line', color: 'from-[#2d5fa3] to-[#4CAF50]', iconColor: 'text-[#2d5fa3]', title: '面接', desc: '1〜2回の面接を実施。あなたの経験やスキル、想いをお聞かせください。' },
                { n: '4', icon: 'ri-thumb-up-line', color: 'from-[#4CAF50] to-[#66bb6a]', iconColor: 'text-[#4CAF50]', title: '内定', desc: '入社日の調整や入社準備について丁寧にサポートいたします。' },
              ].map((step, i) => (
                <div key={i} className="text-center">
                  <div className="relative inline-block mb-6">
                    <div className={`w-24 h-24 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center shadow-xl relative z-10`}>
                      <span className="text-white font-black text-4xl">{step.n}</span>
                    </div>
                  </div>
                  <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <i className={`${step.icon} text-4xl ${step.iconColor}`}></i>
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#1A4B8C] to-[#2d5fa3] rounded-3xl p-6 md:p-12 text-white">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8 md:mb-12 pb-8 md:pb-12 border-b border-white/20">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0">
                    <i className="ri-time-line text-2xl md:text-3xl text-white"></i>
                  </div>
                  <div>
                    <h3 className="text-lg md:text-2xl font-black mb-1">選考期間について</h3>
                    <p className="text-white/80 text-xs md:text-sm leading-relaxed">
                      応募から内定までは通常2〜3週間程度です。<br />
                      選考の進捗状況は随時ご連絡いたします。
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <i className="ri-phone-line text-xl md:text-2xl"></i>
                  <div>
                    <div className="text-white/70 text-xs">お電話</div>
                    <div className="text-base md:text-lg font-bold whitespace-nowrap">000-000-0000</div>
                  </div>
                </div>
              </div>

              {/* 応募フォーム */}
              <div>
                <h3 className="text-2xl md:text-3xl font-black mb-2 text-center">採用応募フォーム</h3>
                <p className="text-white/80 text-center text-sm md:text-base mb-6 md:mb-8">下記フォームよりお気軽にご応募ください。</p>

                {formStatus === 'success' ? (
                  <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 md:p-10 text-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-[#4CAF50] rounded-full flex items-center justify-center mx-auto mb-4">
                      <i className="ri-check-line text-3xl md:text-4xl text-white"></i>
                    </div>
                    <h4 className="text-xl md:text-2xl font-black mb-2">ご応募ありがとうございます！</h4>
                    <p className="text-white/80 text-sm md:text-base">デモサイトのため、実際の送信は行われません。</p>
                    <button
                      onClick={() => setFormStatus('idle')}
                      className="mt-6 px-6 py-2 bg-white/20 hover:bg-white/30 rounded-full text-sm font-medium transition-all cursor-pointer whitespace-nowrap"
                    >
                      別の応募をする
                    </button>
                  </div>
                ) : (
                  <form
                                        id="recruit-application-form"
                    onSubmit={handleSubmit}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 md:p-8 space-y-4 md:space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-1">お名前 <span className="text-red-300">*</span></label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="山田 太郎"
                          className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/40 text-sm focus:outline-none focus:border-white/60 transition-colors" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-1">フリガナ <span className="text-red-300">*</span></label>
                        <input type="text" name="furigana" value={formData.furigana} onChange={handleChange} required placeholder="ヤマダ タロウ"
                          className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/40 text-sm focus:outline-none focus:border-white/60 transition-colors" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-1">メールアドレス <span className="text-red-300">*</span></label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="example@email.com"
                          className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/40 text-sm focus:outline-none focus:border-white/60 transition-colors" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-1">電話番号 <span className="text-red-300">*</span></label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="090-0000-0000"
                          className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/40 text-sm focus:outline-none focus:border-white/60 transition-colors" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-1">希望職種 <span className="text-red-300">*</span></label>
                        <select name="position" value={formData.position} onChange={handleChange} required
                          className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white text-sm focus:outline-none focus:border-white/60 transition-colors cursor-pointer appearance-none">
                          <option value="" className="text-gray-900">選択してください</option>
                          <option value="生産技術職" className="text-gray-900">生産技術職</option>
                          <option value="ダイカストオペレーター" className="text-gray-900">ダイカストオペレーター</option>
                          <option value="品質管理職" className="text-gray-900">品質管理職</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-1">経験年数</label>
                        <select name="experience" value={formData.experience} onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white text-sm focus:outline-none focus:border-white/60 transition-colors cursor-pointer appearance-none">
                          <option value="" className="text-gray-900">選択してください</option>
                          <option value="未経験" className="text-gray-900">未経験</option>
                          <option value="1〜3年" className="text-gray-900">1〜3年</option>
                          <option value="3〜5年" className="text-gray-900">3〜5年</option>
                          <option value="5〜10年" className="text-gray-900">5〜10年</option>
                          <option value="10年以上" className="text-gray-900">10年以上</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-1">自己PR・志望動機</label>
                      <textarea name="message" value={formData.message} onChange={handleChange} rows={4} maxLength={500}
                        placeholder="自己PRや志望動機をご記入ください（500文字以内）"
                        className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/40 text-sm focus:outline-none focus:border-white/60 transition-colors resize-none" />
                      <div className="text-right text-white/50 text-xs mt-1">{formData.message.length}/500文字</div>
                    </div>
                    <button type="submit"
                      className="w-full py-4 bg-[#4CAF50] hover:bg-[#45a049] text-white font-bold text-base md:text-lg rounded-xl transition-all cursor-pointer whitespace-nowrap shadow-lg">
                      応募する
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <ContactFloatingButton onClick={() => setIsContactModalOpen(true)} />
      <ContactFormModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </div>
  );
}
