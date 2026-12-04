import { Availability, availabilityLabel } from "../data/courses";

const dot: Record<Availability, string> = {
  free: "bg-emerald-600",
  few: "bg-amber-500",
  full: "bg-red-600",
};

export default function AvailabilityBadge({
  value,
  tone = "light",
}: {
  value: Availability;
  tone?: "light" | "dark";
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium ${
        tone === "dark" ? "text-paper/80" : "text-ink-soft"
      }`}
    >
      <span className="relative flex h-2.5 w-2.5">
        {value !== "full" && (
          <span
            className={`absolute inline-flex h-full w-full rounded-full opacity-40 motion-safe:animate-ping ${dot[value]}`}
          />
        )}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${dot[value]}`} />
      </span>
      {availabilityLabel[value]}
    </span>
  );
}
