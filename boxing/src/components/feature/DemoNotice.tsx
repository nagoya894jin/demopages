/** 全ページに出す「デモサイト」の表示。 */
export default function DemoNotice() {
  const look = "px-4 h-12 sm:h-8 bg-bone text-ink-950";
  return (
    <>
      <div className={look} aria-hidden="true"></div>
      <p
        role="note"
        className={`fixed inset-x-0 bottom-0 z-[60] flex items-center justify-center text-center font-sans text-xs leading-snug ${look}`}
      >
        デモサイトです。掲載内容は架空です。本物の個人情報は入力しないでください。
      </p>
    </>
  );
}
