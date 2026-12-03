import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col justify-center px-6 py-24">
      <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">404</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight">That page is not here.</h1>
      <p className="mt-4 text-muted-foreground">
        The link may be old, or the article may have moved. Start from the homepage or browse the guides.
      </p>
      <p className="mt-6 flex gap-5">
        <Link href="/" className="font-semibold text-primary underline">Back home</Link>
        <Link href="/blog" className="font-semibold text-primary underline">Read the guides</Link>
      </p>
    </main>
  )
}
