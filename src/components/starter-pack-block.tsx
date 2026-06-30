"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const COMMAND = "npx create-josh-app@latest my-app";

const STACK = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "shadcn/ui",
  "tRPC",
  "Drizzle ORM",
];

export default function StarterPackBlock() {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(COMMAND);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section className="flex w-full items-center justify-center bg-background px-6 py-12 text-foreground">
      <div className="mx-auto flex w-full max-w-lg flex-col items-center text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          The Stack I Actually Ship With
        </h2>
        <p className="mt-3 text-base text-muted-foreground">
          One command. Full-stack Next.js with everything wired up and ready to
          go — no boilerplate bikeshedding.
        </p>

        <div className="mt-8 flex w-full items-center justify-between gap-3 border bg-muted px-4 py-3">
          <div className="flex items-center gap-3 min-w-0">
            <Terminal className="size-4 shrink-0 text-muted-foreground" />
            <code className="truncate text-sm">{COMMAND}</code>
          </div>
          <Button variant="ghost" size="icon" onClick={handleCopy} aria-label="Copy command">
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          </Button>
        </div>

        <Separator className="my-8" />

        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">
          What's included
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {STACK.map((tech) => (
            <span
              key={tech}
              className="border px-3 py-1 text-xs text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
