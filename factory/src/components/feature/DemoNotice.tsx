// デモ一覧(このデモの1つ上の階層)。例: /demopages/factory/ → /demopages/
export const DEMO_LIST_URL = __BASE_PATH__.replace(/[^/]+\/$/, "");

/** 全ページに出す「デモサイト」の表示。 */
export default function DemoNotice() {
  const look = "px-4 h-12 sm:h-8 bg-[#00205B] text-white";
  return (
    <>
      <div className={look} aria-hidden="true"></div>
      <div className={`fixed inset-x-0 bottom-0 z-[60] flex items-center justify-between sm:justify-center gap-3 text-xs leading-snug ${look}`}>
        <p role="note">デモサイトです。掲載内容は架空です。本物の個人情報は入力しないでください。</p>
        <a href={DEMO_LIST_URL} className="lg:hidden flex items-center h-full underline underline-offset-4 whitespace-nowrap">
          デモ一覧へ戻る
        </a>
      </div>
    </>
  );
}
