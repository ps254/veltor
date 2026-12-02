import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { MachineArt } from "@/components/machine-art"
import { PageIntro } from "@/components/page-intro"
import { RequestButton } from "@/components/request-provider"
import { categories, formatPrice, getCategory, machinesIn } from "@/lib/content"

export function generateStaticParams() {
  return categories.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const category = getCategory(slug)
  if (!category) return { title: "Каталог" }
  return { title: category.title, description: category.lead }
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category = getCategory(slug)
  if (!category) notFound()
  const list = machinesIn(slug)

  return (
    <>
      <PageIntro
        eyebrow="Оборудование"
        title={category.title}
        lead={category.lead}
        crumbs={[
          { href: "/catalog", label: "Каталог" },
          { href: `/catalog/${category.slug}`, label: category.menu },
        ]}
      />
      <div className="container-page grid gap-10 py-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="grid gap-4">
            {list.map((machine) => (
              <Link
                key={machine.slug}
                href={`/catalog/${category.slug}/${machine.slug}`}
                className="grid gap-4 rounded-2xl border border-border bg-card p-4 transition hover:border-copper sm:grid-cols-[180px_1fr]"
              >
                <div className="rounded-xl bg-sand/70">
                  <MachineArt kind={category.kind} className="h-32 w-full" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold tracking-tight">{machine.name}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{machine.tagline}</p>
                  <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <dt className="text-xs text-muted-foreground">Поле</dt>
                      <dd>{machine.field}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">Мощность</dt>
                      <dd>{machine.power}</dd>
                    </div>
                  </dl>
                  <p className="mt-4 text-sm font-medium">{formatPrice(machine.price)}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {machine.materials.slice(0, 4).map((material) => (
                      <li key={material} className="rounded-full bg-sand px-2.5 py-1 text-xs">
                        {material}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-2xl border border-border bg-card p-5">
            <h2 className="text-lg font-semibold">Где ставят</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {category.tasks.map((task) => (
                <li key={task} className="border-l-2 border-copper pl-3">
                  {task}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-sand p-5">
            <h2 className="text-lg font-semibold">Как выбрать</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{category.choose}</p>
            <RequestButton className="mt-5 w-full">Подобрать модель</RequestButton>
          </div>
          <p className="text-sm leading-7 text-muted-foreground">{category.body}</p>
        </aside>
      </div>
    </>
  )
}
