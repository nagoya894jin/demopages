import { useEffect, useState } from 'react';

interface ContactFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactFormModal({ isOpen, onClose }: ContactFormModalProps) {
  const [submitStatus, setSubmitStatus] = useState('');

  useEffect(() => {
    if (!isOpen) setSubmitStatus('');
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-3 pb-14 md:p-4 md:pb-10"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl md:rounded-3xl shadow-2xl max-w-2xl w-full max-h-full overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-gray-100 px-5 md:px-8 py-4 md:py-6 flex items-center justify-between rounded-t-2xl md:rounded-t-3xl">
          <div>
            <div className="inline-block px-3 md:px-4 py-1 bg-[#1A4B8C]/10 rounded-full text-[#1A4B8C] text-xs md:text-sm font-medium mb-1 md:mb-2">CONTACT</div>
            <h2 className="text-xl md:text-3xl font-black text-gray-900">お問い合わせ</h2>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer flex-shrink-0"
          >
            <i className="ri-close-line text-xl md:text-2xl text-gray-600"></i>
          </button>
        </div>

        <div className="px-5 md:px-8 py-6 md:py-8">
          <p className="text-gray-500 text-xs md:text-sm mb-6 md:mb-8">製品・設備・採用など、どのようなことでもお気軽にお問い合わせください。</p>

          <form
            id="contact-form-modal" 
            onSubmit={(e) => {
              // デモのため、どこにも送信しない
              e.preventDefault();
              setSubmitStatus('success');
              e.currentTarget.reset();
            }}
            className="space-y-4 md:space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">お名前 <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="山田 太郎"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#1A4B8C]/30 focus:border-[#1A4B8C] transition"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">会社名</label>
                <input
                  type="text"
                  name="company"
                  placeholder="株式会社〇〇"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#1A4B8C]/30 focus:border-[#1A4B8C] transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">メールアドレス <span className="text-red-500">*</span></label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="example@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#1A4B8C]/30 focus:border-[#1A4B8C] transition"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">電話番号</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="000-0000-0000"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#1A4B8C]/30 focus:border-[#1A4B8C] transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">お問い合わせ種別 <span className="text-red-500">*</span></label>
              <select
                name="category"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#1A4B8C]/30 focus:border-[#1A4B8C] transition cursor-pointer"
              >
                <option value="">選択してください</option>
                <option value="製品・技術に関するお問い合わせ">製品・技術に関するお問い合わせ</option>
                <option value="設備に関するお問い合わせ">設備に関するお問い合わせ</option>
                <option value="採用に関するお問い合わせ">採用に関するお問い合わせ</option>
                <option value="その他">その他</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">お問い合わせ内容 <span className="text-red-500">*</span></label>
              <textarea
                name="message"
                required
                rows={5}
                maxLength={500}
                placeholder="お問い合わせ内容をご記入ください（500文字以内）"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#1A4B8C]/30 focus:border-[#1A4B8C] transition resize-none"
              ></textarea>
            </div>

            {submitStatus === 'success' && (
              <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm">
                <i className="ri-checkbox-circle-line text-xl"></i>
                <span>デモサイトのため、実際の送信は行われません。</span>
              </div>
            )}

            <div className="text-center pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 md:gap-3 px-8 md:px-12 py-3 md:py-4 bg-[#1A4B8C] hover:bg-[#153d73] text-white font-bold rounded-xl transition-all duration-200 shadow-md hover:shadow-lg whitespace-nowrap cursor-pointer text-sm md:text-base"
              >
                <i className="ri-send-plane-line text-base md:text-lg"></i>
                送信する
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
