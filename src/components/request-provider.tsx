"use client"

import { createContext, useContext, useState } from "react"
import { InquiryForm } from "@/components/inquiry-form"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { company } from "@/lib/content"
import { cn } from "@/lib/utils"

const RequestContext = createContext<(() => void) | null>(null)

export function useRequest() {
  const open = useContext(RequestContext)
  if (!open) throw new Error("Запрос доступен внутри RequestProvider")
  return open
}

export function RequestProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <RequestContext.Provider value={() => setOpen(true)}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-heading text-lg tracking-wide">Запрос инженеру</DialogTitle>
            <DialogDescription>
              Расскажите материал и город. Перезвоним в рабочее время, {company.hoursNote}.
            </DialogDescription>
          </DialogHeader>
          <InquiryForm key={open ? "open" : "closed"} />
        </DialogContent>
      </Dialog>
    </RequestContext.Provider>
  )
}

export function RequestButton({
  children,
  className,
  variant = "default",
}: {
  children: React.ReactNode
  className?: string
  variant?: "default" | "outline" | "secondary"
}) {
  const open = useRequest()
  return (
    <Button type="button" variant={variant} className={cn("h-11 px-4", className)} onClick={open}>
      {children}
    </Button>
  )
}
