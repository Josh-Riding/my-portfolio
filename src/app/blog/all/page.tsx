import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { RiArrowRightLine } from "@remixicon/react";
import { getAllPosts } from "@/lib/posts";

const posts = getAllPosts();

export const metadata = {
  title: "All Articles — JoshRiding",
};

export default function BlogAllPage() {
  return (
    <section className="flex w-full items-center justify-center bg-background px-6 py-16 text-foreground">
      <div className="mx-auto w-full max-w-2xl">
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              Blog
            </p>
            <h1 className="text-2xl font-bold tracking-tight">All articles</h1>
          </div>
          <span className="text-xs text-muted-foreground tabular-nums">
            {posts.length} Articles
          </span>
        </div>

        <Separator className="mt-5 mb-8" />

        <div className="flex flex-col gap-0">
          {posts.map((post, index) => (
            <div key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex flex-col gap-2.5 py-5 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant="outline"
                    className="border-border text-[10px] tracking-wide uppercase"
                  >
                    {post.category}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {post.displayDate}
                  </span>
                  <span className="ml-auto text-xs text-muted-foreground">
                    {post.readTime}
                  </span>
                </div>

                <h2 className="text-sm leading-snug font-semibold tracking-tight text-foreground transition-colors group-hover:text-foreground/70">
                  {post.title}
                </h2>

                <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>

                <span className="flex items-center gap-1 text-xs text-muted-foreground transition-colors group-hover:text-foreground">
                  Read
                  <RiArrowRightLine className="size-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
              {index < posts.length - 1 && <Separator />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
