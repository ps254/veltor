import Link from "next/link"

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const text = tone === "light" ? "text-[#f6f1ea]" : "text-foreground"
  const sub = tone === "light" ? "text-[#f6f1ea]/60" : "text-muted-foreground"

  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Велтор, на главную">
      <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
        <rect width="36" height="36" rx="6" fill="#16202b" />
        <path d="M8 25 L18 9 L28 25" fill="none" stroke="#d4652d" strokeWidth="2.2" />
        <path d="M12 20.5 H24" stroke="#d4652d" strokeWidth="2.2" />
      </svg>
      <span className="leading-none">
        <span className={`block font-heading text-[15px] tracking-[0.14em] ${text}`}>
          ВЕЛТОР
        </span>
        <span className={`mt-1 block text-[10px] tracking-[0.16em] uppercase ${sub}`}>
          Станки с ЧПУ
        </span>
      </span>
    </Link>
  )
}
