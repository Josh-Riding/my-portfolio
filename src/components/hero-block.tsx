import {
  RiArrowRightLine,
  RiNextjsFill,
  RiDatabase2Line,
  RiCodeSSlashLine,
  RiWindyLine,
  RiStackLine,
  RiAmazonLine,
  RiServerLine,
  RiBankCardLine,
  RiCloudLine,
  RiGithubFill,
  RiShieldCheckLine,
} from "@remixicon/react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const STACK = [
  { name: "Next.js", Icon: RiNextjsFill },
  { name: "TypeScript", Icon: RiCodeSSlashLine },
  { name: "Tailwind CSS", Icon: RiWindyLine },
  { name: "tRPC", Icon: RiStackLine },
  { name: "Drizzle ORM", Icon: RiDatabase2Line },
  { name: "PostgreSQL", Icon: RiServerLine },
  { name: "AWS", Icon: RiAmazonLine },
  { name: "Stripe", Icon: RiBankCardLine },
  { name: "Vercel", Icon: RiCloudLine },
  { name: "GitHub", Icon: RiGithubFill },
  { name: "Auth.js", Icon: RiShieldCheckLine },
]

export default function HeroBlock() {
  return (
    <section className="flex w-full items-center justify-center bg-background px-6 py-16 text-foreground">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
          I build things on the internet
        </h1>

        <p className="mt-5 max-w-2xl text-lg text-pretty text-muted-foreground">
          I&apos;m a software engineer focused on shipping SaaS products — from
          architecture to deployment. I write about the tools, decisions, and
          lessons that come with building in public.
        </p>

        <div className="mt-9 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
          <Button size="lg" className="w-full sm:w-auto" asChild>
            <Link href="/stuff-i-built">
              See What I&apos;ve Built
              <RiArrowRightLine data-icon="inline-end" aria-hidden="true" />
            </Link>
          </Button>

          <Button
            size="lg"
            variant="ghost"
            className="w-full sm:w-auto"
            asChild
          >
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>

        <div className="mt-16 w-full">
          <p className="text-xs font-medium tracking-wide text-muted-foreground/80 uppercase">
            I&apos;ve built with
          </p>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:gap-x-12">
            {STACK.map(({ name, Icon }) => (
              <li
                key={name}
                className="flex items-center gap-2 text-muted-foreground/70 transition-colors hover:text-foreground"
              >
                <Icon className="size-5 shrink-0" aria-hidden="true" />
                <span className="text-base font-semibold tracking-tight">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
