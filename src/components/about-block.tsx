import { RiFilmLine, RiFireLine, RiFootprintLine } from "@remixicon/react"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const PRINCIPLES = [
  "Simple over clever",
  "Talk to users before building features",
  "Ship it, then improve it",
  "Boring tech for hard problems",
  "Always building something on the side",
]

const INTERESTS = [
  { label: "Cinema", Icon: RiFilmLine },
  { label: "BBQ & Grilling", Icon: RiFireLine },
  { label: "Skateboarding", Icon: RiFootprintLine },
]

export default function AboutBlock() {
  return (
    <section className="flex w-full justify-center px-6 pb-16 text-foreground">
      <div className="mx-auto w-full max-w-3xl">
        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <p className="mb-5 text-xs font-medium tracking-wide text-muted-foreground/80 uppercase">
              How I work
            </p>
            <ul className="flex flex-col gap-3">
              {PRINCIPLES.map((p) => (
                <li key={p} className="text-sm font-medium text-foreground">
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-5 text-xs font-medium tracking-wide text-muted-foreground/80 uppercase">
              Things I'm into
            </p>
            <ul className="flex flex-wrap gap-2">
              {INTERESTS.map(({ label, Icon }) => (
                <li key={label}>
                  <Badge variant="secondary" className="gap-1.5 px-3 py-1.5 text-sm">
                    <Icon className="size-3.5" aria-hidden="true" />
                    {label}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
