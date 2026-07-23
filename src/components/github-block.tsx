"use client";

import { useEffect, useState } from "react";
import { GitHubCalendar } from "react-github-calendar";
import { useTheme } from "next-themes";

export default function GithubBlock() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="flex w-full justify-center px-6 pb-16 text-foreground">
      <div className="mx-auto w-full max-w-3xl">
        {mounted && (
          <GitHubCalendar
            username="Josh-Riding"
            colorScheme={resolvedTheme === "dark" ? "dark" : "light"}
            year="last"
            blockRadius={0}
            showColorLegend={false}
            showTotalCount={true}
          />
        )}
      </div>
    </section>
  );
}
