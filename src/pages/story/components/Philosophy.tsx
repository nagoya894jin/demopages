import PhotoMotion from '@/components/feature/PhotoMotion';
import { cdn } from '@/config/cdn';

export default function Philosophy() {
  return (
    <section className="bg-[#F5F1EB] text-[#171515] py-20 md:py-32" aria-labelledby="philosophy-heading">
      <div className="fold-shell">
        <p className="fold-label text-[#8A8580]">02 — 考え方</p>
        <h2 id="philosophy-heading" className="mt-8 md:mt-12 fold-serif uppercase leading-[0.9] tracking-[-0.03em] text-[11vw] sm:text-[9.4vw] lg:text-[8vw] xl:text-[8rem]">
          いいものは、<br /><span className="italic pl-[8vw] lg:pl-[14vw]">層でできている。</span>
        </h2>

        <div className="mt-14 md:mt-24 grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-x-8 items-end">
          <div className="md:col-span-5 lg:col-span-4 min-w-0">
            <div className="w-full aspect-[4/5] overflow-hidden bg-[#e4e0da]">
              <PhotoMotion fromScale={1.04} fromY={16} duration={1.2}>
              <img
                src={cdn('https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/dae56e5b-1236-4064-8146-226bddbfd4d4_story-philosophy.webp')}
                alt="クロワッサンの断面、重なった層"
                title="重なる層 — FOLD."
                className="w-full h-full object-cover object-center"
              />
              </PhotoMotion>
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7 lg:col-span-4 lg:col-start-8 min-w-0">
            <p className="fold-serif text-[22px] md:text-[26px] leading-snug">いちばん小さな差が、いちばん大きな違いになる。</p>
            <p className="mt-6 text-[15px] md:text-base leading-[1.75] text-[#5d5853] max-w-[420px]">
              生地を折る回数。発酵と発酵のあいだに置く時間。焼き上げるまでにかける手間。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}