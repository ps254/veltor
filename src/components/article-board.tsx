"use client"

import { useState } from "react"
import Link from "next/link"
import { articles, topics } from "@/lib/content"
import { cn } from "@/lib/utils"

export function ArticleBoard({ limit }: { limit?: number }) {
  const [topic, setTopic] = useState<(typeof topics)[number]["id"]>("all")
  const filtered = topic === "all" ? articles : articles.filter((item) => item.topic === topic)
  const visible = typeof limit === "number" ? filtered.slice(0, limit) : filtered

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Темы журнала">
        {topics.map((item) => {
          const selected = item.id === topic
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setTopic(item.id)}
              className={cn(
                "h-9 rounded-full border px-3 text-sm",
                selected ? "border-night bg-night text-[#f6f1ea]" : "border-border bg-card hover:border-night"
              )}
            >
              {item.label}
            </button>
          )
        })}
      </div>
      {visible.length === 0 ? (
        <p className="mt-8 rounded-xl border border-dashed border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground">
          В этой теме пока нет заметок. Откройте «Все» или загляните в каталог.
        </p>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="flex flex-col rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-copper"
            >
              <p className="text-xs tracking-[0.14em] text-copper uppercase">{article.topicLabel}</p>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">{article.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{article.excerpt}</p>
              <p className="mt-4 text-xs text-muted-foreground">
                {article.date} · {article.minutes} мин
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
