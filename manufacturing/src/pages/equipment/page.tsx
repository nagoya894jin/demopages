import { Link } from 'react-router-dom';
import { useState } from 'react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import ContactFloatingButton from '../../components/ContactFloatingButton';
import ContactFormModal from '../../components/ContactFormModal';

export default function EquipmentPage() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const diecastMachines = [
    { tonnage: '200t', count: 4 },
    { tonnage: '350t', count: 4 },
    { tonnage: '500t', count: 5 },
    { tonnage: '600t', count: 3 },
    { tonnage: '850t', count: 2 },
  ];

  const furnaces = [
    { name: '3t/Hr連続溶解炉（低酸化炉）', count: 1 },
    { name: '個別溶解保持炉', count: 4 },
  ];

  const otherEquipment = [
    { name: '自動バリ取り機', icon: 'ri-robot-line' },
    { name: '3次元測定機', icon: 'ri-ruler-line' },
    { name: 'ショットブラスト機', icon: 'ri-bubble-chart-line' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation activePage="equipment" />

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-32 pb-16 md:pb-24">
        <div className="absolute inset-0">
          <img
            src={__BASE_PATH__ + 'images/equipment-hero.jpg'}
            alt="株式会社ミナモ軽金属"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-[#0d1f3c]/75"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center text-white">
            <div className="inline-block px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-4 md:mb-6">EQUIPMENT</div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black mb-4 md:mb-6">設備情報</h1>
            <p className="text-base md:text-xl text-white/90">充実した設備で、高品質なダイカスト製品を生産しています。</p>
          </div>
        </div>
      </section>

      {/* Overview Stats */}
      <section className="py-10 md:py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-8">
            <div className="bg-gradient-to-br from-[#1A4B8C] to-[#2d5fa3] rounded-3xl p-6 md:p-10 text-white">
              <div className="flex items-center gap-4 md:gap-6">
                <div className="w-14 h-14 md:w-20 md:h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <i className="ri-settings-3-line text-3xl md:text-4xl"></i>
                </div>
                <div>
                  <div className="text-4xl md:text-6xl font-black mb-1 md:mb-2">18<span className="text-2xl md:text-3xl">台</span></div>
                  <div className="text-base md:text-xl text-white/90">ダイカストマシン</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#4CAF50] to-[#66bb6a] rounded-3xl p-6 md:p-10 text-white">
              <div className="flex items-center gap-4 md:gap-6">
                <div className="w-14 h-14 md:w-20 md:h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <i className="ri-fire-line text-3xl md:text-4xl"></i>
                </div>
                <div>
                  <div className="text-4xl md:text-6xl font-black mb-1 md:mb-2">5<span className="text-2xl md:text-3xl">基</span></div>
                  <div className="text-base md:text-xl text-white/90">溶解炉</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Die Cast Machines Section */}
      <section className="py-12 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-start gap-3 md:gap-4 mb-8 md:mb-12">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-[#1A4B8C] rounded-xl flex items-center justify-center flex-shrink-0">
              <i className="ri-settings-3-line text-2xl md:text-3xl text-white"></i>
            </div>
            <div>
              <h2 className="text-xl md:text-3xl lg:text-4xl font-black text-gray-900">コールドチャンバーダイカストマシン</h2>
              <p className="text-gray-600 text-sm md:text-base mt-1">200t〜850tまで計18台を保有</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start">
            <div className="bg-white rounded-3xl p-6 md:p-10 shadow-lg">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-5 md:mb-8">保有台数一覧</h3>
              <div className="space-y-3 md:space-y-4">
                {diecastMachines.map((machine, index) => (
                  <div key={index} className="flex items-center justify-between p-4 md:p-5 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="flex items-center gap-3 md:gap-4">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-[#1A4B8C]/10 rounded-lg flex items-center justify-center">
                        <i className="ri-cpu-line text-lg md:text-xl text-[#1A4B8C]"></i>
                      </div>
                      <span className="text-lg md:text-xl font-bold text-gray-900">{machine.tonnage}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl md:text-3xl font-black text-[#1A4B8C]">{machine.count}</span>
                      <span className="text-gray-600 text-sm md:text-base">台</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 md:mt-8 pt-5 md:pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-base md:text-lg font-bold text-gray-700">合計</span>
                  <div className="flex items-center gap-2">
                    <span className="text-3xl md:text-4xl font-black text-[#1A4B8C]">18</span>
                    <span className="text-gray-600">台</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-5 md:space-y-6">
              <img
                src={__BASE_PATH__ + 'images/machine-dc850.jpg'}
                alt="ダイカストマシン"
                className="w-full h-52 md:h-80 object-cover rounded-2xl shadow-lg"
              />
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
                <h4 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4">特徴</h4>
                <ul className="space-y-2 md:space-y-3">
                  <li className="flex items-start gap-2 md:gap-3">
                    <i className="ri-check-double-line text-[#1A4B8C] text-lg md:text-xl mt-0.5"></i>
                    <span className="text-gray-600 text-sm md:text-base">中・小ダイカスト製品に幅広く対応</span>
                  </li>
                  <li className="flex items-start gap-2 md:gap-3">
                    <i className="ri-check-double-line text-[#1A4B8C] text-lg md:text-xl mt-0.5"></i>
                    <span className="text-gray-600 text-sm md:text-base">減圧鋳造、金型局部加圧冷却に対応</span>
                  </li>
                  <li className="flex items-start gap-2 md:gap-3">
                    <i className="ri-check-double-line text-[#1A4B8C] text-lg md:text-xl mt-0.5"></i>
                    <span className="text-gray-600 text-sm md:text-base">複雑・薄肉製品やニアネットシェイプにも対応</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Furnaces Section */}
      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-start gap-3 md:gap-4 mb-8 md:mb-12">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-[#4CAF50] rounded-xl flex items-center justify-center flex-shrink-0">
              <i className="ri-fire-line text-2xl md:text-3xl text-white"></i>
            </div>
            <div>
              <h2 className="text-2xl md:text-4xl font-black text-gray-900">溶解炉</h2>
              <p className="text-gray-600 text-sm md:text-base mt-1">計5基を保有（内低酸化炉1基）</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start">
            <div className="space-y-5 md:space-y-6">
              <img
                src={__BASE_PATH__ + 'images/melting-furnace.jpg'}
                alt="低酸化炉"
                className="w-full h-52 md:h-80 object-cover rounded-2xl shadow-lg"
              />
              <div className="bg-[#E8F5E9] rounded-2xl p-6 md:p-8">
                <h4 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4">低酸化炉の特徴</h4>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-3 md:mb-4">
                  3t/Hr連続溶解炉（低酸化炉）を1基導入。LNG化により、従来比でCO2排出量を約40%削減。
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 md:gap-3">
                    <i className="ri-check-double-line text-[#4CAF50] text-base md:text-lg mt-0.5"></i>
                    <span className="text-gray-600 text-sm">CO2排出量約40%削減</span>
                  </li>
                  <li className="flex items-start gap-2 md:gap-3">
                    <i className="ri-check-double-line text-[#4CAF50] text-base md:text-lg mt-0.5"></i>
                    <span className="text-gray-600 text-sm">省エネ型で環境に配慮</span>
                  </li>
                  <li className="flex items-start gap-2 md:gap-3">
                    <i className="ri-check-double-line text-[#4CAF50] text-base md:text-lg mt-0.5"></i>
                    <span className="text-gray-600 text-sm">アルミ酸化物の発生が少ない安定した溶解品質を維持</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 md:p-10 shadow-lg border border-gray-100">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-5 md:mb-8">保有設備一覧</h3>
              <div className="space-y-3 md:space-y-4">
                {furnaces.map((furnace, index) => (
                  <div key={index} className="flex items-center justify-between p-4 md:p-6 bg-[#E8F5E9] rounded-xl">
                    <div className="flex items-center gap-3 md:gap-4">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-[#4CAF50]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <i className="ri-fire-line text-lg md:text-xl text-[#4CAF50]"></i>
                      </div>
                      <span className="text-sm md:text-lg font-bold text-gray-900">{furnace.name}</span>
                    </div>
                    <div className="flex items-center gap-1 md:gap-2 flex-shrink-0">
                      <span className="text-2xl md:text-3xl font-black text-[#4CAF50]">{furnace.count}</span>
                      <span className="text-gray-600 text-sm md:text-base">基</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 md:mt-8 pt-5 md:pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-base md:text-lg font-bold text-gray-700">合計</span>
                  <div className="flex items-center gap-2">
                    <span className="text-3xl md:text-4xl font-black text-[#4CAF50]">5</span>
                    <span className="text-gray-600">基</span>
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                  <span className="text-base md:text-lg font-bold text-gray-900">アルミ合金種</span>
                  <span className="text-base md:text-lg font-bold text-gray-900">ADC12</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Equipment Section */}
      <section className="py-12 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-start gap-3 md:gap-4 mb-8 md:mb-12">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-[#FF9800] rounded-xl flex items-center justify-center flex-shrink-0">
              <i className="ri-tools-line text-2xl md:text-3xl text-white"></i>
            </div>
            <div>
              <h2 className="text-2xl md:text-4xl font-black text-gray-900">その他の設備</h2>
              <p className="text-gray-600 text-sm md:text-base mt-1">品質管理・生産効率化のための設備</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-8">
            {otherEquipment.map((equipment, index) => (
              <div key={index} className="bg-white rounded-3xl p-6 md:p-10 shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center gap-4 md:gap-6">
                  <div className="w-14 h-14 md:w-20 md:h-20 bg-[#FF9800]/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <i className={`${equipment.icon} text-3xl md:text-4xl text-[#FF9800]`}></i>
                  </div>
                  <h3 className="text-lg md:text-2xl font-bold text-gray-900">{equipment.name}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
              <h4 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4 flex items-center gap-2 md:gap-3">
                <i className="ri-robot-line text-[#FF9800] text-xl md:text-2xl"></i>
                自動バリ取り機
              </h4>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                ロボット化により品質安定と生産性向上を実現。人手不足への対応と、高品質な仕上がりを維持します。
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
              <h4 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4 flex items-center gap-2 md:gap-3">
                <i className="ri-ruler-line text-[#FF9800] text-xl md:text-2xl"></i>
                3次元測定機
              </h4>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                高精度な測定により、製品の品質を厳格に管理。お客様の要求仕様を確実に満たす製品を提供します。
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
              <h4 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4 flex items-center gap-2 md:gap-3">
                <i className="ri-bubble-chart-line text-[#FF9800] text-xl md:text-2xl"></i>
                ショットブラスト機
              </h4>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-3 md:mb-4">
                鋳造製品の研掃に使用。表面品質の向上と均一な仕上がりを実現します。
              </p>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-[#FFF3E0] rounded-lg">
                  <span className="text-xs md:text-sm font-medium text-gray-700">ハンガーショット</span>
                  <span className="text-base md:text-lg font-black text-[#FF9800]">3<span className="text-xs md:text-sm font-normal text-gray-600 ml-1">基</span></span>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#FFF3E0] rounded-lg">
                  <span className="text-xs md:text-sm font-medium text-gray-700">エプロンショット</span>
                  <span className="text-base md:text-lg font-black text-[#FF9800]">2<span className="text-xs md:text-sm font-normal text-gray-600 ml-1">基</span></span>
                </div>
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
