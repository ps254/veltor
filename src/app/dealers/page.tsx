import type { Metadata } from "next"
import { InquiryForm } from "@/components/inquiry-form"
import { PageIntro } from "@/components/page-intro"

const requirements = [
  "Демонстрационный зал хотя бы с одной работающей моделью, на которой можно порезать образец клиента.",
  "Два сервисных инженера. Аттестация в Калуге раз в год, на действующих станках, не по презентации.",
  "Склад расходников примерно на месяц среднего спроса округа: сопла, линзы, цанги, защитные стёкла.",
  "Ответ покупателю в тот же рабочий день. Выезд по гарантии в своём округе — не дольше пяти дней.",
  "Квартальный отчёт: рекламации, повторные выезды, оценки после запуска. Две страницы, не альбом.",
]

export const metadata: Metadata = {
  title: "Дилерам",
  description: "Условия дилерства Велтор: демозал, аттестация инженеров и склад расходников.",
}

export default function DealersPage() {
  return (
    <>
      <PageIntro
        eyebrow="Дилерам"
        title="Дилерство Велтор"
        lead="Мы не ищем витрину с логотипом. Нужен сервис, который отвечает за станок после того, как счёт оплачен."
        crumbs={[{ href: "/dealers", label: "Дилерам" }]}
      />
      <div className="container-page grid gap-10 py-12 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Что нужно до первой отгрузки</h2>
          <ol className="mt-5 space-y-4">
            {requirements.map((item, index) => (
              <li key={item} className="flex gap-3 text-sm leading-6">
                <span className="font-heading text-xs text-copper">{String(index + 1).padStart(2, "0")}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
          <div className="mt-8 rounded-2xl bg-sand p-5 text-sm leading-7">
            Если сроки сервиса срываются два квартала подряд, новые отгрузки встают, пока склад не пополнен и просроченные выезды не закрыты. Это правило одинаковое для всех, включая тех, кто пришёл раньше.
          </div>
        </div>
        <div className="rounded-3xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold">Заявка на дилерство</h2>
          <p className="mt-2 mb-5 text-sm text-muted-foreground">
            Напишите город, сколько инженеров в штате и есть ли помещение под демозал.
          </p>
          <InquiryForm intent="Дилерство" />
        </div>
      </div>
    </>
  )
}
