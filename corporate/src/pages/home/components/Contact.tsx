import { useState, FormEvent } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const imgRef = useScrollAnimation<HTMLDivElement>();
  const formRef = useScrollAnimation<HTMLDivElement>();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // デモのため、入力内容はどこにも送信しない。
    setSubmitted(true);
  };

  return (
    <section id="contact" className="w-full bg-[#eaf0f6] py-20 md:py-28 px-8 md:px-12">
      <div className="w-full flex flex-col lg:flex-row gap-16 lg:gap-24">
        {/* Left: image */}
        <div ref={imgRef} className="lg:w-96 flex-shrink-0 slide-left">
          <div className="w-full h-64 md:h-full min-h-64 rounded-lg overflow-hidden">
            <img
              src={__BASE_PATH__ + "images/contact-img-001.jpg"}
              alt="Japanese TASKS. team member ready to talk"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Right: form */}
        <div ref={formRef} className="flex-1 slide-right">
          <div className="w-12 h-px bg-gray-900 mb-8"></div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">まずはご相談ください</h2>
          <p className="text-gray-500 text-base leading-relaxed mb-10">
            TASKS. の使い勝手を、実際に確かめてみませんか。ご連絡をいただければ、御社の業務に合わせたデモをご案内します。もちろん無料です。
          </p>

          {submitted ? (
            <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
              <i className="ri-checkbox-circle-line text-4xl text-green-500 mb-4 block"></i>
              <p className="text-gray-900 font-bold text-lg">デモサイトのため、実際の送信は行われません</p>
              <p className="text-gray-500 text-sm mt-2">入力内容はどこにも送信されていません。</p>
            </div>
          ) : (
            <form
              id="contact-form"
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    姓 <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="first_name"
                    required
                    className="border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-gray-900 transition-colors"
                    placeholder="山田"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    名 <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="last_name"
                    required
                    className="border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-gray-900 transition-colors"
                    placeholder="太郎"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    メールアドレス <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    className="border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-gray-900 transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    電話番号
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    className="border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-gray-900 transition-colors"
                    placeholder="03-1234-5678"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  ご相談内容
                </label>
                <textarea
                  name="message"
                  rows={5}
                  maxLength={500}
                  className="border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-gray-900 transition-colors resize-none"
                  placeholder="ご相談内容をご記入ください"
                />
              </div>

              <button
                type="submit"
                className="self-start bg-gray-900 text-white px-10 py-4 text-sm font-bold hover:bg-[#f97316] transition-colors cursor-pointer whitespace-nowrap"
              >
                送信する
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
