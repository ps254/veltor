"use client"

import { FormEvent, useId, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { interests } from "@/lib/content"

type Errors = Partial<Record<"name" | "phone" | "interest" | "consent", string>>

const fieldClass = "h-11 bg-card px-3"

export function InquiryForm({
  intent,
  preset,
}: {
  intent?: string
  preset?: string
}) {
  const [errors, setErrors] = useState<Errors>({})
  const [ticket, setTicket] = useState<string | null>(null)
  const formId = useId()

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get("name") ?? "").trim()
    const phone = String(data.get("phone") ?? "").trim()
    const interest = intent ?? String(data.get("interest") ?? "")
    const consent = data.get("consent")
    const next: Errors = {}
    if (name.length < 2) next.name = "Напишите, как к вам обращаться."
    if (!/^(\+7|8|7)?[\s\-()]*\d(?:[\s\-()]*\d){9,}$/.test(phone)) {
      next.phone = "Нужен телефон, по которому можно перезвонить."
    }
    if (!interest) next.interest = "Выберите, о чём запрос."
    if (!consent) next.consent = "Без согласия с политикой заявку не отправляем."
    setErrors(next)
    if (Object.keys(next).length) return
    const number = `VL-${Math.floor(1000 + Math.random() * 9000)}`
    setTicket(number)
  }

  if (ticket) {
    return (
      <div className="rounded-xl border border-border bg-sand/60 p-5">
        <p className="font-heading text-xs tracking-[0.16em] text-copper">ЗАЯВКА {ticket}</p>
        <p className="mt-3 text-lg font-semibold tracking-tight">Запрос записан.</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Инженер отдела продаж перезвонит в рабочий день, с 9:00 до 18:00 по Москве.
          Если вопрос срочный, назовите номер заявки.
        </p>
        <Button className="mt-4 h-11 px-4" type="button" onClick={() => setTicket(null)}>
          Новый запрос
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <div className="grid gap-2">
        <Label htmlFor={`${formId}-name`}>Имя</Label>
        <Input
          id={`${formId}-name`}
          name="name"
          autoComplete="name"
          placeholder="Анна"
          aria-invalid={Boolean(errors.name)}
          className={fieldClass}
        />
        {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor={`${formId}-phone`}>Телефон</Label>
          <Input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+7 900 000-00-00"
            aria-invalid={Boolean(errors.phone)}
            className={fieldClass}
          />
          {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${formId}-city`}>Город</Label>
          <Input id={`${formId}-city`} name="city" placeholder="Калуга" className={fieldClass} />
        </div>
      </div>
      {intent ? (
        <input type="hidden" name="interest" value={intent} />
      ) : (
        <div className="grid gap-2">
          <Label htmlFor={`${formId}-interest`}>О чём запрос</Label>
          <select
            id={`${formId}-interest`}
            name="interest"
            defaultValue={preset ?? ""}
            aria-invalid={Boolean(errors.interest)}
            className="h-11 rounded-lg border border-input bg-card px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option value="">Выберите направление</option>
            {interests.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {errors.interest && <p className="text-sm text-destructive">{errors.interest}</p>}
        </div>
      )}
      <div className="grid gap-2">
        <Label htmlFor={`${formId}-note`}>Материал и задача</Label>
        <Textarea
          id={`${formId}-note`}
          name="note"
          placeholder="Фанера 8 мм, лист 1500×1500, около 40 деталей в смену"
          className="min-h-28 bg-card px-3 py-2"
        />
      </div>
      <label className="flex items-start gap-2 text-sm text-muted-foreground">
        <input
          type="checkbox"
          name="consent"
          className="mt-1 accent-[#b84312]"
          aria-invalid={Boolean(errors.consent)}
        />
        <span>
          Соглашаюсь на обработку данных, чтобы перезвонили по этой заявке.{" "}
          <Link href="/privacy" className="text-foreground underline underline-offset-2">
            Политика
          </Link>
          .
        </span>
      </label>
      {errors.consent && <p className="text-sm text-destructive">{errors.consent}</p>}
      <Button type="submit" className="h-11 px-5">
        Отправить запрос
      </Button>
    </form>
  )
}
