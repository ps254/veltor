import type { Metadata } from "next"
import { PageIntro } from "@/components/page-intro"
import { company } from "@/lib/content"

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description: "Как Велтор использует имя и телефон из заявки на подбор станка.",
}

export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Документы"
        title="Политика конфиденциальности"
        lead="Коротко: имя, телефон и комментарий нужны, чтобы перезвонить по станку. Не для рассылок и не для передачи третьим лицам."
        crumbs={[{ href: "/privacy", label: "Политика" }]}
      />
      <div className="container-page py-12">
        <div className="max-w-3xl space-y-5 text-sm leading-7">
          <p>
            Заявку на сайте оставляет сам посетитель: имя, телефон, город и описание задачи. В этой сборке форма только подтверждает обращение на странице и не отправляет поля на сервер.
          </p>
          <p>
            Когда приём заявок будет подключён, эти сведения понадобятся отделу продаж и сервиса {company.name}, чтобы перезвонить по оборудованию. Паспорт, реквизиты карты и пароли не запрашиваются. Заявка не уходит в рекламные сети и не включает рассылку.
          </p>
          <p>
            Вопросы по данным: {company.email} или {company.phone}. Сайт не подключает сторонние счётчики.
          </p>
        </div>
      </div>
    </>
  )
}
