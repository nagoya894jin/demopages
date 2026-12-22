import { useState } from 'react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation activePage="privacy" />

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-32 pb-16 md:pb-24">
        <div className="absolute inset-0">
          <img
            src={__BASE_PATH__ + 'images/privacy-hero.jpg'}
            alt="個人情報保護方針"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-[#0d1f3c]/75"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center text-white">
            <div className="inline-block px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-4 md:mb-6">PRIVACY POLICY</div>
            <h1 className="text-2xl md:text-5xl lg:text-6xl font-black mb-4 md:mb-6">個人情報保護方針</h1>
            <p className="text-base md:text-xl text-white/90">お客様の個人情報を適切に取り扱います</p>
          </div>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-8 md:mb-12 text-sm md:text-base">
              株式会社ミナモ軽金属(以下、当社といいます。)は、個人情報を適正に取扱い、その保護に努めます。以下のとおり、個人情報保護方針を定めております。
            </p>

            {[
              { n: '1', title: '法令等の遵守', body: '当社は、個人情報の取扱いを定めた関係法令およびガイドライン等を遵守いたします。' },
              { n: '2', title: '個人情報保護体制の確立', body: '当社は、管理及び従業員に個人情報保護の重要性を認識させ、個人情報を適正に取扱うため、個人情報の取得、利用、提供等に関する社内規定を定め、個人情報保護体制を確立いたします。' },
              { n: '4', title: '個人情報の安全管理措置', body: '当社は、個人情報の漏えい、滅失又は毀損の防止その他の個人情報の安全管理のための管理措置を実施いたします。' },
              { n: '5', title: '個人情報の委託先の監督', body: '当社は、事業運営上業務の一部を委託する委託業者等に対して、適法または公表した利用目的の範囲内で個人情報を提供する場合があります。この場合において、当社は業務委託先に対し、必要かつ適切な監督を行ないます。' },
              { n: '6', title: '個人情報の第三者への開示・提供', body: '当社は、原則として、個人情報保護法その他関係法令により認められる場合を除き、お客様の同意を得ることなく、第三者に個人情報を開示・提供いたしません。' },
            ].map((item) => (
              <div key={item.n} className="mb-8 md:mb-12">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 md:w-10 md:h-10 bg-[#1A4B8C] text-white rounded-lg flex items-center justify-center text-sm md:text-lg font-bold flex-shrink-0">{item.n}</span>
                  {item.title}
                </h2>
                <p className="text-gray-700 leading-relaxed pl-0 md:pl-13 text-sm md:text-base">{item.body}</p>
              </div>
            ))}

            {/* 3. 個人情報の取得と利用目的 */}
            <div className="mb-8 md:mb-12">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4 flex items-center gap-3">
                <span className="w-8 h-8 md:w-10 md:h-10 bg-[#1A4B8C] text-white rounded-lg flex items-center justify-center text-sm md:text-lg font-bold flex-shrink-0">3</span>
                個人情報の取得と利用目的
              </h2>
              <p className="text-gray-700 leading-relaxed mb-5 md:mb-6 text-sm md:text-base">
                当社は、個人情報を取得する際はあらかじめ通知または公表した利用目的の範囲内で利用いたします。利用目的を変更する場合は、その内容を速やかに当社ウェブサイト等で公表、またはお客様の同意を得る等、法令等に従って対応いたします。
              </p>
              <div className="bg-gray-50 rounded-2xl p-5 md:p-8 space-y-6 md:space-y-8">
                {[
                  { title: '（1）お客様に関する個人情報', items: ['当社が取り扱う商品・サービスに関する営業上のご案内、', 'お問い合わせ・ご相談等への対応、', 'その他業務上必要な行為の履行'] },
                  { title: '（2）お取引先の皆様に関する個人情報', items: ['契約の履行、商談等の業務遂行、取引先情報の管理、', 'お問い合わせ・ご相談等への対応、', 'その他業務上必要な行為の履行'] },
                  { title: '（3）株主の皆様に関する個人情報', items: ['会社法に基づく権利の行使・義務の履行、', '関係法令等に基づく株主データ作成、統計処理、', 'お問い合わせ・ご相談等への対応、', 'その他業務上必要な行為の履行'] },
                  { title: '（4）採用・募集活動に関する個人情報', items: ['採用・募集活動応募者への連絡・情報提供、', 'お問い合わせ・ご相談等への対応、', 'その他業務上必要な行為の履行'] },
                  { title: '（5）従業員に関する個人情報', items: ['業務連絡、人事管理、労務管理、給与・賞与等の支払い、', '教育研修、福利厚生、安全衛生、健康管理等、', 'お問い合わせ・ご相談等への対応、', 'その他業務上必要な行為の履行'] },
                ].map((section, i) => (
                  <div key={i}>
                    <h3 className="text-base md:text-lg font-bold text-gray-900 mb-2 md:mb-3">{section.title}</h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-1 pl-2 md:pl-4">
                      {section.items.map((item, j) => (
                        <li key={j} className="text-xs md:text-sm leading-relaxed">{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* 7. 個人情報の共同利用について */}
            <div className="mb-8 md:mb-12">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4 flex items-center gap-3">
                <span className="w-8 h-8 md:w-10 md:h-10 bg-[#1A4B8C] text-white rounded-lg flex items-center justify-center text-sm md:text-lg font-bold flex-shrink-0">7</span>
                個人情報の共同利用について
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4 text-sm md:text-base">
                当社は、公表した利用目的の範囲内で当社が定める下記に掲載する個人情報をグループ会社と共同利用させていただく場合があります。
              </p>
              <div className="bg-gray-50 rounded-xl p-5 md:p-6">
                <p className="text-gray-700 font-bold text-base md:text-lg mb-3">株式会社ミナモ軽金属　業務部</p>
                <p className="text-gray-700 flex items-center gap-3 text-sm md:text-base">
                  <i className="ri-phone-line text-[#1A4B8C]"></i>
                  TEL：000-000-0000
                </p>
              </div>
            </div>

            {/* 注記 */}
            <div className="bg-gray-100 rounded-2xl p-5 md:p-8 mb-8 md:mb-12">
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                当社は本方針を改定する場合、当社ウェブサイトでお知らせいたします。
              </p>
            </div>

            {/* Cookie */}
            <div className="border-t border-gray-200 pt-8 md:pt-12">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4">cookie（クッキー）の取扱いについて</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                当ウェブサイトでは、ご利用の皆様に、より良いサービスを提供するため、cookieを使用する場合があります。cookieは、お客様の情報の収集を行うものではなく、ご利用の皆様のプライバシーを侵害することはありません。また、cookieの受入れを希望されない場合は、ブラウザの設定で拒否することができます。
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
