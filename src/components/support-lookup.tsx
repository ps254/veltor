"use client"

import { FormEvent, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { serialRegistry } from "@/lib/content"

export function SupportLookup() {
  const params = useSearchParams()
  const initial = (params.get("q") ?? "").toUpperCase()
  const [value, setValue] = useState(initial)
  const [checked, setChecked] = useState(initial)

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    setChecked(value.trim().toUpperCase())
  }

  const record = checked ? serialRegistry[checked] : undefined
  const missing = Boolean(checked) && !record

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-7">
      <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="lookup">
          Серийный номер
        </label>
        <input
          id="lookup"
          value={value}
          onChange={(event) => setValue(event.target.value.toUpperCase())}
          placeholder="VL-25112"
          className="h-11 flex-1 rounded-lg border border-input bg-background px-3 font-mono text-sm tracking-wide outline-none focus:border-ring focus:ring-3 focus:ring-ring/40"
        />
        <button type="submit" className="h-11 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground">
          Открыть карточку
        </button>
      </form>
      <p className="mt-3 text-xs text-muted-foreground">
        Проверочные номера: VL-24081, VL-25112, VL-26004.
      </p>
      {!checked && (
        <p className="mt-6 text-sm leading-6 text-muted-foreground">
          Номер выбит на шильдике и продублирован у электрошкафа. По нему видно модель, дату отгрузки и жива ли гарантия.
        </p>
      )}
      {record && (
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs tracking-[0.14em] text-muted-foreground uppercase">Модель</dt>
            <dd className="mt-1 text-lg font-semibold">{record.model}</dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.14em] text-muted-foreground uppercase">Отгрузка</dt>
            <dd className="mt-1">{record.shipped}</dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.14em] text-muted-foreground uppercase">Гарантия</dt>
            <dd className="mt-1">{record.warranty}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs tracking-[0.14em] text-muted-foreground uppercase">Статус</dt>
            <dd className="mt-1 text-sm leading-6">{record.status}</dd>
          </div>
        </dl>
      )}
      {missing && (
        <div className="mt-6 rounded-xl border border-dashed border-border bg-sand/50 p-4">
          <p className="text-sm font-medium">Карточки {checked} нет.</p>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Проверьте символы: буква, дефис, пять цифр. Если табличка стёрта, напишите в сервис — сопоставим станок по узлу головы.
          </p>
          <Link href="/contacts" className="mt-3 inline-flex text-sm font-medium underline underline-offset-4">
            Написать в сервис
          </Link>
        </div>
      )}
    </div>
  )
}
