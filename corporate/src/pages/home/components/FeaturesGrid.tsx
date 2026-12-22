import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const features = [
  {
    number: '01',
    title: 'タスクの優先順位づけ',
    description:
      'AIが重要度を自動で見きわめ、いま取り組むべき仕事が一目でわかります。次は何をすべきか、迷う時間はもうありません。期限や依存関係、チームの手の空き具合まで読み取って、全員の集中を途切れさせません。',
  },
  {
    number: '02',
    title: '業務に合わせたワークフロー',
    description:
      'チームの実際の進め方に合わせて、ワークフローを組み立てられます。工程の並べ替え、独自項目の追加、条件付きの自動化まで自由自在。スクラムでもカンバンでも、我流のやり方でも構いません。',
  },
  {
    number: '03',
    title: '既存ツールとの連携',
    description:
      'Slack、GitHub、Figma、Google ドライブなど、すでにお使いの50以上のツールと連携できます。タスクは自動で同期されるので、ツールの間で情報が抜け落ちる心配はありません。',
  },
  {
    number: '04',
    title: 'レポートの自動作成',
    description:
      '週次のまとめ、振り返り、社内への進捗共有まで自動で作成します。報告資料づくりにかけていた時間を、本来の仕事に回せます。',
  },
];

const FeatureItem = ({ f, idx }: { f: typeof features[0]; idx: number }) => {
  const itemRef = useScrollAnimation<HTMLDivElement>({ threshold: 0.1 });
  const delays = ['', 'delay-100', 'delay-200', 'delay-300'];
  return (
    <div
      ref={itemRef}
      className={`py-10 sm:px-8 flex flex-col gap-4 border-gray-200 fade-up ${delays[idx] || ''} ${
        idx % 2 === 0 ? 'sm:border-r' : ''
      } ${idx < 2 ? 'sm:border-b' : ''}`}
    >
      <div className="flex items-center gap-3">
        <span className="text-xs font-bold text-gray-400 tracking-widest">{f.number}</span>
        <div className="flex-1 h-px bg-gray-200"></div>
      </div>
      <h3 className="text-lg md:text-xl font-bold text-gray-900">{f.title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{f.description}</p>
    </div>
  );
};

const FeaturesGrid = () => {
  const leftRef = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="w-full bg-white py-20 md:py-28 px-8 md:px-12">
      <div className="w-full flex flex-col lg:flex-row gap-16 lg:gap-24">
        {/* Left: image + header */}
        <div ref={leftRef} className="lg:w-80 flex-shrink-0 flex flex-col gap-8 slide-left">
          <div className="w-full h-48 md:h-64 rounded-lg overflow-hidden">
            <img
              src={__BASE_PATH__ + "images/features-grid-img-001.jpg"}
              alt="TASKS. powerful features"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div>
            <div className="w-12 h-px bg-gray-900 mb-6"></div>
            <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-3">
              成長する組織のために
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">
              成果につながる機能を、はじめから
            </h2>
          </div>
        </div>

        {/* Right: features grid */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-0 divide-y sm:divide-y-0">
          {features.map((f, idx) => (
            <FeatureItem key={idx} f={f} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
