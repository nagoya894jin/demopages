/** 架空の案内図。実在の場所は示していない。 */
export default function AccessMap() {
  return (
    <svg viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full" role="img" aria-label="株式会社ミナモ軽金属の案内図（架空）">
      <rect width="600" height="500" fill="#EEF1EC" />
      <g fill="#E2E7DF">
        <rect x="70" y="60" width="130" height="90" rx="8" />
        <rect x="395" y="300" width="130" height="100" rx="8" />
        <rect x="70" y="330" width="120" height="80" rx="8" />
      </g>
      <path d="M-20 460C120 400 230 470 340 430S520 420 640 370" fill="none" stroke="#A9D3E8" strokeWidth="34" />
      <g fill="none" stroke="#fff" strokeLinecap="round">
        <path d="M-20 250H620" strokeWidth="26" />
        <path d="M250 -20V520" strokeWidth="22" />
        <path d="M430 -20V270" strokeWidth="14" />
        <path d="M110 250V520" strokeWidth="14" />
      </g>
      <path d="M-20 40C160 10 330 60 620 20" fill="none" stroke="#8FB58A" strokeWidth="20" />
      <path d="M560 -20C530 160 560 330 540 520" fill="none" stroke="#6B7280" strokeWidth="7" />
      <path d="M560 -20C530 160 560 330 540 520" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="12 12" />
      <rect x="531" y="222" width="28" height="56" rx="5" fill="#374151" />
      <circle cx="250" cy="36" r="13" fill="#fff" stroke="#4E8A48" strokeWidth="6" />
      <path d="M330 232c-26-30-40-46-40-68a40 40 0 1 1 80 0c0 22-14 38-40 68z" fill="#1A4B8C" />
      <circle cx="330" cy="163" r="15" fill="#fff" />
      <g fontSize="19" fontWeight="700" fill="#1F2937" stroke="#EEF1EC" strokeWidth="6" paintOrder="stroke" strokeLinejoin="round">
        <text x="330" y="112" textAnchor="middle" fill="#1A4B8C">ミナモ軽金属</text>
        <text x="226" y="84" textAnchor="end">みなもIC</text>
        <text x="520" y="312" textAnchor="end">みなも中央駅</text>
        <text x="36" y="292" fontSize="16" fill="#6B7280">県道みなも線</text>
      </g>
      <text x="380" y="432" fontSize="16" fontWeight="700" fill="#2F6F8F">みなも川</text>
    </svg>
  );
}
