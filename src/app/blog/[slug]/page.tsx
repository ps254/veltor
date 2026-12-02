import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { articles, getArticle } from "@/lib/content"

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) return { title: "Журнал" }
  return { title: article.title, description: article.excerpt }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) notFound()
  const more = articles.filter((item) => item.slug !== article.slug).slice(0, 2)

  return (
    <article className="container-page py-10 lg:py-14">
      <nav aria-label="Хлебные крошки" className="text-xs text-muted-foreground">
        <Link href="/blog" className="hover:text-foreground">
          Журнал
        </Link>
        <span className="px-2" aria-hidden="true">/</span>
        <span>{article.topicLabel}</span>
      </nav>
      <p className="mt-6 text-xs tracking-[0.16em] text-copper uppercase">{article.topicLabel}</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-balance">{article.title}</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        {article.date} · {article.minutes} мин чтения
      </p>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{article.excerpt}</p>
      <div className="mt-8 max-w-2xl space-y-5 text-base leading-8">
        {article.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <aside className="mt-12 border-t border-border pt-8">
        <h2 className="text-lg font-semibold">Дальше по теме</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {more.map((item) => (
            <li key={item.slug}>
              <Link href={`/blog/${item.slug}`} className="block rounded-2xl border border-border bg-card p-4 hover:border-copper">
                <span className="text-xs text-copper">{item.topicLabel}</span>
                <span className="mt-1 block font-medium">{item.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </article>
  )
}
