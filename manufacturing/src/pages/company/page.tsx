import { Link } from 'react-router-dom';
import { useState } from 'react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import ContactFloatingButton from '../../components/ContactFloatingButton';
import LogoMark from '../../components/LogoMark';
import ContactFormModal from '../../components/ContactFormModal';

export default function CompanyPage() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation activePage="company" />

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-32 pb-16 md:pb-24">
        <div className="absolute inset-0">
          <img
            src={__BASE_PATH__ + 'images/machine-hall.jpg'}
            alt="株式会社ミナモ軽金属"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-[#0d1f3c]/75"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center text-white">
            <div className="inline-block px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-4 md:mb-6">COMPANY</div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black mb-4 md:mb-6">会社案内</h1>
            <p className="text-base md:text-xl text-white/90">創業1958年、60年を超える歴史と信頼</p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-center mb-12 md:mb-24">
            <div className="w-full md:flex-shrink-0 md:w-auto flex justify-center">
              <LogoMark className="w-44 md:w-[260px] h-auto" />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-5 md:mb-8">
                60年の<br />
                信頼と実績
              </h2>
              <p className="text-gray-600 text-sm md:text-lg leading-relaxed mb-4 md:mb-8">
                株式会社ミナモ軽金属は、1958年の創業以来、砂型鋳物からダイカスト鋳造へと技術を磨き歩んでまいりました。現在は自動車用部品を中心に、長年培った確かな技術で高品質な鋳造製品を提供しています。
              </p>
              <p className="text-gray-600 text-sm md:text-lg leading-relaxed mb-6 md:mb-8">
                2018年にはミナモグループの一員となり、さらなる技術革新と品質向上に取り組んでいます。ISO9001の認証を取得し、品質と環境の両面で高い水準を維持しています。
              </p>
              <Link to="/" onClick={scrollToTop} className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-[#1A4B8C] text-white font-medium rounded-full hover:bg-[#153a6f] transition-all hover:gap-4 cursor-pointer whitespace-nowrap">
                ホームに戻る
                <i className="ri-arrow-right-line"></i>
              </Link>
            </div>
          </div>

          {/* Company Info Grid */}
          <div className="bg-gray-50 rounded-3xl p-6 md:p-12">
            <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-6 md:mb-8">会社概要</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 md:gap-x-16 gap-y-4 md:gap-y-6">
              {[
                { label: '社名', value: '株式会社ミナモ軽金属', span: false },
                { label: '英文社名', value: 'MINAMO LIGHT METALS CO., LTD.', span: false },
                { label: '設立', value: '1966年（創業1958年）', span: false },
                { label: '資本金', value: '3,800万円', span: false },
                { label: '代表取締役', value: '長峰 航', span: false },
                { label: '従業員数', value: '128名（2026年4月時点）', span: false },
                { label: '事業内容', value: 'アルミニウムダイカスト鋳造', span: false },
                { label: '所在地', value: '〒000-0000 〇〇県みなも市鋳物町1-2-3', span: true },
                { label: '主要取引先', value: 'アオバ駆動工業株式会社、トネリコ電機株式会社、ハルカ精機株式会社', span: true },
                { label: '認証', value: 'ISO9001', span: true },
              ].map((item, i) => (
                <div key={i} className={`flex border-b border-gray-200 pb-3 md:pb-4 ${item.span ? 'md:col-span-2' : ''}`}>
                  <div className="w-28 md:w-40 font-bold text-gray-900 text-sm md:text-base flex-shrink-0">{item.label}</div>
                  <div className="flex-1 text-gray-600 text-sm md:text-base">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-12 md:py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 md:mb-6">沿革</h2>
            <p className="text-gray-600 text-sm md:text-lg">創業から現在まで、常に進化を続けています。</p>
          </div>

          {/* Mobile timeline - simple list */}
          <div className="block md:hidden space-y-4">
            {[
              { year: '1958', title: '創業', desc: '砂型鋳物の町工場として創業' },
              { year: '1966', title: '株式会社に改組', desc: '株式会社ミナモ軽金属として設立' },
              { year: '1971', title: '移転', desc: '現在の本社工場へ移転' },
              { year: '1984', title: '増設', desc: '第二工場を増設' },
              { year: '2006', title: 'ISO9001認証取得', desc: '品質マネジメントシステム構築' },
              { year: '2014', title: 'みなも環境賞 金賞受賞', desc: '環境への取り組みが高く評価' },
              { year: '2018', title: 'ミナモグループ入り', desc: 'グループの一員として新たなスタート' },
              { year: '2025', title: '低酸化炉導入', desc: '省エネ型溶解炉でCO2排出量40%削減' },
            ].map((item, index) => (
              <div key={index} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-16 text-[#1A4B8C] font-black text-lg">{item.year}</div>
                <div className="flex-1 bg-white rounded-xl p-4 border-l-4 border-[#1A4B8C]">
                  <h3 className="text-base font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop timeline - alternating */}
          <div className="hidden md:block relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#1A4B8C] via-[#2d5fa3] to-[#4CAF50] -translate-x-1/2"></div>
            <div className="space-y-12">
              {[
                { year: '1958', title: '創業', desc: '砂型鋳物の町工場として創業', side: 'left' },
                { year: '1966', title: '株式会社に改組', desc: '株式会社ミナモ軽金属として設立', side: 'right' },
                { year: '1971', title: '移転', desc: '現在の本社工場へ移転', side: 'left' },
                { year: '1984', title: '増設', desc: '第二工場を増設', side: 'right' },
                { year: '2006', title: 'ISO9001認証取得', desc: '品質マネジメントシステム構築', side: 'left' },
                { year: '2014', title: 'みなも環境賞 金賞受賞', desc: '環境への取り組みが高く評価', side: 'right' },
                { year: '2018', title: 'ミナモグループ入り', desc: 'グループの一員として新たなスタート', side: 'left' },
                { year: '2025', title: '低酸化炉導入', desc: '省エネ型溶解炉でCO2排出量40%削減', side: 'right' },
              ].map((item, index) => (
                <div key={index} className={`relative flex items-center ${item.side === 'right' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-5/12 ${item.side === 'right' ? 'pl-12' : 'pr-12'}`}>
                    <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-l-4 border-[#1A4B8C]">
                      <div className="text-[#1A4B8C] font-black text-4xl mb-2">{item.year}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600 text-base leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 w-5 h-5 bg-[#1A4B8C] rounded-full border-4 border-white shadow-md z-10"></div>
                  <div className="w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 md:mb-6">認証・受賞歴</h2>
            <p className="text-gray-600 text-sm md:text-lg">品質と環境への取り組みが評価されています。</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-[#FF6B6B] to-[#ee5a6f] rounded-3xl p-8 md:p-12 text-center text-white hover:transform hover:scale-105 transition-all duration-300">
              <div className="w-24 h-24 md:w-32 md:h-32 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-5 md:mb-6">
                <div className="text-center">
                  <div className="text-white font-black text-xl md:text-2xl">ISO</div>
                  <div className="text-white font-black text-3xl md:text-4xl">9001</div>
                </div>
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3">品質マネジメント</h3>
              <p className="text-white/80 text-sm md:text-base">国際規格に基づく品質管理体制</p>
            </div>
            <div className="bg-gradient-to-br from-[#4CAF50] to-[#66bb6a] rounded-3xl p-8 md:p-12 text-center text-white hover:transform hover:scale-105 transition-all duration-300">
              <div className="w-24 h-24 md:w-32 md:h-32 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-5 md:mb-6">
                <i className="ri-award-fill text-5xl md:text-7xl text-white"></i>
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3">みなも環境賞 金賞</h3>
              <p className="text-white/80 text-sm md:text-base">2014年受賞 - 環境への取り組みが高く評価</p>
            </div>
          </div>
        </div>
      </section>

      {/* Group Section */}
      <section className="py-12 md:py-24 bg-gradient-to-br from-[#1A4B8C] to-[#2d5fa3]">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="text-white">
              <div className="inline-block px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-4 md:mb-6">GROUP COMPANY</div>
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-black mb-5 md:mb-6 leading-tight">
                わたしたちは<br />
                ミナモグループの<br />
                一員です。
              </h2>
              <p className="text-base md:text-xl text-white/90 leading-relaxed mb-6 md:mb-8">
                2018年にミナモグループの一員となり、さらなる技術革新と品質向上に取り組んでいます。グループのネットワークを活かし、お客様により良いサービスを提供しています。
              </p>
              <Link to="/products" onClick={scrollToTop}
                className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-white text-[#1A4B8C] font-bold rounded-full hover:bg-gray-100 transition-all hover:gap-4 cursor-pointer whitespace-nowrap"
              >
                製品情報を見る
                <i className="ri-arrow-right-line"></i>
              </Link>
            </div>
            <div className="bg-white rounded-3xl p-4 shadow-2xl">
              <div className="flex flex-col items-center justify-center gap-4 py-12 md:py-20">
                <LogoMark className="h-16 md:h-24 w-auto" />
                <p className="text-xl md:text-3xl font-black tracking-wider text-[#1A4B8C]">MINAMO GROUP</p>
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
