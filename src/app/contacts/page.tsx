import type { Metadata } from "next"
import { InquiryForm } from "@/components/inquiry-form"
import { PageIntro } from "@/components/page-intro"
import { company } from "@/lib/content"

const desks = [
  { name: "Продажи", extra: "доб. 1", text: "Подбор поля, мощности и комплектации." },
  { name: "Сервис", extra: "доб. 2", text: "Серийный номер, выезд, гарантия." },
  { name: "Запчасти", extra: "доб. 3", text: "Трубки, сопла, линзы, цанги со склада." },
  { name: "Обучение", extra: "доб. 4", text: "День оператора и аттестация инженеров." },
]

export const metadata: Metadata = {
  title: "Контакты",
  description: "Отдел продаж и сервис Велтор в Калуге, склад в Новосибирске.",
}

export default function ContactsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Контакты"
        title="Калуга, производство. Новосибирск, склад."
        lead={`${company.hours}, ${company.hoursNote}. В воскресенье цех и офис закрыты.`}
        crumbs={[{ href: "/contacts", label: "Контакты" }]}
      />
      <div className="container-page grid gap-8 py-12 lg:grid-cols-2">
        <div>
          <a href={company.phoneHref} className="text-3xl font-semibold tracking-tight">
            {company.phone}
          </a>
          <p className="mt-2 text-sm text-muted-foreground">
            <a href={`mailto:${company.email}`} className="underline underline-offset-4">
              {company.email}
            </a>
          </p>
          <dl className="mt-8 space-y-4 text-sm">
            <div>
              <dt className="text-xs tracking-[0.14em] text-muted-foreground uppercase">Производство</dt>
              <dd className="mt-1">{company.address}</dd>
              <dd className="text-muted-foreground">Ориентир — проходная корпуса 2, въезд с Индустриального проезда.</dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.14em] text-muted-foreground uppercase">Склад</dt>
              <dd className="mt-1">{company.warehouse}</dd>
            </div>
          </dl>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {desks.map((desk) => (
              <article key={desk.name} className="rounded-2xl border border-border bg-card p-4">
                <h2 className="font-semibold">{desk.name}</h2>
                <p className="text-xs text-copper">{desk.extra}</p>
                <p className="mt-2 text-sm text-muted-foreground">{desk.text}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold">Написать в отдел</h2>
          <p className="mt-2 mb-5 text-sm text-muted-foreground">
            Если знаете модель или серийный номер, добавьте их в комментарий — так быстрее попадёте к нужному инженеру.
          </p>
          <InquiryForm />
        </div>
      </div>
    </>
  )
}
