import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { InquiryForm } from "@/components/inquiry-form"
import { MachineArt } from "@/components/machine-art"
import { formatPrice, getCategory, getMachine, machines, machinesIn } from "@/lib/content"

export function generateStaticParams() {
  return machines.map((machine) => ({ slug: machine.category, model: machine.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; model: string }>
}): Promise<Metadata> {
  const { slug, model } = await params
  const machine = getMachine(slug, model)
  if (!machine) return { title: "Станок" }
  return { title: machine.name, description: machine.tagline }
}

export default async function MachinePage({
  params,
}: {
  params: Promise<{ slug: string; model: string }>
}) {
  const { slug, model } = await params
  const category = getCategory(slug)
  const machine = getMachine(slug, model)
  if (!category || !machine) notFound()
  const related = machinesIn(slug).filter((item) => item.slug !== machine.slug)

  return (
    <article className="container-page py-8 lg:py-12">
      <nav aria-label="Хлебные крошки" className="text-xs text-muted-foreground">
        <ol className="flex flex-wrap gap-2">
          <li><Link href="/" className="hover:text-foreground">Главная</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/catalog" className="hover:text-foreground">Каталог</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href={`/catalog/${category.slug}`} className="hover:text-foreground">{category.menu}</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-foreground">{machine.name}</li>
        </ol>
      </nav>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-border bg-sand/60">
          <MachineArt kind={category.kind} className="h-80 w-full lg:h-[420px]" />
        </div>
        <div>
          <p className="text-xs tracking-[0.16em] text-copper uppercase">{category.menu}</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">{machine.name}</h1>
          <p className="mt-3 text-lg text-muted-foreground">{machine.tagline}</p>
          <p className="mt-4 text-sm leading-7">{machine.summary}</p>
          <p className="mt-5 text-2xl font-semibold tabular-nums">{formatPrice(machine.price)}</p>
          <p className="mt-1 text-xs text-muted-foreground">Базовая комплектация, без доставки и опций.</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div className="rounded-xl border border-border bg-card p-3">
              <dt className="text-xs text-muted-foreground">Поле</dt>
              <dd className="mt-1 font-medium">{machine.field}</dd>
            </div>
            <div className="rounded-xl border border-border bg-card p-3">
              <dt className="text-xs text-muted-foreground">Мощность</dt>
              <dd className="mt-1 font-medium">{machine.power}</dd>
            </div>
          </dl>
          <ul className="mt-4 flex flex-wrap gap-2">
            {machine.materials.map((item) => (
              <li key={item} className="rounded-full bg-card px-3 py-1 text-xs ring-1 ring-border">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <h2 className="text-2xl font-semibold tracking-tight">Характеристики</h2>
          <table className="mt-4 w-full text-sm">
            <tbody>
              {machine.specs.map((row) => (
                <tr key={row.label} className="border-b border-border">
                  <th scope="row" className="py-3 pr-4 text-left font-normal text-muted-foreground">
                    {row.label}
                  </th>
                  <td className="py-3 text-right font-medium">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-semibold tracking-tight">Что важно на этой модели</h2>
          <ul className="mt-4 space-y-3">
            {machine.highlights.map((item) => (
              <li key={item} className="rounded-xl border border-border bg-card px-4 py-3 text-sm leading-6">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight">Другие модели линейки</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/catalog/${category.slug}/${item.slug}`}
                className="rounded-2xl border border-border bg-card p-4 hover:border-copper"
              >
                <p className="font-semibold">{item.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.field} · {item.power}
                </p>
                <p className="mt-2 text-sm">{formatPrice(item.price)}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="mt-12 grid gap-6 rounded-3xl border border-border bg-card p-6 lg:grid-cols-2 lg:p-8">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Запросить {machine.name}</h2>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            Напишите толщину и сколько деталей в смену. Если модель окажется избыточной, скажем об этом до счёта.
          </p>
        </div>
        <InquiryForm preset={category.title} />
      </div>
    </article>
  )
}
