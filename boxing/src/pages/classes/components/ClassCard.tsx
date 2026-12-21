import type { ClassItem } from "../data";
import { formatYen } from "../data";

type Props = {
  cls: ClassItem;
  active: boolean;
  onSelect: (slug: string) => void;
};

export default function ClassCard({ cls, active, onSelect }: Props) {
  const totalSpots = cls.sessions.reduce((sum, s) => sum + s.spots_left, 0);
  return (
    <button
      type="button"
      onClick={() => onSelect(cls.slug)}
      className={`group relative w-full text-left border-2 overflow-hidden bg-ink-900 transition-colors cursor-pointer ${
        active ? "border-spray" : "border-bone/10 hover:border-spray/60"
      }`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={cls.image}
          alt={`${cls.title}のクラス風景`}
          className="absolute inset-0 w-full h-full object-cover object-top duotone-spray group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
        <div className="absolute top-3 left-3 font-mono text-[10px] tracking-widest text-spray border border-spray px-2 py-1 bg-ink-950/60">
          {cls.tag}
        </div>
        <div className="absolute top-3 right-3 font-mono text-[10px] tracking-widest text-bone/80 bg-ink-950/60 border border-bone/20 px-2 py-1">
          {cls.level}
        </div>
        <div className="absolute bottom-3 right-3 flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={`block w-1.5 h-3 ${i < cls.intensity ? "bg-spray" : "bg-bone/20"}`}
            />
          ))}
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-display text-xl tracking-tight text-bone leading-tight">{cls.title}</h3>
          <div className="text-right shrink-0">
            <div className="font-display text-lg text-spray leading-none">
              {formatYen(cls.price)}
            </div>
            <div className="font-mono text-[10px] tracking-widest text-bone/40 mt-1">{cls.duration}</div>
          </div>
        </div>
        <div className="font-mono text-[10px] tracking-widest text-spray/80 mb-3">{cls.sub}</div>
        <p className="font-sans text-xs text-bone/60 leading-relaxed line-clamp-2">{cls.body}</p>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-bone/10">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-bone/50">
            <i className="ri-calendar-line text-sm" />
            今週 {cls.sessions.length} 回
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-acid">
            <span className="w-1.5 h-1.5 rounded-full bg-acid animate-pulse" />
            残り {totalSpots} 枠
          </div>
        </div>
      </div>
    </button>
  );
}