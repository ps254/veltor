import type { Metadata } from "next"
import { ArticleBoard } from "@/components/article-board"
import { PageIntro } from "@/components/page-intro"

export const metadata: Metadata = {
  title: "Журнал технолога",
  description: "Заметки Велтор о выборе станков, мощности, оснастке и запуске участка.",
}

export default function BlogPage() {
  return (
    <>
      <PageIntro
        eyebrow="Журнал"
        title="Заметки, по которым выбирают станок"
        lead="Короткие разборы без каталожной воды: мощность, файл, оснастка, шов и то, что ломается на запуске."
        crumbs={[{ href: "/blog", label: "Журнал" }]}
      />
      <div className="container-page py-12">
        <ArticleBoard />
      </div>
    </>
  )
}
