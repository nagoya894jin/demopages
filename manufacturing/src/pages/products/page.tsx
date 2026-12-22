import { Link } from 'react-router-dom';
import { useState } from 'react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import ContactFloatingButton from '../../components/ContactFloatingButton';
import ContactFormModal from '../../components/ContactFormModal';

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const products = [
    { name: 'カバー・フルードカップリング', category: 'engine', categoryName: 'エンジン関係', desc: '高精度なフルードカップリングカバー。エンジンの効率的な動力伝達を支えます。', image: __BASE_PATH__ + 'images/product-fluid.webp' },
    { name: 'カバー・オイルクーラー', category: 'engine', categoryName: 'エンジン関係', desc: 'エンジンオイルの冷却効率を高めるオイルクーラーカバー。', image: __BASE_PATH__ + 'images/product-cooler.webp' },
    { name: 'カバー・オイルポンプ', category: 'engine', categoryName: 'エンジン関係', desc: 'オイルポンプのベースとなる部品、安定した潤滑を実現するカバー部品。', image: __BASE_PATH__ + 'images/product-pump.webp' },
    { name: 'ボデー・ウォーターポンプ', category: 'engine', categoryName: 'エンジン関係', desc: 'エンジン冷却システムの心臓部となるウォーターポンプボディ。', image: __BASE_PATH__ + 'images/product-water.webp' },
    { name: 'コンバーターハウジング', category: 'drive', categoryName: '駆動関係', desc: 'トルクコンバーターを収納する高強度ハウジング。', image: __BASE_PATH__ + 'images/product-converter.webp' },
    { name: 'エクステンションカバー', category: 'drive', categoryName: '駆動関係', desc: 'トランスミッションの駆動伝達を支えるカバー部品。', image: __BASE_PATH__ + 'images/product-extension.webp' },
    { name: 'カバートランス', category: 'drive', categoryName: '駆動関係', desc: 'e-四駆用カバー。高い精度と密閉性を備えます。', image: __BASE_PATH__ + 'images/product-transfer.webp' },
    { name: 'フレーム', category: 'machine', categoryName: '加工機関係', desc: '加工機械用の高強度アルミニウムダイカストフレーム。精密な寸法精度と優れた剛性を兼ね備えた構造部品です。', image: __BASE_PATH__ + 'images/product-frame.webp' },
    { name: 'ファンケースカバー', category: 'machine', categoryName: '加工機関係', desc: 'サーボモーター用ファンケースカバー。冷却ファンを保護し、安定した冷却性能を維持するアルミニウムダイカスト製カバー部品です。', image: __BASE_PATH__ + 'images/product-fan.webp' },
    { name: 'ケーシング', category: 'machine', categoryName: '加工機関係', desc: 'レーザー加工機に内蔵している部品で強度・耐久性を有します。', image: __BASE_PATH__ + 'images/product-casing.webp' },
    { name: '水中ポンプ用モーターフレーム', category: 'other', categoryName: 'その他', desc: '産業用水中ポンプの部品で高い強度と気密性を有します。', image: __BASE_PATH__ + 'images/product-motor.webp' },
    { name: '医療機器用ベース', category: 'other', categoryName: 'その他', desc: '医療機器を支える部品で高い強度と精密性を有します。', image: __BASE_PATH__ + 'images/product-medical.webp' },
  ];

  const categories = [
    { id: 'all', name: 'すべて' },
    { id: 'engine', name: 'エンジン関係' },
    { id: 'drive', name: '駆動関係' },
    { id: 'machine', name: '加工機関係' },
    { id: 'other', name: 'その他' },
  ];

  const filteredProducts = selectedCategory === 'all' ? products : products.filter(p => p.category === selectedCategory);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation activePage="products" />

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-32 pb-16 md:pb-24">
        <div className="absolute inset-0">
          <img
            src={__BASE_PATH__ + 'images/products-hero.jpg'}
            alt="製品情報"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-[#0d1f3c]/75"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center text-white">
            <div className="inline-block px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-4 md:mb-6">PRODUCTS</div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black mb-4 md:mb-6">製品情報</h1>
            <p className="text-base md:text-xl text-white/90">高精度・高品質なアルミニウムダイカスト製品</p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-6 md:py-12 bg-white sticky top-14 md:top-20 z-40 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-start md:justify-center gap-2 md:gap-4 overflow-x-auto pb-1 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 md:px-6 py-2 md:py-3 rounded-full font-medium transition-all whitespace-nowrap text-sm md:text-base flex-shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-[#1A4B8C] text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-10 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {filteredProducts.map((product, index) => (
              <div key={index} className="bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105">
                <div className="aspect-square bg-gray-50 p-4 md:p-8 flex items-center justify-center">
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                </div>
                <div className="p-4 md:p-6">
                  <div className="inline-block px-2 md:px-3 py-1 bg-[#1A4B8C]/10 rounded-full text-[#1A4B8C] text-xs font-medium mb-2 md:mb-3">{product.categoryName}</div>
                  <h3 className="text-sm md:text-xl font-bold text-gray-900 mb-1 md:mb-3 leading-tight">{product.name}</h3>
                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed hidden md:block">{product.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strengths Section */}
      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 md:mb-16">
            <div className="inline-block px-4 py-1 bg-[#1A4B8C]/10 rounded-full text-[#1A4B8C] text-sm font-bold mb-3 md:mb-4">OUR STRENGTH</div>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 md:mb-6">製品の強み</h2>
            <p className="text-gray-600 text-sm md:text-lg">高度な鋳造技術と環境への配慮で、お客様のニーズに応えます。</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
            {[
              { icon: 'ri-settings-3-line', color: 'bg-[#1A4B8C]', title: '高度な鋳造技術', desc: '減圧鋳造、金型局部加圧冷却、PF法などの技術を駆使し、複雑形状や薄肉製品にも対応。高品質な鋳造製品を提供します。' },
              { icon: 'ri-leaf-line', color: 'bg-[#4CAF50]', title: '環境配慮型ものづくり', desc: '省エネ型溶解炉の導入により、CO2排出量を約40%削減。環境に配慮した次世代のものづくりを実現しています。' },
              { icon: 'ri-shield-check-line', color: 'bg-[#1A4B8C]', title: '高品質保証', desc: 'ISO9001認証取得済み。厳格な品質管理体制により、高品質を維持し、お客様の信頼に応えます。' },
            ].map((s, i) => (
              <div key={i} className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-10 shadow-lg hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105">
                <div className={`w-14 h-14 md:w-20 md:h-20 ${s.color} rounded-2xl flex items-center justify-center mb-4 md:mb-6`}>
                  <i className={`${s.icon} text-3xl md:text-4xl text-white`}></i>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4">{s.title}</h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-2xl md:text-4xl font-black text-gray-900 mb-4 md:mb-6">製品に関するお問い合わせ</h2>
          <p className="text-gray-600 text-sm md:text-lg mb-6 md:mb-8 leading-relaxed">
            製品の詳細や見積もりについては、お気軽にお問い合わせください。<br />
            専門スタッフが丁寧に対応いたします。
          </p>
          <Link to="/" onClick={scrollToTop} className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-[#1A4B8C] text-white font-medium rounded-full hover:bg-[#153a6f] transition-all hover:gap-4 cursor-pointer whitespace-nowrap">
            ホームに戻る
            <i className="ri-arrow-right-line"></i>
          </Link>
        </div>
      </section>

      <Footer />

      <ContactFloatingButton onClick={() => setIsContactModalOpen(true)} />
      <ContactFormModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </div>
  );
}
