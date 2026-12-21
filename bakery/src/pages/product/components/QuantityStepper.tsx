type Props = { value: number; onChange: (n: number) => void; label: string; max?: number };

export default function QuantityStepper({ value, onChange, label, max = 24 }: Props) {
  const set = (n: number) => onChange(Math.min(Math.max(Math.round(n) || 1, 1), max));
  return (
    <div className="inline-flex items-center border border-[rgba(23,21,21,0.2)] h-11" role="group" aria-label={label}>
      <button type="button" onClick={() => set(value - 1)} disabled={value <= 1} aria-label="数量を減らす" className="w-11 h-full flex items-center justify-center cursor-pointer whitespace-nowrap hover:bg-[rgba(23,21,21,0.05)] focus-visible:outline focus-visible:outline-1 focus-visible:-outline-offset-2 disabled:opacity-25 disabled:cursor-not-allowed">
        <i className="ri-subtract-line text-sm"></i>
      </button>
      <span className="w-10 text-center text-sm tabular-nums border-x border-[rgba(23,21,21,0.12)] leading-[42px]" aria-live="polite" aria-label={`数量 ${value}`}>{String(value).padStart(2, '0')}</span>
      <button type="button" onClick={() => set(value + 1)} disabled={value >= max} aria-label="数量を増やす" className="w-11 h-full flex items-center justify-center cursor-pointer whitespace-nowrap hover:bg-[rgba(23,21,21,0.05)] focus-visible:outline focus-visible:outline-1 focus-visible:-outline-offset-2 disabled:opacity-25 disabled:cursor-not-allowed">
        <i className="ri-add-line text-sm"></i>
      </button>
    </div>
  );
}