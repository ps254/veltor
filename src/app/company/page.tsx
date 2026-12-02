import type { Metadata } from "next"
import { PageIntro } from "@/components/page-intro"
import { reasons, structure, timeline } from "@/lib/content"

export const metadata: Metadata = {
  title: "О компании",
  description: "Велтор собирает станки с ЧПУ в Калуге с 2009 года: от CO2-мастерских до волоконного раскроя и труборезов.",
}

export default function CompanyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Компания"
        title="Собираем станки, которые можно опознать по шильдику через десять лет"
        lead="Велтор — калужская сборка лазерного, фрезерного и металлорежущего оборудования. Сервис не отдельный бренд: он сидит на той же карточке, что и рама."
        crumbs={[{ href: "/company", label: "О компании" }]}
      />
      <section id="production" className="container-page scroll-mt-28 py-14">
        <h2 className="text-3xl font-semibold tracking-tight">Как устроена сборка</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ["01", "Замечание", "Сервис и цеха приносят повторяющиеся сбои. Конструкторы решают, что менять в серии, а что закрывать регулировкой."],
            ["02", "Рама и портал", "Станину варят и отпускают до обработки. Портал собирают отдельно и стыкуют уже на выставленной геометрии."],
            ["03", "Три отметки ОТК", "Геометрия, тест-деталь и прогон на номинальной мощности. Без трёх подписей станок не уходит в отгрузку."],
          ].map(([index, title, text]) => (
            <li key={index} className="rounded-2xl border border-border bg-card p-5">
              <p className="font-heading text-xs tracking-[0.16em] text-copper">{index}</p>
              <h3 className="mt-3 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
        <ol className="mt-10 space-y-4 border-l border-border pl-6">
          {timeline.map((item) => (
            <li key={item.year} className="relative">
              <span className="absolute -left-[31px] top-1 size-3 rounded-full bg-copper" aria-hidden="true" />
              <p className="text-sm font-semibold tabular-nums">{item.year}</p>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section id="structure" className="scroll-mt-28 border-y border-border bg-card py-14">
        <div className="container-page">
          <h2 className="text-3xl font-semibold tracking-tight">Структура</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {structure.map((item) => (
              <article key={item.title} className="rounded-2xl border border-border bg-background p-5">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="reasons" className="container-page scroll-mt-28 py-14">
        <h2 className="text-3xl font-semibold tracking-tight">Почему цеха остаются на Велтор</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {reasons.map((item, index) => (
            <article key={item.title} className="rounded-2xl border border-border bg-card p-6">
              <p className="text-xs tracking-[0.16em] text-copper">0{index + 1}</p>
              <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
