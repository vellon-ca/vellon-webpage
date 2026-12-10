import Link from "next/link";

/* The wordmark alone: no dot (Victor, 2026-12-10). */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-baseline ${className}`} aria-label="Vellon home">
      <span className="text-[1.25rem] font-bold tracking-[-0.03em] text-fg">Vellon</span>
    </Link>
  );
}
