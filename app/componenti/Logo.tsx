// Il piatto visto dall'alto: bordo scuro, cibo color olio.
export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="#151712" />
      <circle cx="16" cy="16" r="10" fill="#f1f0e8" />
      <circle cx="16" cy="16" r="5.5" fill="#cfdc34" />
    </svg>
  );
}
