import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { AdvantageTabs } from "@/components/advantage-tabs"
import { ArticleBoard } from "@/components/article-board"
import { MachineArt } from "@/components/machine-art"
import { RequestButton } from "@/components/request-provider"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { buttonVariants } from "@/components/ui/button"
import {
  categories,
  company,
  faqs,
  formatPrice,
  getCategory,
  heroSlugs,
  industries,
  priceFrom,
} from "@/lib/content"
import { cn } from "@/lib/utils"

export function HomePage() {
  const hero = heroSlugs
    .map((slug) => getCategory(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))

  return (
    <>
      <section className="relative overflow-hidden bg-night text-[#f6f1ea]">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(246,241,234,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(246,241,234,0.08) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="container-page relative grid items-center gap-8 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#d4652d] uppercase">
              Производитель станков с ЧПУ
            </p>
            <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl lg:leading-[1.05]">
              Лазерные и фрезерные станки Велтор
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-[#f6f1ea]/75">
              Собираем лазерное, фрезерное и металлообрабатывающее оборудование с ЧПУ и
              комплектующие к нему. Под задачу цеха, а не под самую дорогую строку прайса.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/catalog" className={cn(buttonVariants(), "h-11 bg-copper px-5 text-primary-foreground hover:bg-copper/90")}>
                Смотреть каталог
              </Link>
              <RequestButton
                variant="outline"
                className="border-white/25 bg-transparent text-[#f6f1ea] hover:bg-white/10 hover:text-white"
              >
                Запросить подбор
              </RequestButton>
            </div>
          </div>
          <MachineArt kind="fiber" tone="dark" className="hidden w-full lg:block" />
        </div>
      </section>

      <div className="container-page relative z-10 -mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {hero.map((item) => (
          <Link
            key={item.slug}
            href={`/catalog/${item.slug}`}
            className="rounded-2xl border border-border bg-card p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-copper"
          >
            <MachineArt kind={item.kind} className="h-16 w-full" />
            <p className="mt-2 text-sm font-medium leading-5">{item.menu}</p>
          </Link>
        ))}
      </div>

      <section className="container-page py-16 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 className="text-3xl font-semibold tracking-tight text-balance lg:col-span-7 lg:text-4xl">
            Велтор — когда участку нужен станок, который выходит в смену, а не стоит в ожидании запчасти.
          </h2>
          <div className="lg:col-span-5">
            <p className="text-sm leading-7 text-muted-foreground">
              Под маркой Велтор выходят лазерные, фрезерные и металлорежущие станки под дерево,
              пластик, ткань и металл. Сервис есть в {company.cities} городах России: от
              Калининграда до Иркутска. Расходники, которые заканчиваются первыми, лежат на складах
              в Калуге и Новосибирске.
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2">
              {[
                ["2009", "год первой серии"],
                ["18", "городов с сервисом"],
                ["7", "линеек оборудования"],
                ["3", "проверки ОТК"],
              ].map(([value, label]) => (
                <div key={label} className="border-t border-border pt-3">
                  <dt className="text-2xl font-semibold tabular-nums">{value}</dt>
                  <dd className="text-xs text-muted-foreground">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {industries.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group overflow-hidden rounded-2xl border border-border bg-card"
            >
              <IndustryPanel tone={item.tone} title={item.title} />
              <p className="p-5 text-sm leading-6 text-muted-foreground">{item.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card py-16 lg:py-20">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.16em] text-copper uppercase">Каталог</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">Наше оборудование</h2>
            </div>
            <Link href="/catalog" className="text-sm font-medium underline-offset-4 hover:underline">
              Все модели
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {categories.map((item) => (
              <Link
                key={item.slug}
                href={`/catalog/${item.slug}`}
                className="group flex flex-col rounded-2xl border border-border bg-background p-4 transition hover:border-copper"
              >
                <div className="rounded-xl bg-sand/70">
                  <MachineArt kind={item.kind} className="h-36 w-full" />
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.card}</p>
                <p className="mt-3 text-xs leading-5 text-muted-foreground">{item.range}</p>
                <p className="mt-4 flex items-center justify-between text-sm font-medium">
                  <span>{formatPrice(priceFrom(item.slug))}</span>
                  <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-night py-16 text-[#f6f1ea] lg:py-20">
        <div className="container-page grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-balance lg:text-4xl">
              Велтор — сильнее с каждым станком, который не простаивает.
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#f6f1ea]/75">
              По серийному номеру с шильдика открываем карточку машины: состав, дату отгрузки и
              статус гарантии. Поддержка не заканчивается вместе с первым владельцем — номер
              работает и у того, кто купил станок с рук.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/company" className={cn(buttonVariants(), "h-11 bg-[#f6f1ea] px-5 text-night hover:bg-white")}>
                Подробнее о компании
              </Link>
              <Link href="/support" className="inline-flex h-11 items-center px-2 text-sm text-[#f6f1ea]/80 underline-offset-4 hover:underline">
                Проверить номер
              </Link>
            </div>
          </div>
          <form action="/support" className="rounded-2xl border border-white/15 bg-white/5 p-5">
            <label htmlFor="serial" className="text-sm font-medium">
              Серийный номер
            </label>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <input
                id="serial"
                name="q"
                placeholder="Например, VL-25112"
                className="h-11 flex-1 rounded-lg border border-white/15 bg-night px-3 text-sm outline-none placeholder:text-white/40 focus:border-[#d4652d]"
              />
              <button type="submit" className="h-11 rounded-lg bg-copper px-4 text-sm font-medium text-white">
                Найти станок
              </button>
            </div>
            <p className="mt-3 text-xs leading-5 text-[#f6f1ea]/55">
              Для примера: VL-24081, VL-25112, VL-26004. Чужой номер честно скажет, что карточки нет.
            </p>
          </form>
        </div>
      </section>

      <section className="container-page py-16 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-xs tracking-[0.16em] text-copper uppercase">Сервис</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">Наши преимущества</h2>
            <div className="mt-6">
              <AdvantageTabs />
            </div>
          </div>
          <aside className="rounded-2xl bg-sand p-6 lg:col-span-4 lg:p-8">
            <h3 className="text-xl font-semibold tracking-tight text-balance">
              Завод одного контура: от рамы до обучения оператора отвечает одна очередь.
            </h3>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Раму, портал, электрику и пусконаладку не раздаём разным поставщикам. Претензия по
              геометрии и вопрос по обучению попадают в одну карточку станка.
            </p>
            <Link href="/company#production" className="mt-6 inline-flex text-sm font-medium underline-offset-4 hover:underline">
              Как устроена сборка
            </Link>
          </aside>
        </div>
      </section>

      <section className="border-y border-border bg-card py-16">
        <div className="container-page grid gap-8 lg:grid-cols-12">
          <h2 className="text-3xl font-semibold tracking-tight lg:col-span-4">Вопросы, которые задают до договора</h2>
          <Accordion className="lg:col-span-8" defaultValue={["years"]}>
            {faqs.map((item) => (
              <AccordionItem key={item.id} value={item.id} className="border-border">
                <AccordionTrigger className="py-4 text-base font-medium hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-7 text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="container-page py-16 lg:py-20">
        <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-2">
          <div className="bg-sand p-2">
            <MachineArt kind="router" className="h-72 w-full" />
          </div>
          <div className="p-6 lg:p-10">
            <p className="text-xs tracking-[0.16em] text-copper uppercase">Партнёрам</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">Дилерство Велтор</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Дилера выбираем так же тщательно, как поставщика оптики. Нужны живой демозал, два
              аттестованных инженера и склад расходников. Срыв сроков сервиса два квартала подряд
              останавливает новые отгрузки, пока полка снова не заполнена.
            </p>
            <Link href="/dealers" className={cn(buttonVariants(), "mt-6 h-11 px-5")}>
              Условия для дилеров
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-background py-16">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.16em] text-copper uppercase">Журнал технолога</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">Заметки, по которым выбирают станок</h2>
            </div>
            <Link href="/blog" className="text-sm font-medium underline-offset-4 hover:underline">
              Все материалы
            </Link>
          </div>
          <div className="mt-8">
            <ArticleBoard limit={6} />
          </div>
        </div>
      </section>
    </>
  )
}

function IndustryPanel({
  tone,
  title,
}: {
  tone: "wood" | "sign" | "metal"
  title: string
}) {
  const style =
    tone === "wood"
      ? {
          background:
            "repeating-linear-gradient(90deg, rgba(60,32,16,0.18) 0 2px, transparent 2px 18px), linear-gradient(160deg, #c48955, #7a4e2c)",
        }
      : tone === "sign"
        ? {
            background:
              "radial-gradient(circle at 20% 30%, rgba(255,250,246,0.35), transparent 28%), linear-gradient(145deg, #b84312, #6e2c16 70%)",
          }
        : {
            background:
              "repeating-linear-gradient(135deg, rgba(255,255,255,0.08) 0 2px, transparent 2px 10px), linear-gradient(160deg, #314155, #1b2836)",
          }

  return (
    <div className="relative h-44" style={style}>
      <p className="absolute bottom-4 left-4 text-sm font-semibold tracking-[0.14em] text-white uppercase">
        {title}
      </p>
    </div>
  )
}
