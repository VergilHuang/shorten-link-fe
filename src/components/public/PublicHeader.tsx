import Link from "next/link"
import { cn } from "@/lib/utils"

export function PublicHeader({ className }: { className?: string }) {
  return (
    <header className={cn("sticky top-0 z-50 w-full border-b border-border-light dark:border-border-dark bg-white/80 dark:bg-background-dark/80 backdrop-blur-md", className)}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <span className="material-symbols-outlined text-2xl">link</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-text-main dark:text-white">ShortenLink</span>
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="#" className="text-sm font-medium text-text-sub hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors">Features</Link>
          <Link href="#" className="text-sm font-medium text-text-sub hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors">Pricing</Link>
          <Link href="#" className="text-sm font-medium text-text-sub hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors">Analytics</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden sm:flex h-9 items-center justify-center rounded-lg px-4 text-sm font-semibold text-text-sub hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors">
            Login
          </Link>
          <Link href="/signup" className="flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-white hover:bg-primary/90 shadow-sm transition-all hover:shadow-primary/25">
            Sign Up
          </Link>
        </div>
      </div>
    </header>
  )
}
