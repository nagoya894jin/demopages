import { useLocation } from "react-router-dom";

/**
 * 全ページに出す「デモサイト」の表示。架空の会社であることと、本物の情報を入れないことを伝える。
 * 会員ページと管理画面はスマホで下にメニューがあるため、重ならないよう上に置く。
 */
export default function DemoNotice({ position }: { position: "top" | "bottom" }) {
  const { pathname } = useLocation();
  const hasBottomMenu = /^\/(dashboard|admin)(\/|$)/.test(pathname) && !pathname.startsWith("/admin/login");
  if (hasBottomMenu !== (position === "top")) return null;

  const look =
    "px-4 flex items-center justify-center text-center text-xs leading-snug bg-foreground-950 text-background-50 h-12 sm:h-8";
  const text = "デモサイトです。掲載内容は架空です。本物の個人情報やパスワードは入力しないでください。";

  if (position === "top") return <p role="note" className={look}>{text}</p>;
  return (
    <>
      <div className="h-12 sm:h-8 bg-foreground-950" aria-hidden="true"></div>
      <p role="note" className={`fixed inset-x-0 bottom-0 z-30 ${look}`}>{text}</p>
    </>
  );
}
