import { useState } from 'react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import ContactFloatingButton from '../../components/ContactFloatingButton';
import ContactFormModal from '../../components/ContactFormModal';

export default function QualityPage() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Navigation activePage="quality" />

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-32 pb-16 md:pb-24">
        <div className="absolute inset-0">
          <img
            src={__BASE_PATH__ + 'images/quality-hero.jpg'}
            alt="品質・環境"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-[#0d1f3c]/75"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center text-white">
            <div className="inline-block px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-4 md:mb-6">QUALITY &amp; ENVIRONMENT</div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black mb-4 md:mb-6">品質・環境</h1>
            <p className="text-base md:text-xl text-white/90">ISO9001認証取得企業</p>
          </div>
        </div>
      </section>

      {/* Quality Commitment */}
      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 md:mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-2 h-2 bg-[#1A4B8C] rounded-full"></div>
              <div className="w-2 h-2 bg-[#1A4B8C] rounded-full"></div>
              <div className="w-2 h-2 bg-[#1A4B8C] rounded-full"></div>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-3 md:mb-4">品質へのこだわり</h2>
            <p className="text-gray-600 text-sm md:text-lg">高品質な製品を提供するための徹底した品質管理体制</p>
          </div>

          <div className="mb-8 md:mb-12">
            <div className="bg-white rounded-2xl p-6 md:p-10 shadow-md hover:shadow-xl transition-all duration-300">
              <div className="flex flex-col md:flex-row items-start gap-6 md:gap-10">
                <div className="flex-shrink-0 flex flex-col items-center gap-3 md:gap-4 w-full md:w-auto">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="ri-star-fill text-orange-400 text-base md:text-lg"></i>
                    ))}
                  </div>
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-[#1A4B8C]/10 rounded-xl flex items-center justify-center">
                    <i className="ri-file-list-3-line text-3xl md:text-4xl text-[#1A4B8C]"></i>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4">トレーサビリティ</h3>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-5 md:mb-6">原材料から製品まで、すべての工程を記録。万が一の際も迅速な対応が可能です。</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
                    <div className="bg-[#1A4B8C]/5 rounded-xl p-3 md:p-4 text-center">
                      <i className="ri-database-2-line text-xl md:text-2xl text-[#1A4B8C] mb-2 block"></i>
                      <p className="text-gray-700 text-xs md:text-sm font-medium">原材料の記録管理</p>
                    </div>
                    <div className="bg-[#1A4B8C]/5 rounded-xl p-3 md:p-4 text-center">
                      <i className="ri-git-branch-line text-xl md:text-2xl text-[#1A4B8C] mb-2 block"></i>
                      <p className="text-gray-700 text-xs md:text-sm font-medium">全工程の追跡管理</p>
                    </div>
                    <div className="bg-[#1A4B8C]/5 rounded-xl p-3 md:p-4 text-center">
                      <i className="ri-speed-up-line text-xl md:text-2xl text-[#1A4B8C] mb-2 block"></i>
                      <p className="text-gray-700 text-xs md:text-sm font-medium">迅速な問題対応</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ISO Certifications */}
      <section className="py-12 md:py-24 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 md:mb-6">ISO認証</h2>
            <p className="text-gray-600 text-sm md:text-lg">国際規格に基づく品質・環境マネジメントシステム</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-[#FF6B6B] to-[#ee5a6f] rounded-3xl p-6 md:p-12 text-white shadow-2xl">
              <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12">
                <div className="flex-shrink-0">
                  <div className="w-28 h-28 md:w-40 md:h-40 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-white font-black text-2xl md:text-3xl">ISO</div>
                      <div className="text-white font-black text-4xl md:text-5xl">9001</div>
                    </div>
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">品質マネジメント</h3>
                  <p className="text-white/90 text-sm md:text-lg mb-5 md:mb-6 leading-relaxed">
                    国際規格ISO9001に基づく品質マネジメントシステムを構築。お客様に高品質な製品を安定的に提供するため、全工程で徹底した品質管理を実施しています。
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-4 text-center">
                      <i className="ri-checkbox-circle-line text-2xl md:text-3xl mb-2"></i>
                      <p className="text-xs md:text-sm font-medium">全工程での品質検査体制</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-4 text-center">
                      <i className="ri-shield-check-line text-2xl md:text-3xl mb-2"></i>
                      <p className="text-xs md:text-sm font-medium">不良品流出防止体制</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-4 text-center">
                      <i className="ri-line-chart-line text-2xl md:text-3xl mb-2"></i>
                      <p className="text-xs md:text-sm font-medium">継続的な品質改善活動</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Environmental Initiatives */}
      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 md:mb-6">環境への取り組み</h2>
            <p className="text-gray-600 text-sm md:text-lg">持続可能な社会の実現に向けた環境活動</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-2xl mb-10 md:mb-16">
            <div className="relative overflow-hidden" style={{ minHeight: '260px' }}>
              <img
                src={__BASE_PATH__ + 'images/holding-furnace.jpg'}
                alt="省エネ保持炉"
                className="w-full h-full object-cover object-center"
                style={{ minHeight: '260px' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <div className="absolute top-6 left-6 px-3 py-1 bg-[#4CAF50] text-white text-xs font-bold rounded-full">AWARD 2014</div>
              <div className="absolute bottom-6 left-6">
                <span className="text-white text-xs md:text-sm font-medium bg-black/40 px-3 py-1 rounded-full">セラミックス製 省エネ保持炉</span>
              </div>
            </div>
            <div className="bg-white p-6 md:p-14 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-3 md:mb-4">
                <div className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center bg-[#4CAF50]/10 rounded-full">
                  <i className="ri-award-fill text-[#4CAF50] text-xl md:text-2xl"></i>
                </div>
                <span className="text-[#4CAF50] font-bold text-xs md:text-sm tracking-widest uppercase">みなも環境賞 金賞</span>
              </div>
              <h2 className="text-2xl md:text-4xl font-black text-gray-900 leading-tight mb-4 md:mb-6">
                省エネ保持炉の導入で<br />
                環境性能を大幅改善
              </h2>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-5 md:mb-6">
                アルミ鋳造において、意欲的に環境性能に優れたセラミックス製の省エネ保持炉の導入にチャレンジし、<strong>電力消費量とCO₂排出量を45%</strong>という大幅な削減及び生産性の向上を達成。その将来性が高く評価され、2014年にみなも環境賞 金賞を受賞しました。
              </p>
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <div className="bg-[#E8F5E9] rounded-xl p-3 md:p-4 text-center">
                  <div className="text-2xl md:text-3xl font-black text-[#4CAF50] mb-1">45<span className="text-lg md:text-xl">%</span></div>
                  <p className="text-gray-600 text-xs font-medium">電力消費量削減</p>
                </div>
                <div className="bg-[#E8F5E9] rounded-xl p-3 md:p-4 text-center">
                  <div className="text-2xl md:text-3xl font-black text-[#4CAF50] mb-1">45<span className="text-lg md:text-xl">%</span></div>
                  <p className="text-gray-600 text-xs font-medium">CO₂排出量削減</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
            {[
              { icon: 'ri-leaf-line', title: 'CO2削減', desc: '低酸化炉や省エネ保持炉の導入などにより、CO2排出量を約40%削減。環境負荷の大幅な低減を実現しました。' },
              { icon: 'ri-recycle-line', title: 'リサイクル推進', desc: 'アルミニウムをはじめ各種のリサイクルを積極的に推進。資源の有効活用に取り組んでいます。' },
              { icon: 'ri-lightbulb-line', title: '省エネ活動', desc: 'LED照明の導入や設備の省エネ化など、エネルギー使用量の削減に取り組んでいます。' },
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-6 md:p-8 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-[#4CAF50]/10 rounded-xl flex items-center justify-center mb-4 md:mb-6">
                  <i className={`${item.icon} text-2xl md:text-3xl text-[#4CAF50]`}></i>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      <ContactFloatingButton onClick={() => setIsContactModalOpen(true)} />
      <ContactFormModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </div>
  );
}
