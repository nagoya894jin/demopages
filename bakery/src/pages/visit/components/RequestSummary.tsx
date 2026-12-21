import { Link } from 'react-router-dom';
import { usePickupBag } from '@/hooks/usePickupBag';
import { cdn } from '@/config/cdn';
import QuantityStepper from '@/pages/product/components/QuantityStepper';
import type { SendStatus, Submitted } from './PickupRequest';

type Props = {
  submitted: Submitted | null; date: string; formId: string; checked: boolean;
  configured: boolean; status: SendStatus; sendError: string; onSend: () => void;
};

const fmt = (n: number) => `¥${n.toLocaleString('ja-JP')}`;
const fmtDate = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('ja-JP', { month: 'long', day: 'numeric', weekday: 'short' });
const row = 'grid grid-cols-[minmax(0,1fr)_auto] gap-6 py-3.5 border-b border-[rgba(23,21,21,0.1)] text-sm';

export default function RequestSummary({ submitted, date, formId, checked, configured, status, sendError, onSend }: Props) {
  const bag = usePickupBag();
  const busy = status === 'submitting';
  const done = status === 'success' && !!submitted;
  const lines = done && submitted ? submitted.lines : bag.lines;
  const shownDate = done && submitted ? submitted.date : date;
  const totalQty = lines.reduce((s, l) => s + l.quantity, 0);
  const subtotal = lines.reduce((s, l) => s + l.quantity * l.product.price, 0);

  return (
    <aside className="bg-[#EDE7DE] px-5 py-6 md:px-8 md:py-8" aria-labelledby="summary-title">
      <div aria-live="polite">
        <p id="summary-title" className="fold-label text-[#5d5853] pb-4 border-b border-[rgba(23,21,21,0.16)] flex justify-between gap-4">
          <span>{done ? 'リクエストを送信しました' : 'リクエスト内容'}</span>
          <span className="tabular-nums">全{lines.length}品</span>
        </p>
        {lines.length === 0 ? (
          <div className="py-5 border-b border-[rgba(23,21,21,0.1)] text-sm text-[#5d5853]">
            <p>受取バッグは空です。</p>
            <Link to="/collection" className="mt-3 inline-block fold-label fold-link whitespace-nowrap cursor-pointer text-[#171515]">コレクションを見る</Link>
          </div>
        ) : (
          <ul className="max-h-[420px] overflow-y-auto overscroll-contain">
            {lines.map(({ product, quantity }) => (
              <li key={product.slug} className="grid grid-cols-[56px_minmax(0,1fr)_auto] gap-x-4 py-4 border-b border-[rgba(23,21,21,0.1)]">
                <div className="w-14 h-14 overflow-hidden bg-[#e4e0da]">
                  <img src={cdn(product.coverImage)} alt={product.name} className="w-full h-full object-cover object-center" />
                </div>
                <div className="min-w-0">
                  <p className="fold-serif text-lg leading-tight">{product.name}</p>
                  <p className="mt-1 text-[11px] tracking-[0.14em] text-[#5d5853] tabular-nums">{fmt(product.price)} / 1点{done ? ` · × ${quantity}` : ''}</p>
                  {!done && (
                    <div className={`mt-2 flex items-center gap-4 flex-wrap ${busy ? 'pointer-events-none opacity-50' : ''}`}>
                      <QuantityStepper value={quantity} onChange={(n) => bag.updateQuantity(product.slug, n)} label={`${product.name} の数量`} />
                      <button type="button" disabled={busy} onClick={() => bag.removeItem(product.slug)} aria-label={`${product.name} を削除`} className="text-xs text-[#5d5853] underline underline-offset-4 decoration-[rgba(23,21,21,0.25)] hover:text-[#171515] whitespace-nowrap cursor-pointer">
                        削除
                      </button>
                    </div>
                  )}
                </div>
                <p className="text-sm tabular-nums mt-0.5">{fmt(product.price * quantity)}</p>
              </li>
            ))}
          </ul>
        )}
        <dl>
          <div className={row}><dt>合計点数</dt><dd className="tabular-nums">{totalQty || '—'}</dd></div>
          <div className={row}><dt>受け取り日</dt><dd className="text-right">{shownDate ? fmtDate(shownDate) : '—'}</dd></div>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-6 pt-5 text-sm">
            <dt>概算小計</dt>
            <dd className="fold-serif text-2xl tabular-nums">{lines.length ? fmt(subtotal) : '—'}</dd>
          </div>
        </dl>
        <p className="mt-2 text-xs text-[#5d5853] leading-relaxed">あくまで概算です。オンライン決済はなく、お支払いは店頭でお願いします。</p>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        {checked && configured && !done ? (
          <button type="button" onClick={onSend} disabled={busy} aria-busy={busy} className="w-full whitespace-nowrap cursor-pointer disabled:cursor-wait disabled:opacity-70 bg-[#171515] text-[#F5F1EB] h-[52px] text-sm hover:bg-[#2e2a29] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#171515] transition-colors">
            {busy ? '送信中…' : '受け取りリクエストを送る'}
          </button>
        ) : (
          <button type="submit" form={formId} disabled={done} className="w-full whitespace-nowrap cursor-pointer disabled:cursor-default disabled:opacity-70 bg-[#171515] text-[#F5F1EB] h-[52px] text-sm hover:bg-[#2e2a29] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#171515] transition-colors">
            内容を確認する
          </button>
        )}
        <p className="flex items-start gap-2 text-xs leading-relaxed text-[#45403c]">
          <i className="ri-information-line text-sm leading-none mt-px" aria-hidden="true"></i>
          <span>
            {configured
              ? 'まず内容を確認します。「送る」を押すまで何も送信されません。リクエストはご注文の確定ではなく、追って店舗よりご連絡します。'
              : 'このサイトでは受け取りリクエストの送信がまだ設定されていません。内容の確認はできますが、送信はできません。'}
          </span>
        </p>
        <div aria-live="polite">
          {checked && !done && status !== 'error' && (
            <p role="status" className="text-sm text-[#171515] border-l border-[#171515] pl-3 py-1">
              {configured ? '入力内容に問題ありません。「送る」を押すとリクエストを送信します。' : '入力内容に問題ありませんが、このサイトからはまだ送信できません。'}
            </p>
          )}
          {done && (
            <p role="status" className="text-sm text-[#171515] border-l border-[#171515] pl-3 py-1">
              受け取りリクエストを受け付けました。ご希望日はまだ確定ではありません。
            </p>
          )}
          {status === 'error' && (
            <p role="alert" className="text-sm text-[#171515] border-l border-[#171515] pl-3 py-1">
              {sendError} バッグと入力内容はそのまま残っています。「送る」でもう一度お試しください。
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}