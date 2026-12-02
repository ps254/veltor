import type { Metadata } from "next"
import { Manrope, Unbounded } from "next/font/google"
import { Suspense } from "react"
import { MobileDock, SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { RequestProvider } from "@/components/request-provider"
import "./globals.css"

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
})

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "cyrillic"],
})

export const metadata: Metadata = {
  title: {
    default: "Велтор — лазерные и фрезерные станки с ЧПУ",
    template: "%s — Велтор",
  },
  description:
    "Велтор производит лазерные, фрезерные и металлорежущие станки с ЧПУ. Сборка в Калуге, сервис в 18 городах России.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${manrope.variable} ${unbounded.variable} h-full antialiased`}>
      <body className="min-h-full bg-background text-foreground">
        <RequestProvider>
          <Suspense fallback={<div className="h-[72px] border-b border-border bg-card md:h-[108px]" />}>
            <SiteHeader />
          </Suspense>
          <main id="content">{children}</main>
          <SiteFooter />
          <MobileDock />
        </RequestProvider>
      </body>
    </html>
  )
}
