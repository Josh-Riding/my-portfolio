import fs from "fs"
import path from "path"
import matter from "gray-matter"

const POSTS_DIR = path.join(process.cwd(), "src/content/posts")

export type TocItem = { id: string; title: string }

export type PostMeta = {
  slug: string
  category: string
  title: string
  excerpt: string
  date: string
  displayDate: string
  readTime: string
}

export type Post = PostMeta & {
  content: string
  toc: TocItem[]
}

function calcReadTime(content: string): string {
  const words = content.trim().split(/\s+/).length
  const mins = Math.ceil(words / 200)
  return `${mins} min read`
}

function formatDate(isoDate: string): string {
  return new Date(isoDate + "T12:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

function extractToc(content: string): TocItem[] {
  const regex = /^##\s+(.+)$/gm
  const toc: TocItem[] = []
  let match
  while ((match = regex.exec(content)) !== null) {
    toc.push({
      id: match[1]
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-"),
      title: match[1],
    })
  }
  return toc
}

export function getAllPosts(): PostMeta[] {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Denver" })
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".mdx"))
  return files
    .map((filename) => {
      const slug = filename.replace(/\.mdx$/, "")
      const raw = fs.readFileSync(path.join(POSTS_DIR, filename), "utf-8")
      const { data, content } = matter(raw)
      return {
        slug,
        category: data.category as string,
        title: data.title as string,
        excerpt: data.excerpt as string,
        date: data.date as string,
        displayDate: formatDate(data.date as string),
        readTime: calcReadTime(content),
      }
    })
    .filter((post) => post.date <= today)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPostBySlug(slug: string): Post | undefined {
  const filepath = path.join(POSTS_DIR, `${slug}.mdx`)
  if (!fs.existsSync(filepath)) return undefined
  const raw = fs.readFileSync(filepath, "utf-8")
  const { data, content } = matter(raw)
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Denver" })
  if ((data.date as string) > today) return undefined
  return {
    slug,
    category: data.category as string,
    title: data.title as string,
    excerpt: data.excerpt as string,
    date: data.date as string,
    displayDate: formatDate(data.date as string),
    readTime: calcReadTime(content),
    content,
    toc: extractToc(content),
  }
}
