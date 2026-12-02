import Link from "next/link"

export function PageIntro({
  eyebrow,
  title,
  lead,
  crumbs,
}: {
  eyebrow: string
  title: string
  lead?: string
  crumbs?: { href: string; label: string }[]
}) {
  return (
    <section className="border-b border-white/10 bg-night text-[#f6f1ea]">
      <div className="container-page py-12 lg:py-16">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Хлебные крошки" className="mb-4 text-xs text-[#f6f1ea]/60">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white">
                  Главная
                </Link>
              </li>
              {crumbs.map((crumb) => (
                <li key={crumb.href} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  <Link href={crumb.href} className="hover:text-white">
                    {crumb.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <p className="text-xs tracking-[0.16em] text-[#d4652d] uppercase">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {title}
        </h1>
        {lead && <p className="mt-4 max-w-2xl text-sm leading-7 text-[#f6f1ea]/75">{lead}</p>}
      </div>
    </section>
  )
}
