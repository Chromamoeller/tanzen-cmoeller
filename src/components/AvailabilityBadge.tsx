import { Availability, availabilityLabel } from "../data/courses";

const style: Record<Availability, { pill: string; dot: string }> = {
  free: { pill: "bg-mint-soft text-mint", dot: "bg-mint" },
  few: { pill: "bg-sun-soft text-[#9A6A00]", dot: "bg-sun" },
  full: { pill: "bg-coral-soft text-coral", dot: "bg-coral" },
};

export default function AvailabilityBadge({ value }: { value: Availability }) {
  const s = style[value];
  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-bold ${s.pill}`}
    >
      <span className="relative flex h-2.5 w-2.5">
        {value !== "full" && (
          <span className={`absolute inline-flex h-full w-full rounded-full opacity-50 motion-safe:animate-ping ${s.dot}`} />
        )}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${s.dot}`} />
      </span>
      {availabilityLabel[value]}
    </span>
  );
}
