import { Availability, availabilityLabel } from "../data/courses";

const dot: Record<Availability, string> = {
  free: "bg-emerald-400",
  few: "bg-gold",
  full: "bg-wine-light",
};

export default function AvailabilityBadge({ value }: { value: Availability }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap text-[11px] uppercase tracking-[0.2em] text-ivory-soft">
      <span className="relative flex h-2 w-2">
        {value !== "full" && (
          <span className={`absolute inline-flex h-full w-full rounded-full opacity-60 motion-safe:animate-ping ${dot[value]}`} />
        )}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${dot[value]}`} />
      </span>
      {availabilityLabel[value]}
    </span>
  );
}
