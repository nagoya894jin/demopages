import { visitInfo } from '@/mocks/home';

const colLabel = 'fold-label text-[#8A8580] pb-4 border-b border-[rgba(23,21,21,0.16)]';

export default function VisitDetails() {
  const [street, ...rest] = visitInfo.address.split(' ');
  return (
    <section className="bg-[#EDE7DE] text-[#171515] py-16 md:py-24" aria-labelledby="details-title">
      <div className="fold-shell">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-[#171515] pb-5">
          <h2 id="details-title" className="fold-label">店舗について</h2>
          <p className="text-xs text-[#5d5853]">※表示はサンプルの店舗情報です。</p>
        </div>

        <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-8">
          <div className="md:col-span-12 lg:col-span-4 min-w-0">
            <p className={colLabel}>所在地</p>
            <address className="not-italic mt-5 fold-serif text-3xl md:text-[38px] leading-[1.1] tracking-[-0.02em]">
              {street}<br />
              <span className="text-[#5d5853]">{rest.join(' ')}</span>
            </address>
            <p className="mt-5 text-sm text-[#5d5853] max-w-[320px] leading-relaxed">代々木公園駅から徒歩4分。道順に迷われたら、店頭でお気軽にお尋ねください。</p>
          </div>

          <div className="md:col-span-6 lg:col-span-4 min-w-0">
            <p className={colLabel}>営業時間</p>
            <dl>
              {visitInfo.hours.map((h) => (
                <div key={h.day} className="grid grid-cols-[minmax(0,1fr)_auto] gap-6 py-3.5 border-b border-[rgba(23,21,21,0.1)]">
                  <dt className="text-sm">{h.day}</dt>
                  <dd className="text-sm tabular-nums text-[#45403c] text-right">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="md:col-span-6 lg:col-span-4 min-w-0">
            <p className={colLabel}>お問い合わせ・受け取り</p>
            <dl>
              <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 py-3.5 border-b border-[rgba(23,21,21,0.1)]">
                <dt className="text-sm text-[#5d5853]">電話</dt>
                <dd className="text-sm tabular-nums">{visitInfo.phone}</dd>
              </div>
              <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 py-3.5 border-b border-[rgba(23,21,21,0.1)]">
                <dt className="text-sm text-[#5d5853]">メール</dt>
                <dd className="text-sm break-all">hello@fold.jp</dd>
              </div>
              <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 py-3.5 border-b border-[rgba(23,21,21,0.1)]">
                <dt className="text-sm text-[#5d5853]">受け取り</dt>
                <dd className="text-sm leading-relaxed text-[#45403c]">前日までのご依頼でお取り置きします。営業時間内にカウンターでお受け取りください。お支払いは店頭で。</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}