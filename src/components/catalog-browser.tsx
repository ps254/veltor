"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { MachineArt } from "@/components/machine-art"
import { categories, formatPrice, getCategory, machines, normalizeSearch } from "@/lib/content"

export function CatalogBrowser() {
  const [category, setCategory] = useState("all")
  const [query, setQuery] = useState("")

  const list = useMemo(() => {
    const needle = normalizeSearch(query)
    return machines.filter((machine) => {
      if (category !== "all" && machine.category !== category) return false
      if (!needle) return true
      const group = getCategory(machine.category)
      const haystack = normalizeSearch(
        [machine.name, machine.tagline, group?.title ?? "", ...machine.materials].join(" ")
      )
      return haystack.includes(needle)
    })
  }, [category, query])

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="catalog-query">
          Поиск по каталогу
        </label>
        <input
          id="catalog-query"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Модель, материал, задача"
          className="h-11 flex-1 rounded-lg border border-input bg-card px-3 text-sm outline-none focus:border-ring focus:ring-3 focus:ring-ring/40"
        />
        <label className="sr-only" htmlFor="catalog-category">
          Направление
        </label>
        <select
          id="catalog-category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="h-11 rounded-lg border border-input bg-card px-3 text-sm"
        >
          <option value="all">Все направления</option>
          {categories.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.menu}
            </option>
          ))}
        </select>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">
        {list.length === 0 ? "Ничего не нашлось" : `В подборе: ${list.length}`}
      </p>
      {list.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-border bg-card px-4 py-12 text-center">
          <p className="text-sm text-muted-foreground">
            Сбросьте фильтр или отправьте запрос — подберём по толщине материала.
          </p>
          <button
            type="button"
            className="mt-4 text-sm font-medium underline underline-offset-4"
            onClick={() => {
              setQuery("")
              setCategory("all")
            }}
          >
            Сбросить фильтр
          </button>
        </div>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((machine) => {
            const group = getCategory(machine.category)
            return (
              <Link
                key={machine.slug}
                href={`/catalog/${machine.category}/${machine.slug}`}
                className="rounded-2xl border border-border bg-card p-4 transition hover:border-copper"
              >
                <div className="rounded-xl bg-sand/70">
                  {group && <MachineArt kind={group.kind} className="h-32 w-full" />}
                </div>
                <p className="mt-3 text-xs tracking-[0.14em] text-copper uppercase">{group?.menu}</p>
                <h2 className="mt-1 text-lg font-semibold">{machine.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{machine.tagline}</p>
                <p className="mt-3 text-sm">
                  {machine.field} · {machine.power}
                </p>
                <p className="mt-2 text-sm font-medium">{formatPrice(machine.price)}</p>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
