"use client"

import { useState } from "react"
import { RiZoomInLine, RiExternalLinkLine } from "@remixicon/react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const screens = [
  {
    id: 1,
    label: "DNDScrybe",
    url: "dndscrybe.com",
    description:
      "The first dollar I made on the internet — and it still runs today. AI-powered session scribe for D&D that records, transcribes, and summarises your tabletop sessions. Built on T3, Stripe, Supabase, AWS S3 & Lambda, Deepgram, and OpenAI.",
    src: "/dndscrybe-full.png",
    alt: "DnDScrybe — D&D session transcription tool",
  },
  {
    id: 2,
    label: "Kooma Studio",
    url: "koomastudio.com",
    description:
      "My first indie product — a LinkedIn dictation tool that helped founders and consultants turn their expertise into weekly posts in their own voice. Got beta users, never quite caught on, but still live. Started rough with T3 and hand-rolled CSS, then rebuilt it after discovering shadcn. Love the domain.",
    src: "/koomastudio-full.png",
    alt: "Kooma Studio — LinkedIn content tool",
  },
  {
    id: 3,
    label: "Microns",
    url: "microns-tawny.vercel.app",
    description:
      "A streak tracker built for real life — not your best days. Track the minimum that keeps you in motion, even when life gets in the way.",
    src: "/microns-hero.png",
    alt: "Microns — streak tracker",
  },
]

export default function GalleryBlock() {
  const [activeId, setActiveId] = useState(screens[0].id)
  const active = screens.find((screen) => screen.id === activeId) ?? screens[0]
  const thumbnails = screens

  return (
    <section className="flex w-full items-center justify-center bg-background px-6 py-20 text-foreground">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <div className="flex flex-col gap-1.5">
          <span className="text-[10px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            Product Screenshots
          </span>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            See Acme in action
          </h2>
        </div>

        <div className="border border-border bg-card shadow-sm">
          <div className="flex items-center gap-2.5 border-b border-border bg-muted px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="size-2.5 border border-border bg-background" />
              <span className="size-2.5 border border-border bg-background" />
              <span className="size-2.5 border border-border bg-background" />
            </div>
            <div className="mx-2 flex flex-1 items-center gap-2 border border-border bg-background px-3 py-1">
              <span className="size-1.5 bg-muted-foreground/30" />
              <span className="flex-1 truncate text-xs text-muted-foreground">
                {active.url}
              </span>
            </div>
            <RiZoomInLine
              className="size-4 shrink-0 text-muted-foreground/40"
              aria-hidden="true"
            />
          </div>

          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                aria-label={`Enlarge ${active.label}`}
                className="group relative block aspect-video w-full cursor-zoom-in overflow-y-auto bg-muted text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
              <img
                key={active.id}
                src={active.src}
                alt={active.alt}
                className="w-full h-auto"
              />
              <span className="pointer-events-none sticky right-3 bottom-3 ml-auto flex w-fit items-center gap-1.5 bg-foreground/70 px-2 py-1 text-[10px] font-medium tracking-wide text-background opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                <RiZoomInLine className="size-3.5" aria-hidden="true" />
                Enlarge
              </span>
              </button>
            </DialogTrigger>

            <DialogContent showCloseButton className="gap-0 p-0 sm:max-w-3xl">
              <DialogTitle className="sr-only">{active.label}</DialogTitle>
              <DialogDescription className="sr-only">
                {active.description}
              </DialogDescription>
              <div className="max-h-[70vh] w-full overflow-y-auto bg-muted">
                <img
                  src={active.src}
                  alt={active.alt}
                  className="w-full h-auto"
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3">
                <span className="text-sm font-semibold tracking-tight text-foreground">
                  {active.label}
                </span>
                <span className="truncate text-xs text-muted-foreground">
                  {active.url}
                </span>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <span className="text-base font-semibold tracking-tight">
                {active.label}
              </span>
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
              {active.description}
            </p>
          </div>
          <Button asChild variant="outline" className="shrink-0 gap-2 text-xs font-medium">
            <a href={`https://${active.url}`} target="_blank" rel="noopener noreferrer">
              <RiExternalLinkLine className="size-3.5" aria-hidden="true" />
              View Live
            </a>
          </Button>
        </div>

        <div className="border-t border-border" />

        <div className="flex flex-col gap-3">
          <span className="text-[10px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            More Screens
          </span>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
            {thumbnails.map((thumb) => {
              const isActive = thumb.id === activeId
              return (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => setActiveId(thumb.id)}
                  className="group flex cursor-pointer flex-col gap-1.5 text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <div
                    className={[
                      "relative aspect-video w-full overflow-hidden border transition-all duration-200",
                      isActive
                        ? "border-foreground/60 ring-1 ring-foreground/20"
                        : "border-border group-hover:border-foreground/30",
                    ].join(" ")}
                  >
                    <img
                      src={thumb.src}
                      alt={thumb.alt}
                      className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    {!isActive && (
                      <div className="absolute inset-0 bg-foreground/0 transition-colors duration-200 group-hover:bg-foreground/5" />
                    )}
                  </div>
                  <span
                    className={[
                      "truncate text-xs font-medium transition-colors",
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground group-hover:text-foreground/70",
                    ].join(" ")}
                  >
                    {thumb.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
