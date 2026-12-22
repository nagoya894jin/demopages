import { Link } from 'react-router-dom';
import { useState } from 'react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import ContactFloatingButton from '../../components/ContactFloatingButton';
import AccessMap from '../../components/AccessMap';
import ContactFormModal from '../../components/ContactFormModal';

export default function HomePage() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation activePage="home" />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0 overflow-hidden">
          <video
            src={__BASE_PATH__ + 'images/hero.mp4'}
            poster={__BASE_PATH__ + 'images/hero-poster.jpg'}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-orange-400/10 via-transparent to-yellow-400/5"></div>
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent"></div>
        </div>

        <div className="relative w-full px-4 md:px-8 py-24 md:py-32">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-16">
              <div className="flex-1 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/20 to-transparent rounded-3xl blur-sm"></div>
                <div className="relative z-10">
                  <h1
                    className="text-[clamp(18px,5.3vw,30px)] md:text-5xl lg:text-6xl font-black text-white leading-tight mb-4 md:mb-6"
                    style={{ textShadow: '3px 3px 6px rgba(0,0,0,0.8), 1px 1px 3px rgba(0,0,0,0.9)' }}
                  >
                    高度なダイカスト鋳造技術で、<br />
                    自動車・産業機器の進化を支える。
                  </h1>
                  <p
                    className="text-base md:text-xl text-white mb-6 md:mb-8 leading-relaxed"
                    style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8), 1px 1px 2px rgba(0,0,0,0.9)' }}
                  >
                    創業1958年の実績。環境に配慮した次世代のものづくりへ。
                  </p>
                  <a
                    href="#production"
                    className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-[#1A4B8C] text-white font-medium rounded-full hover:bg-[#153a6f] transition-all hover:gap-4 cursor-pointer whitespace-nowrap shadow-xl"
                  >
                    詳しく見る
                    <i className="ri-arrow-right-line"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-10 md:py-16 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8">
            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-[#1A4B8C] rounded-lg flex items-center justify-center">
                <i className="ri-notification-3-line text-xl md:text-2xl text-white"></i>
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">お知らせ</h2>
            </div>

            <div className="flex-1 w-full">
              <div className="space-y-2 md:space-y-3">
                <a href="#" className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-6 p-3 md:p-4 rounded-xl hover:bg-gray-50 transition-all group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-16 md:w-20 py-1 bg-[#4CAF50] text-white text-xs md:text-sm font-bold rounded-full whitespace-nowrap text-center">
                      新設備
                    </div>
                    <span className="text-gray-500 text-xs md:text-sm whitespace-nowrap">2025.04.10</span>
                  </div>
                  <p className="text-gray-900 text-sm md:text-base font-medium group-hover:text-[#1A4B8C] transition-colors">
                    省エネ型溶解炉「低酸化炉」を導入し、CO2排出量約40%削減を実現しました
                  </p>
                  <i className="ri-arrow-right-line text-gray-400 group-hover:text-[#1A4B8C] transition-all group-hover:translate-x-1 ml-auto hidden md:block"></i>
                </a>

                <a href="#" className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-6 p-3 md:p-4 rounded-xl hover:bg-gray-50 transition-all group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-16 md:w-20 py-1 bg-[#FF9800] text-white text-xs md:text-sm font-bold rounded-full whitespace-nowrap text-center">
                      受賞
                    </div>
                    <span className="text-gray-500 text-xs md:text-sm whitespace-nowrap">2014.02.18</span>
                  </div>
                  <p className="text-gray-900 text-sm md:text-base font-medium group-hover:text-[#1A4B8C] transition-colors">
                    みなも環境賞 金賞を受賞し、省エネ型保持炉の開発・導入をはじめ、環境への取り組みが高く評価されました
                  </p>
                  <i className="ri-arrow-right-line text-gray-400 group-hover:text-[#1A4B8C] transition-all group-hover:translate-x-1 ml-auto hidden md:block"></i>
                </a>

                <a href="#" className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-6 p-3 md:p-4 rounded-xl hover:bg-gray-50 transition-all group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-16 md:w-20 py-1 bg-[#1A4B8C] text-white text-xs md:text-sm font-bold rounded-full whitespace-nowrap text-center">
                      お知らせ
                    </div>
                    <span className="text-gray-500 text-xs md:text-sm whitespace-nowrap">2024.11.05</span>
                  </div>
                  <p className="text-gray-900 text-sm md:text-base font-medium group-hover:text-[#1A4B8C] transition-colors">
                    自動バリ取り機の導入など、品質安定と生産性向上を実現しました
                  </p>
                  <i className="ri-arrow-right-line text-gray-400 group-hover:text-[#1A4B8C] transition-all group-hover:translate-x-1 ml-auto hidden md:block"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - 生産体制 */}
      <section id="production" className="py-16 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12 md:mb-20">
            <div className="inline-block px-5 py-2 bg-[#1A4B8C]/10 rounded-full text-[#1A4B8C] text-sm font-bold mb-4 md:mb-6">OUR STRENGTH</div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-4 md:mb-6">生産体制</h2>
            <p className="text-gray-600 text-base md:text-xl max-w-3xl mx-auto leading-relaxed">
              200t～850tまでのダイカストマシンをラインアップし、中・小ダイカスト製品の幅広いニーズに対応
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#1A4B8C] to-[#2d5fa3] rounded-3xl p-6 md:p-12 mb-10 md:mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="text-white">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6 md:mb-8">
                  <i className="ri-settings-3-line text-3xl md:text-4xl text-white"></i>
                </div>
                <h3 className="text-2xl md:text-4xl font-black mb-3 md:mb-4">ダイカスト鋳造</h3>
                <div className="flex items-baseline gap-2 mb-4 md:mb-6">
                  <span className="text-5xl md:text-7xl font-black">18</span>
                  <span className="text-2xl md:text-3xl font-bold">台</span>
                </div>
                <p className="text-white/90 text-base md:text-lg leading-relaxed mb-6 md:mb-8">
                  減圧鋳造、金型局部加圧冷却、PF法などを駆使し、複雑、薄肉製品やニアネットシェイプにも対応。
                </p>
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-4">
                    <div className="text-lg md:text-2xl font-bold mb-1">200t〜850t</div>
                    <div className="text-white/70 text-xs md:text-sm">対応サイズ</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-4">
                    <div className="text-lg md:text-2xl font-bold mb-1">多品種</div>
                    <div className="text-white/70 text-xs md:text-sm">少量生産対応</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src={__BASE_PATH__ + 'images/machine-hall.jpg'}
                  alt="ダイカストマシン"
                  className="w-full h-52 md:h-[400px] object-cover rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 md:p-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
              <div>
                <h3 className="text-2xl md:text-4xl font-black text-gray-900 mb-5 md:mb-6">高品質な鋳造技術</h3>
                <div className="space-y-5 md:space-y-6">
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-[#1A4B8C] rounded-xl flex items-center justify-center flex-shrink-0">
                      <i className="ri-settings-3-line text-xl md:text-2xl text-white"></i>
                    </div>
                    <div>
                      <h4 className="text-lg md:text-xl font-bold text-gray-900 mb-1 md:mb-2">高度な鋳造技術</h4>
                      <p className="text-gray-600 text-sm md:text-base leading-relaxed">減圧鋳造やPF法など、最新の鋳造技術を駆使し、複雑形状や薄肉製品にも対応します。</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-[#1A4B8C] rounded-xl flex items-center justify-center flex-shrink-0">
                      <i className="ri-time-line text-xl md:text-2xl text-white"></i>
                    </div>
                    <div>
                      <h4 className="text-lg md:text-xl font-bold text-gray-900 mb-1 md:mb-2">短納期対応</h4>
                      <p className="text-gray-600 text-sm md:text-base leading-relaxed">効率的な生産体制により、短納期でのご要望にも柔軟に対応できます。</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-[#1A4B8C] rounded-xl flex items-center justify-center flex-shrink-0">
                      <i className="ri-shield-check-line text-xl md:text-2xl text-white"></i>
                    </div>
                    <div>
                      <h4 className="text-lg md:text-xl font-bold text-gray-900 mb-1 md:mb-2">品質保証</h4>
                      <p className="text-gray-600 text-sm md:text-base leading-relaxed">ISO9001認証取得済み。厳格な品質管理体制で、一貫した高品質なモノづくりを維持します。</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <img
                  src={__BASE_PATH__ + 'images/hero-poster.jpg'}
                  alt="鋳造現場"
                  className="w-full h-64 md:h-full object-cover rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Topics Section - CO2排出量削減 */}
      <section id="topics" className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-2xl">
            <div className="bg-[#E8F5E9] p-8 md:p-16 flex items-center justify-center relative">
              <div className="absolute top-6 left-6 md:top-8 md:left-8 px-3 md:px-4 py-1 bg-[#4CAF50] text-white text-xs font-bold rounded-full">NEW EQUIPMENT 2025</div>
              <img
                src={__BASE_PATH__ + 'images/melting-furnace.jpg'}
                alt="低酸化炉"
                className="w-full h-64 md:h-[500px] object-cover rounded-2xl"
              />
            </div>
            <div className="bg-white p-8 md:p-16 flex flex-col justify-center">
              <h2 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight mb-5 md:mb-6">
                CO2排出量<br />
                約40%削減を実現
              </h2>
              <p className="text-gray-600 text-sm md:text-lg leading-relaxed mb-6 md:mb-8">
                2025年、省エネ型溶解炉「低酸化炉」を導入。LNG化と合わせ、従来比でCO2排出量を約40%削減し、環境負荷の大幅な低減を実現しました。
              </p>
              <a
                href="#equipment"
                className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-[#2C2C2C] text-white font-medium rounded-full hover:bg-[#1a1a1a] transition-all hover:gap-4 self-start cursor-pointer whitespace-nowrap"
              >
                詳しく見る
                <i className="ri-arrow-right-line"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 md:mb-16">
            <div className="inline-block px-4 py-1 bg-[#1A4B8C]/10 rounded-full text-[#1A4B8C] text-sm font-bold mb-3 md:mb-4">PRODUCTS</div>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 md:mb-6">製品情報</h2>
            <p className="text-gray-600 text-sm md:text-lg">自動車用部品を中心に、高品質なアルミダイカスト製品を提供しています。</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-8 md:mb-12">
            {[
              { img: __BASE_PATH__ + 'images/product-fluid.webp', name: 'カバー・フルードカップリング', cat: 'エンジン関係' },
              { img: __BASE_PATH__ + 'images/product-cooler.webp', name: 'カバー・オイルクーラー', cat: 'エンジン関係' },
              { img: __BASE_PATH__ + 'images/product-converter.webp', name: 'コンバーターハウジング', cat: '駆動関係' },
              { img: __BASE_PATH__ + 'images/product-water-home.webp', name: 'ボデー・ウォーターポンプ', cat: 'エンジン関係' },
            ].map((p, i) => (
              <Link key={i} to="/products" onClick={scrollToTop} className="group bg-white rounded-2xl md:rounded-3xl p-4 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105 cursor-pointer">
                <div className="w-full h-28 md:h-48 bg-gray-50 rounded-xl md:rounded-2xl mb-3 md:mb-6 flex items-center justify-center overflow-hidden">
                  <img src={p.img} alt={p.name} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-sm md:text-xl font-bold text-gray-900 mb-1 md:mb-2 group-hover:text-[#1A4B8C] transition-colors leading-tight">{p.name}</h3>
                <p className="text-gray-600 text-xs md:text-sm">{p.cat}</p>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link to="/products" onClick={scrollToTop} className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-[#1A4B8C] text-white font-medium rounded-full hover:bg-[#153a6f] transition-all hover:gap-4 cursor-pointer whitespace-nowrap">
              製品一覧を見る
              <i className="ri-arrow-right-line"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* Equipment Section */}
      <section id="equipment" className="py-12 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 md:mb-16">
            <div className="inline-block px-4 py-1 bg-[#1A4B8C]/10 rounded-full text-[#1A4B8C] text-sm font-medium mb-3 md:mb-4">EQUIPMENT</div>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 md:mb-6">設備情報</h2>
            <p className="text-gray-600 text-sm md:text-lg">最新鋭の設備で、高品質なダイカスト製品を生産しています。</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8 mb-8 md:mb-12">
            {[
              { icon: 'ri-settings-3-line', color: 'bg-[#1A4B8C]', title: 'ダイカストマシン', sub: '200t〜850t（計18台）', desc: '多様なサイズの製品に対応できる、充実したマシンラインナップを保有しています。' },
              { icon: 'ri-leaf-line', color: 'bg-[#4CAF50]', title: '低酸化炉', sub: '省エネ型溶解炉', desc: 'LNG化によりCO2排出量を約40%削減。環境に配慮した次世代の溶解炉です。' },
              { icon: 'ri-robot-line', color: 'bg-[#1A4B8C]', title: '自動バリ取り機', sub: 'ロボット化設備', desc: 'ロボット化により品質安定と生産性向上を実現。人手不足への対応と、高品質な仕上がりを維持します。' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className={`w-12 h-12 md:w-16 md:h-16 ${item.color} rounded-xl flex items-center justify-center mb-4 md:mb-6`}>
                  <i className={`${item.icon} text-2xl md:text-3xl text-white`}></i>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 md:mb-4">{item.title}</h3>
                <p className="text-gray-600 text-sm md:text-base mb-2 md:mb-4">{item.sub}</p>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8 mb-8 md:mb-12">
            <img src={__BASE_PATH__ + 'images/machine-line.jpg'} alt="ダイカストマシン" className="w-full h-52 md:h-96 object-cover rounded-2xl shadow-lg" />
            <img src={__BASE_PATH__ + 'images/deburring-robot.jpg'} alt="自動バリ取り機" className="w-full h-52 md:h-96 object-cover rounded-2xl shadow-lg" />
          </div>

          <div className="text-center">
            <Link to="/equipment" onClick={scrollToTop} className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-[#1A4B8C] text-white font-medium rounded-full hover:bg-[#153a6f] transition-all hover:gap-4 cursor-pointer whitespace-nowrap">
              設備情報ページへ
              <i className="ri-arrow-right-line"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* Access Section */}
      <section id="access" className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 md:mb-16">
            <div className="inline-block px-4 py-1 bg-[#1A4B8C]/10 rounded-full text-[#1A4B8C] text-sm font-medium mb-3 md:mb-4">ACCESS</div>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 md:mb-6">アクセス</h2>
            <p className="text-gray-600 text-sm md:text-lg">高速道路「みなもIC」より約5分</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="bg-white rounded-2xl p-6 md:p-10 shadow-lg">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 md:mb-8">交通アクセス</h3>
              <div className="space-y-5 md:space-y-6">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-[#1A4B8C]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-car-line text-lg md:text-xl text-[#1A4B8C]"></i>
                  </div>
                  <div>
                    <h4 className="text-base md:text-lg font-bold text-gray-900 mb-1 md:mb-2">お車でお越しの方</h4>
                    <p className="text-gray-600 text-sm md:text-base leading-relaxed">高速道路「みなもIC」より約5分</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-[#1A4B8C]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-train-line text-lg md:text-xl text-[#1A4B8C]"></i>
                  </div>
                  <div>
                    <h4 className="text-base md:text-lg font-bold text-gray-900 mb-1 md:mb-2">公共交通機関でお越しの方</h4>
                    <p className="text-gray-600 text-sm md:text-base leading-relaxed">みなも線「みなも中央駅」下車 徒歩約15分、またはタクシーで約5分</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-gray-200">
                <h4 className="text-base md:text-lg font-bold text-gray-900 mb-3 md:mb-4">所在地</h4>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  〒000-0000<br />
                  〇〇県みなも市鋳物町1-2-3
                </p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg h-64 md:h-[500px]">
              <AccessMap />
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
