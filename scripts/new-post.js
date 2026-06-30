import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const POSTS_DIR = path.join(__dirname, "../src/content/posts")

function availableFilename() {
  const base = path.join(POSTS_DIR, "untitled.mdx")
  if (!fs.existsSync(base)) return "untitled.mdx"
  let i = 1
  while (fs.existsSync(path.join(POSTS_DIR, `untitled-${i}.mdx`))) i++
  return `untitled-${i}.mdx`
}

function tomorrow() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().split("T")[0]
}

const filename = availableFilename()
const filepath = path.join(POSTS_DIR, filename)

const content = `---
title: "Untitled"
category: "Engineering"
excerpt: ""
date: "${tomorrow()}"
---

`

fs.writeFileSync(filepath, content)
console.log(`Created: src/content/posts/${filename}`)
