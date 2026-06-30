"use client";

import { GitHubCalendar } from "react-github-calendar";
import { useTheme } from "next-themes";

export default function GithubBlock() {
  const { resolvedTheme } = useTheme();

  return (
    <section className="flex w-full justify-center px-6 pb-16 text-foreground">
      <div className="mx-auto w-full max-w-3xl">
        <GitHubCalendar
          username="Josh-Riding"
          colorScheme={resolvedTheme === "dark" ? "dark" : "light"}
          year="last"
          blockRadius={0}
          showColorLegend={false}
          showTotalCount={true}
        />
      </div>
    </section>
  );
}
