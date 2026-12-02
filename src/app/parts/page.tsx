import type { Metadata } from "next"
import { PageIntro } from "@/components/page-intro"
import { RequestButton } from "@/components/request-provider"
import { parts } from "@/lib/content"

export const metadata: Metadata = {
  title: "Комплектующие",
  description: "Трубки, линзы, сопла, цанги и чиллеры Велтор со складов в Калуге и Новосибирске.",
}

export default function PartsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Комплектующие"
        title="То, что заканчивается первым"
        lead="Ходовые позиции лежат на двух складах. Редкую плату везём отдельно и говорим срок до оплаты, а не после."
        crumbs={[{ href: "/parts", label: "Комплектующие" }]}
      />
      <div className="container-page py-12">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {parts.map((part) => (
            <article key={part.name} className="flex flex-col rounded-2xl border border-border bg-card p-5">
              <h2 className="text-lg font-semibold">{part.name}</h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{part.note}</p>
              <p className="mt-4 text-xs tracking-[0.14em] text-copper uppercase">{part.fit}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-night px-5 py-6 text-[#f6f1ea]">
          <p className="max-w-xl text-sm leading-6 text-[#f6f1ea]/80">
            Для заказа назовите модель или серийный номер. Линза «как в прошлый раз» без номера часто оказывается другим фокусом.
          </p>
          <RequestButton className="bg-[#f6f1ea] text-night hover:bg-white">Запросить позицию</RequestButton>
        </div>
      </div>
    </>
  )
}
