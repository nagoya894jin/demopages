interface ContactFloatingButtonProps {
  onClick: () => void;
}

export default function ContactFloatingButton({ onClick }: ContactFloatingButtonProps) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-16 sm:bottom-12 right-4 sm:right-8 z-40 flex items-center gap-3 px-6 py-4 bg-[#1A4B8C] hover:bg-[#153d73] text-white font-bold rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 whitespace-nowrap cursor-pointer"
    >
      <div className="w-6 h-6 flex items-center justify-center">
        <i className="ri-mail-line text-xl"></i>
      </div>
      <span className="text-base">お問い合わせ</span>
    </button>
  );
}