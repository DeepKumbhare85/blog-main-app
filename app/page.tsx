
import Link from "next/link"

export default function Page() {
  return (
    <div className="flex min-h-svh p-6">
      <div className="flex max-w-md min-w-0 flex-col gap-6 text-sm leading-loose">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">blog-main-app</h1>
          <p className="mt-1 text-muted-foreground">v0.0.1</p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="font-medium">About</h2>
          <p>
            A modern blog application built with{" "}
            <span className="font-medium">Next.js 16</span> and{" "}
            <span className="font-medium">React 19</span>. Styled with{" "}
            <span className="font-medium">Tailwind CSS v4</span> and{" "}
            <span className="font-medium">shadcn/ui</span> components.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="font-medium">Tech Stack</h2>
          <ul className="flex flex-col gap-1 text-muted-foreground">
            <li>
              <span className="font-mono text-foreground">Next.js 16</span> — App Router, Turbopack dev server
            </li>
            <li>
              <span className="font-mono text-foreground">React 19</span> — Latest React with concurrent features
            </li>
            <li>
              <span className="font-mono text-foreground">Tailwind CSS v4</span> — Utility-first styling
            </li>
            <li>
              <span className="font-mono text-foreground">shadcn/ui</span> — Accessible component library
            </li>
            <li>
              <span className="font-mono text-foreground">next-themes</span> — Dark / light mode support
            </li>
            <li>
              <span className="font-mono text-foreground">TypeScript 5</span> — Full type safety
            </li>
          </ul>
        </div>

        <div>
          <Link
            href="/blog"
            className="text-sm font-medium underline underline-offset-4 hover:text-muted-foreground"
          >
            Go to Blog →
          </Link>
        </div>

        <div className="font-mono text-xs text-muted-foreground">
          (Press <kbd>d</kbd> to toggle dark mode)
        </div>
      </div>
    </div>
  )
}
