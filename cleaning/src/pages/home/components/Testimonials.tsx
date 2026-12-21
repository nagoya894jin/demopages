import { testimonials } from "@/mocks/landing";

export default function Testimonials() {
  return (
    <section className="bg-background-50 px-4 md:px-10 py-20 md:py-28 border-t border-background-200/60">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 md:mb-16">
        <div>
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-foreground-600 mb-4">
            <span className="w-6 h-px bg-foreground-400"></span>
            お客様の声
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-medium text-foreground-950 leading-[1.3]">
            ご利用中のお客様に、聞きました。
          </h2>
        </div>
        <p className="text-foreground-600 text-sm leading-relaxed md:max-w-xs">
          清掃後にいただいた、率直なご感想の一部をご紹介します。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {testimonials.map((item) => (
          <article
            key={item.name}
            className="flex flex-col bg-background-100 rounded-2xl p-4 md:p-5 border border-background-200/70"
          >
            <div className="w-full aspect-[4/5] rounded-xl overflow-hidden bg-background-200">
              <img
                src={item.portrait}
                alt={`${item.name}さんのご自宅にて`}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="mt-5 flex items-center gap-3">
              <img
                src={item.avatar}
                alt={item.name}
                className="w-9 h-9 rounded-full object-cover object-top border border-background-300"
              />
              <div className="min-w-0">
                <p className="font-heading text-foreground-950 text-sm font-semibold truncate">{item.name}</p>
                <p className="text-foreground-600 text-xs flex items-center gap-1.5">
                  <i className="ri-shield-star-line text-primary-600"></i>
                  <span className="truncate">{item.location}</span>
                </p>
              </div>
            </div>

            <p className="mt-4 text-foreground-800 text-sm leading-[1.9]">
              <span className="text-accent-500 font-heading">“</span>
              {item.quote}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}