import type { Metadata } from "next"
import { CatalogBrowser } from "@/components/catalog-browser"
import { PageIntro } from "@/components/page-intro"

export const metadata: Metadata = {
  title: "Каталог станков",
  description: "Лазерные, фрезерные и металлорежущие станки Велтор: поля, мощности и цены от.",
}

export default function CatalogPage() {
  return (
    <>
      <PageIntro
        eyebrow="Каталог"
        title="Оборудование Велтор"
        lead="Семь линеек: от настольного CO2 до трубореза на 12 метров. Цена «от» — базовая комплектация без опций, которые вашему цеху не нужны."
        crumbs={[{ href: "/catalog", label: "Каталог" }]}
      />
      <div className="container-page py-10">
        <CatalogBrowser />
      </div>
    </>
  )
}
