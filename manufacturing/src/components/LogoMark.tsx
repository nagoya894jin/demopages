/** 架空の会社「ミナモ軽金属」のロゴマーク（水面の波紋と「M」）。 */
export default function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="10" fill="#1A4B8C" />
      <path d="M11 29V14l13 11 13-11v15" fill="none" stroke="#fff" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M10 37c4.7-3.4 9.3-3.4 14 0s9.3 3.4 14 0" fill="none" stroke="#7DC6E8" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
