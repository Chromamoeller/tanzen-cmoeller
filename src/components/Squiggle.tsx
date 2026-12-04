/** Handgezeichnete Wellenlinie unter einem Wort. */
export default function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 24"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 15c18-9 34-9 50 0s33 9 49 0 34-9 50 0 33 9 49 0 34-9 50 0 32 8 46 1"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}
