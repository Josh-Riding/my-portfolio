import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const events: {
  year: string;
  title: string;
  copy: string;
  tag: string;
}[] = [
  {
    year: "2019",
    title: "Where it started",
    copy: "Learned Python and R Studio in college. Data analysis, scripting, and the realization that building things with code was addictive.",
    tag: "Learning",
  },
  {
    year: "Dec 2021",
    title: "First Real World Problem",
    copy: "Built my first product for a real customer while still in college. Shipped something people actually used.",
    tag: "First Client",
  },
  {
    year: "Jun 2022 – Jun 2023",
    title: "Scrapers & side projects",
    copy: "Doing RV sales by day, building scrapers and mini projects by night — tools that ended up being used by coworkers and my wife for their own work.",
    tag: "Side Projects",
  },
  {
    year: "Jun 2023",
    title: "Joined Agent Boost",
    copy: "Started as an analyst, finally putting Python and Databricks to work professionally.",
    tag: "Career",
  },
  {
    year: "Apr 2024",
    title: "Became the developer",
    copy: "Transitioned into the main developer role. Full-time TypeScript and AWS — building the product instead of just analysing the data.",
    tag: "Career",
  },
  {
    year: "Apr 2025",
    title: "Launched koomastudio.com",
    copy: "Shipped my first indie product and fell in love with the T3 stack. Built it, deployed it, kept it running.",
    tag: "indie",
  },
  {
    year: "May 2025",
    title: "First dollar on the internet",
    copy: "Launched dndscrybe.com and made my first dollar from something I completely owned. That one felt different.",
    tag: "Milestone",
  },
  {
    year: "Jun 2025",
    title: "Bolt Hackathon",
    copy: "Entered my first hackathon — the Bolt Hackathon, the largest in the world at the time. Had a blast.",
    tag: "Milestone",
  },
  {
    year: "Nov 2025",
    title: "Started homelabbing",
    copy: "Set up Jellyfin on an old computer and Pi-hole on a thin client. The rabbit hole begins.",
    tag: "Homelab",
  },
  {
    year: "Feb 2026",
    title: "Built my own budget app",
    copy: "Found an open source budgeting app, didn't like it, and built my own — still using SimpleFin Bridge to pull in real transaction data.",
    tag: "Homelab",
  },
  {
    year: "Mar 2026",
    title: "AWS SAA-C03",
    copy: "Started studying for the AWS Solutions Architect Associate cert. Been deep in AWS for years — time to make it official.",
    tag: "Certifying",
  },
];

export default function TimelineBlock() {
  return (
    <section className="flex w-full items-center justify-center bg-muted/30 px-6 py-16 text-foreground">
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-14 text-center">
          <Badge variant="outline" className="mb-4">
            Timeline
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight">How I got here</h2>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
            From college scripts to shipping products full-time.
          </p>
        </div>

        <ol className="relative flex flex-col gap-12">
          {/* Spine: left on mobile, centered on md+ */}
          <span
            className="absolute top-2 bottom-2 left-3 w-px bg-border md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          {events.map((event, i) => {
            const right = i % 2 === 1;
            return (
              <li
                key={event.year}
                className="relative flex items-start md:grid md:grid-cols-2 md:gap-x-12"
              >
                {/* Node dot on the spine */}
                <span
                  className="absolute top-1.5 left-3 z-10 size-2.5 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background md:left-1/2"
                  aria-hidden="true"
                />

                <div
                  className={cn(
                    "pl-10 md:pl-0",
                    right
                      ? "md:col-start-2 md:pl-12 md:text-left"
                      : "md:col-start-1 md:pr-12 md:text-right",
                  )}
                >
                  <div
                    className={cn(
                      "flex flex-wrap items-center gap-2.5",
                      !right && "md:justify-end",
                    )}
                  >
                    <span className="font-mono text-sm font-semibold tabular-nums">
                      {event.year}
                    </span>
                    <Badge variant="secondary">{event.tag}</Badge>
                  </div>
                  <h3 className="mt-2 text-base font-semibold">
                    {event.title}
                  </h3>
                  <p className="mt-1.5 text-sm/relaxed text-muted-foreground">
                    {event.copy}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
