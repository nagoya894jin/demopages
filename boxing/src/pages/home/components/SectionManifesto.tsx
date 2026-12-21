const PILLARS = [
  { n: "01", t: "うるさい方が、正しい", b: "音楽はライブの音量で。指示はコーチの声で。エゴは室内の音量で。" },
  { n: "02", t: "練習は落書き", b: "1セットごとに、壁に一本ずつ線を引いていく。夏には別の自分になっている。" },
  { n: "03", t: "アルゴリズムより仲間", b: "プログラムは画面ではなく、その日のリングに集まった人に合わせて組みます。" },
];

export default function SectionManifesto() {
  return (
    <section
      id="manifesto"
      className="relative bg-spray text-ink-950 py-24 md:py-32 lg:pl-16 overflow-hidden"
    >
      {/* Massive faded display word */}
      <div className="absolute inset-x-0 -bottom-6 md:-bottom-12 pointer-events-none overflow-hidden">
        <div className="font-display text-[18vw] leading-none tracking-tight text-ink-950/15 whitespace-nowrap text-center">
          理念 理念
        </div>
      </div>

      <div className="relative px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        {/* Left: editorial column */}
        <div className="lg:col-span-7">
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-ink-950/70 mb-4">/ 03 — 理念</div>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl tracking-tight leading-[1.15] mb-8">
            ジムを開いた<br />わけじゃない。<br />
            <span className="italic text-bone">壁を一枚、開けた。</span>
          </h2>

          <div className="space-y-5 max-w-xl">
            <p className="text-base md:text-lg leading-relaxed">
              多くのフィットネスブランドは、ホテルのロビーから借りてくる。私たちが借りたのは、深夜2時の渋谷の路地だった。開いたドアから音楽が漏れて、壁には誰かが背伸びして自分の名前を書いている、あの場所。
            </p>
            <p className="text-base md:text-lg leading-relaxed">
              練習だって同じ衝動です。あなたは下書きの状態でジムに来る。少しだけ声が大きくて、少しだけ人に見える状態で帰る。それを繰り返すうちに、街があなたの名前を覚える。
            </p>
          </div>

          <a
            href="#join"
            className="mt-10 inline-flex items-center gap-3 bg-ink-950 text-spray font-display text-sm tracking-wider px-6 py-4 border-2 border-ink-950 hover:bg-bone hover:text-ink-950 hover:border-bone transition-colors cursor-pointer whitespace-nowrap"
          >
            理念の全文を読む
            <i className="ri-arrow-right-up-line" />
          </a>
        </div>

        {/* Right: pillars stacked */}
        <div className="lg:col-span-5 flex flex-col gap-5 lg:mt-4">
          {PILLARS.map((p) => (
            <div
              key={p.n}
              className="border-2 border-ink-950 bg-ink-950 text-bone p-6 md:p-7 hover:bg-bone hover:text-ink-950 transition-colors group cursor-default"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-display text-2xl text-spray group-hover:text-spray">{p.n}</span>
                <h3 className="font-display text-lg md:text-2xl tracking-tight leading-tight">{p.t}</h3>
              </div>
              <p className="font-sans text-sm leading-relaxed mt-3 opacity-80">{p.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}