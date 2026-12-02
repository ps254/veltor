import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function NotFound() {
  return (
    <div className="container-page py-24">
      <p className="text-xs tracking-[0.16em] text-copper uppercase">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Такой страницы нет</h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
        Ссылка устарела или модель переехала в другую линейку. Каталог и журнал на месте.
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/catalog" className={cn(buttonVariants(), "h-11 px-5")}>
          В каталог
        </Link>
        <Link href="/" className={cn(buttonVariants({ variant: "outline" }), "h-11 px-5")}>
          На главную
        </Link>
      </div>
    </div>
  )
}
