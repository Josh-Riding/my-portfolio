"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import type { TocItem } from "@/lib/posts"

export function ArticleToc({ toc }: { toc: TocItem[] }) {
  const [active, setActive] = React.useState(toc[0]?.id ?? "")

  React.useEffect(() => {
    const update = () => {
      const threshold = window.innerHeight * 0.3
      let current = toc[0]?.id ?? ""
      for (const item of toc) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = item.id
        }
      }
      setActive(current)
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [toc])

  return (
    <aside className="hidden w-52 shrink-0 md:block">
      <p className="mb-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
        On This Page
      </p>
      <nav className="flex flex-col border-l border-border">
        {toc.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => setActive(item.id)}
            aria-current={active === item.id ? "page" : undefined}
            className={cn(
              "-ml-px border-l py-1.5 pl-4 text-sm transition-colors",
              active === item.id
                ? "border-primary font-medium text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {item.title}
          </a>
        ))}
      </nav>
    </aside>
  )
}
