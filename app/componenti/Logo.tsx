export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="#d6452b" />
      <circle cx="16" cy="16" r="10.5" fill="#fbf7ef" />
      <circle cx="16" cy="16" r="6" fill="#f0c27a" />
      <path d="M16 3.5a12.5 12.5 0 0 1 12.5 12.5" stroke="#2f7d4f" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}
