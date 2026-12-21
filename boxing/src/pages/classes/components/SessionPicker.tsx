import type { ClassItem, ClassSession } from "../data";

type Props = {
  cls: ClassItem;
  selectedSessionId: number | null;
  onPickSession: (sessionId: number) => void;
};

export default function SessionPicker({ cls, selectedSessionId, onPickSession }: Props) {
  return (
    <div className="bg-ink-900 border-2 border-bone/10 p-5 md:p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="font-mono text-[10px] tracking-widest text-spray mb-1">/ 今週の日程</div>
          <h3 className="font-display text-lg md:text-xl tracking-tight text-bone leading-tight">{cls.title}の日程</h3>
        </div>
        <div className="font-mono text-[10px] tracking-widest text-bone/40">
          {cls.sessions.length} 枠
        </div>
      </div>

      {cls.sessions.length === 0 ? (
        <div className="font-mono text-sm text-bone/50 py-8 text-center border-2 border-dashed border-bone/10">
          今週の日程はまだ出ていません。少しお待ちください。
        </div>
      ) : (
        <div className="space-y-3">
          {cls.sessions.map((s: ClassSession) => {
            const isSelected = selectedSessionId === s.id;
            const isFull = s.spots_left === 0;
            const isLow = s.spots_left > 0 && s.spots_left <= 3;
            return (
              <button
                key={s.id}
                type="button"
                disabled={isFull}
                onClick={() => onPickSession(s.id)}
                className={`group w-full text-left grid grid-cols-12 items-center gap-3 border-2 px-4 py-3 transition-colors ${
                  isFull
                    ? "border-bone/10 bg-ink-950 opacity-40 cursor-not-allowed"
                    : isSelected
                    ? "border-spray bg-spray/10 cursor-pointer"
                    : "border-bone/10 hover:border-spray/60 hover:bg-ink-950 cursor-pointer"
                }`}
              >
                <div className="col-span-3 sm:col-span-2 min-w-0">
                  <div className={`font-display text-xl tracking-tight leading-none ${isSelected ? "text-spray" : "text-bone"}`}>
                    {s.day}
                  </div>
                  <div className="font-mono text-[10px] tracking-widest text-bone/50 mt-1">{s.date_label}</div>
                </div>
                <div className="col-span-5 sm:col-span-4 min-w-0">
                  <div className="font-mono text-sm text-bone whitespace-nowrap">{s.time_label}</div>
                  <div className="font-mono text-[10px] tracking-widest text-bone/40 mt-1">{s.duration}</div>
                </div>
                <div className="hidden sm:block sm:col-span-3 min-w-0">
                  <div className="font-mono text-[10px] tracking-widest text-bone/40">担当</div>
                  <div className="font-sans text-xs text-bone/80 mt-0.5">{s.coach}</div>
                </div>
                <div className="col-span-4 sm:col-span-3 flex flex-col items-end">
                  {isFull ? (
                    <span className="font-mono text-[10px] tracking-widest text-spray-400">満席</span>
                  ) : (
                    <>
                      <span
                        className={`font-mono text-[10px] tracking-widest whitespace-nowrap ${
                          isLow ? "text-spray" : "text-acid"
                        }`}
                      >
                        残り {s.spots_left}
                      </span>
                      <span className="font-mono text-[10px] text-bone/40 mt-0.5">定員 {s.capacity}</span>
                    </>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}