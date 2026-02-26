import { cn } from "@/lib/utils"

export function DashboardHeader({ className, title = "Dashboard" }: { className?: string, title?: string }) {
  return (
    <header className={cn("h-16 flex items-center justify-between px-6 bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-border-dark sticky top-0 z-10", className)}>
      <h2 className="text-lg font-bold text-text-main dark:text-white hidden md:block">{title}</h2>
      <div className="flex items-center gap-4 ml-auto">
        <div className="relative hidden sm:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">search</span>
          <input className="h-9 pl-10 pr-4 rounded-full border border-border-light dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-64 transition-all" placeholder="Search links..." type="text"/>
        </div>
        <button className="relative p-2 text-text-sub hover:text-primary transition-colors">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border border-white dark:border-slate-800"></span>
        </button>
      </div>
    </header>
  )
}
