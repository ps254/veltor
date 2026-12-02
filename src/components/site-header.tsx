"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Search } from "lucide-react"
import { Logo } from "@/components/logo"
import { RequestButton } from "@/components/request-provider"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  categories,
  company,
  getCategory,
  machines,
  normalizeSearch,
  searchMachines,
} from "@/lib/content"
import { cn } from "@/lib/utils"

const companyLinks = [
  { href: "/company", label: "О компании" },
  { href: "/company#structure", label: "Структура" },
  { href: "/company#reasons", label: "Почему Велтор" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [menu, setMenu] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState("")

  const results = query.trim().length < 2 ? machines.slice(0, 4) : searchMachines(query).slice(0, 8)

  return (
    <header className="sticky top-0 z-40">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-card focus:px-3 focus:py-2"
      >
        К содержанию
      </a>
      <div className="hidden bg-night text-[#f6f1ea]/80 md:block">
        <div className="container-page flex h-9 items-center justify-between text-xs">
          <span>Калуга · производство и склад</span>
          <span>
            {company.hours} · {company.hoursNote}
          </span>
          <a href={company.phoneHref} className="text-[#f6f1ea] hover:text-white">
            {company.phone}
          </a>
        </div>
      </div>
      <div className="border-b border-border bg-card/95 backdrop-blur">
        <div className="container-page flex h-[72px] items-center gap-6">
          <Logo />
          <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Основное меню">
            <Drop label="Оборудование" active={pathname.startsWith("/catalog") || pathname.startsWith("/parts")}>
              <div className="grid w-[460px] grid-cols-2 gap-1 p-2">
                {categories.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/catalog/${item.slug}`}
                    className="rounded-md px-3 py-2 text-sm hover:bg-sand"
                  >
                    {item.menu}
                  </Link>
                ))}
                <Link href="/parts" className="rounded-md px-3 py-2 text-sm hover:bg-sand">
                  Комплектующие
                </Link>
                <Link href="/catalog" className="rounded-md px-3 py-2 text-sm font-medium text-copper hover:bg-sand">
                  Весь каталог
                </Link>
              </div>
            </Drop>
            <Drop label="Компания" active={pathname.startsWith("/company")}>
              <div className="w-56 p-2">
                {companyLinks.map((item) => (
                  <Link key={item.href} href={item.href} className="block rounded-md px-3 py-2 text-sm hover:bg-sand">
                    {item.label}
                  </Link>
                ))}
              </div>
            </Drop>
            <NavLink href="/dealers" active={pathname.startsWith("/dealers")}>
              Дилерам
            </NavLink>
            <NavLink href="/support" active={pathname.startsWith("/support")}>
              Поддержка
            </NavLink>
            <NavLink href="/contacts" active={pathname.startsWith("/contacts")}>
              Контакты
            </NavLink>
            <NavLink href="/blog" active={pathname.startsWith("/blog")}>
              Журнал
            </NavLink>
          </nav>
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-11"
              aria-label="Поиск по станкам"
              onClick={() => setSearchOpen(true)}
            >
              <Search />
            </Button>
            <a
              href={company.phoneHref}
              className="hidden text-sm font-semibold tabular-nums xl:inline"
            >
              {company.phone}
            </a>
            <RequestButton className="hidden sm:inline-flex">Запрос</RequestButton>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-11 lg:hidden"
              aria-label={menu ? "Закрыть меню" : "Открыть меню"}
              onClick={() => setMenu(true)}
            >
              <Menu />
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={menu} onOpenChange={setMenu}>
        <DialogContent className="top-0 left-0 h-dvh w-full max-w-none translate-x-0 translate-y-0 rounded-none sm:max-w-none">
          <DialogHeader>
            <DialogTitle>Меню</DialogTitle>
            <DialogDescription>Каталог, компания и сервис Велтор.</DialogDescription>
          </DialogHeader>
          <div className="max-h-[calc(100dvh-8rem)] space-y-6 overflow-y-auto pr-1">
            <div>
              <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">Оборудование</p>
              <div className="mt-2 grid gap-1">
                {categories.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/catalog/${item.slug}`}
                    onClick={() => setMenu(false)}
                    className="rounded-md px-2 py-2 text-base hover:bg-sand"
                  >
                    {item.menu}
                  </Link>
                ))}
                <Link href="/parts" onClick={() => setMenu(false)} className="rounded-md px-2 py-2 hover:bg-sand">
                  Комплектующие
                </Link>
              </div>
            </div>
            <div className="grid gap-1">
              {[
                ...companyLinks,
                { href: "/dealers", label: "Дилерам" },
                { href: "/support", label: "Поддержка" },
                { href: "/contacts", label: "Контакты" },
                { href: "/blog", label: "Журнал" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenu(false)}
                  className="rounded-md px-2 py-2 text-base hover:bg-sand"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <RequestButton className="w-full">Запрос</RequestButton>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Поиск по станкам</DialogTitle>
            <DialogDescription>Модель, материал или задача: фанера, труба, шов.</DialogDescription>
          </DialogHeader>
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="VL-F 1530 или нержавейка"
            className="h-11 px-3"
            aria-label="Строка поиска"
          />
          <ul className="max-h-80 space-y-1 overflow-y-auto">
            {results.length === 0 && (
              <li className="px-2 py-6 text-sm text-muted-foreground">
                Ничего не нашлось. Спросите инженера — подберём по толщине, а не по названию.
              </li>
            )}
            {results.map((machine) => {
              const category = getCategory(machine.category)
              return (
                <li key={machine.slug}>
                  <Link
                    href={`/catalog/${machine.category}/${machine.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="block rounded-md px-2 py-2 hover:bg-sand"
                  >
                    <span className="block text-sm font-medium">{machine.name}</span>
                    <span className="block text-xs text-muted-foreground">
                      {category?.title} · {machine.field}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
          {query.trim().length < 2 && (
            <p className="text-xs text-muted-foreground">
              Показаны ходовые модели. Запрос «{normalizeSearch("фанера") || "фанера"}» сузит список.
            </p>
          )}
        </DialogContent>
      </Dialog>
    </header>
  )
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string
  active: boolean
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className={cn(
        "rounded-md px-3 py-2 text-sm text-foreground/80 hover:bg-sand hover:text-foreground",
        active && "bg-sand text-foreground"
      )}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </Link>
  )
}

function Drop({
  label,
  active,
  children,
}: {
  label: string
  active: boolean
  children: React.ReactNode
}) {
  return (
    <div className="group relative">
      <button
        type="button"
        className={cn(
          "rounded-md px-3 py-2 text-sm text-foreground/80 hover:bg-sand hover:text-foreground",
          active && "bg-sand text-foreground"
        )}
        aria-haspopup="true"
      >
        {label}
      </button>
      <div className="invisible absolute top-full left-0 z-20 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        <div className="rounded-xl border border-border bg-card shadow-lg">{children}</div>
      </div>
    </div>
  )
}

export function MobileDock() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 p-3 backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={company.phoneHref}
          className="inline-flex h-11 items-center justify-center rounded-lg border border-border text-sm font-medium"
        >
          Позвонить
        </a>
        <RequestButton>Запрос</RequestButton>
      </div>
    </div>
  )
}
