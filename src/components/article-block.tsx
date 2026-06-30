import { RiTimeLine } from "@remixicon/react"
import { MDXRemote } from "next-mdx-remote/rsc"
import { Badge } from "@/components/ui/badge"
import { ArticleToc } from "@/components/article-toc"
import type { Post } from "@/lib/posts"

const mdxComponents = {
  h2: ({ children, ...props }: React.ComponentPropsWithoutRef<"h2">) => {
    const id = String(children)
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
    return (
      <h2
        id={id}
        className="mt-8 text-xl font-semibold tracking-tight scroll-mt-6"
        {...props}
      >
        {children}
      </h2>
    )
  },
  p: (props: React.ComponentPropsWithoutRef<"p">) => (
    <p className="mt-4 text-[15px]/relaxed text-foreground/80" {...props} />
  ),
}

export default function ArticleBlock({ post }: { post: Post }) {
  return (
    <section className="flex min-h-svh w-full justify-center bg-background px-6 py-16 text-foreground">
      <div className="mx-auto w-full max-w-4xl">
        <div className="max-w-2xl">
          <Badge variant="secondary" className="mb-4">
            {post.category}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-balance">
            {post.title}
          </h1>
          <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="tabular-nums">{post.displayDate}</span>
            <span className="flex items-center gap-1">
              <RiTimeLine className="size-3.5" aria-hidden="true" />
              {post.readTime}
            </span>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-10 md:flex-row md:gap-12">
          <div className="min-w-0 flex-1">
            <MDXRemote source={post.content} components={mdxComponents} />
          </div>
          <ArticleToc toc={post.toc} />
        </div>
      </div>
    </section>
  )
}
