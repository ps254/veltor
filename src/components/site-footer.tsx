import Link from "next/link"
import { Logo } from "@/components/logo"
import { RequestButton } from "@/components/request-provider"
import { categories, company } from "@/lib/content"

export function SiteFooter() {
  return (
    <footer className="bg-night text-[#f6f1ea] pb-24 md:pb-0">
      <div className="container-page grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo tone="light" />
          <p className="mt-4 max-w-xs text-sm leading-6 text-[#f6f1ea]/70">
            Лазерные, фрезерные и металлорежущие станки с ЧПУ. Сборка в Калуге, склад ещё и в Новосибирске.
          </p>
          <RequestButton className="mt-5">Отправить запрос</RequestButton>
        </div>
        <div className="md:col-span-3">
          <p className="text-xs tracking-[0.16em] text-[#d4652d] uppercase">Оборудование</p>
          <ul className="mt-3 space-y-2 text-sm text-[#f6f1ea]/80">
            {categories.map((item) => (
              <li key={item.slug}>
                <Link href={`/catalog/${item.slug}`} className="hover:text-white">
                  {item.menu}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/parts" className="hover:text-white">
                Комплектующие
              </Link>
            </li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="text-xs tracking-[0.16em] text-[#d4652d] uppercase">Компания</p>
          <ul className="mt-3 space-y-2 text-sm text-[#f6f1ea]/80">
            <li><Link href="/company" className="hover:text-white">О компании</Link></li>
            <li><Link href="/dealers" className="hover:text-white">Дилерам</Link></li>
            <li><Link href="/support" className="hover:text-white">Поддержка</Link></li>
            <li><Link href="/blog" className="hover:text-white">Журнал</Link></li>
            <li><Link href="/contacts" className="hover:text-white">Контакты</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Политика</Link></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-xs tracking-[0.16em] text-[#d4652d] uppercase">Связь</p>
          <ul className="mt-3 space-y-2 text-sm text-[#f6f1ea]/80">
            <li>
              <a href={company.phoneHref} className="text-base font-semibold text-white">
                {company.phone}
              </a>
            </li>
            <li>{company.hours}</li>
            <li>{company.hoursNote}</li>
            <li>
              <a href={`mailto:${company.email}`} className="hover:text-white">
                {company.email}
              </a>
            </li>
            <li>{company.address}</li>
            <li>Склад: {company.warehouse}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-4 text-xs text-[#f6f1ea]/50 sm:flex-row sm:justify-between">
          <p>© {company.founded}–2026 {company.legal}. Производство в Калуге.</p>
          <Link href="/privacy" className="hover:text-white">Политика конфиденциальности</Link>
        </div>
      </div>
    </footer>
  )
}
