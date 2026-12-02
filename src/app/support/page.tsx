import type { Metadata } from "next"
import { Suspense } from "react"
import { PageIntro } from "@/components/page-intro"
import { SupportLookup } from "@/components/support-lookup"
import { advantages } from "@/lib/content"

export const metadata: Metadata = {
  title: "Поддержка",
  description: "Сервис Велтор по серийному номеру: гарантия, запуск и обучение оператора.",
}

export default function SupportPage() {
  return (
    <>
      <PageIntro
        eyebrow="Поддержка"
        title="Карточка станка открывается по номеру с шильдика"
        lead="Гарантия, постгарантия и второй владелец проходят через одну очередь. Номер не сгорает вместе с талоном."
        crumbs={[{ href: "/support", label: "Поддержка" }]}
      />
      <div className="container-page py-12">
        <Suspense fallback={<div className="h-40 animate-pulse rounded-2xl bg-sand" />}>
          <SupportLookup />
        </Suspense>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {advantages.map((item) => (
            <article key={item.id} className="rounded-2xl border border-border bg-card p-5">
              <h2 className="text-lg font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </>
  )
}
