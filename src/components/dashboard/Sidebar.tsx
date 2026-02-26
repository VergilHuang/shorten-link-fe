import Link from "next/link"
import { cn } from "@/lib/utils"

export function Sidebar({ className }: { className?: string }) {
  return (
    <aside className={cn("w-64 bg-surface-light dark:bg-surface-dark border-r border-border-light dark:border-border-dark flex-shrink-0 flex flex-col h-screen sticky top-0 hidden md:flex", className)}>
      <div className="p-6 border-b border-border-light dark:border-border-dark">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg overflow-hidden relative">
            <span className="material-symbols-outlined absolute inset-0 m-auto text-center leading-[40px]">link</span>
          </div>
          <div className="flex flex-col">
            <h1 className="text-base font-bold text-text-main dark:text-white leading-tight">Shorty</h1>
            <p className="text-xs text-text-sub dark:text-slate-400 font-medium">Pro Plan</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto py-6 px-3 flex flex-col gap-1">
        <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary font-medium transition-colors">
          <span className="material-symbols-outlined text-[20px]">link</span>
          <span className="text-sm">My Links</span>
        </Link>
        <Link href="/dashboard/analytics" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-sub dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
          <span className="material-symbols-outlined text-[20px] group-hover:text-text-main dark:group-hover:text-slate-200">bar_chart</span>
          <span className="text-sm font-medium group-hover:text-text-main dark:group-hover:text-slate-200">Analytics</span>
        </Link>
        <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-sub dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
          <span className="material-symbols-outlined text-[20px] group-hover:text-text-main dark:group-hover:text-slate-200">settings</span>
          <span className="text-sm font-medium group-hover:text-text-main dark:group-hover:text-slate-200">Settings</span>
        </Link>
         <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-sub dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
          <span className="material-symbols-outlined text-[20px] group-hover:text-text-main dark:group-hover:text-slate-200">code</span>
          <span className="text-sm font-medium group-hover:text-text-main dark:group-hover:text-slate-200">API</span>
        </Link>
      </nav>
      <div className="p-4 border-t border-border-light dark:border-border-dark flex flex-col gap-4">
        <button className="w-full flex items-center justify-center gap-2 h-10 px-4 bg-primary hover:bg-blue-600 text-white text-sm font-bold rounded-lg shadow-sm shadow-blue-500/20 transition-all">
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>New Link</span>
        </button>
        <div className="flex items-center gap-3 px-2">
          <div className="h-8 w-8 rounded-full bg-slate-200 overflow-hidden bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBlka2Kemr8AsSP1e6SuBBR2A_NLVdYLXv6q0StfN_3l4r5Ves53opmMtwB4WWjV_vPZe79fLdPkwGFJDFO05TaFwWt-QwAY9-xvEKRTKck7TJaA2FneshLgMmXqcwYvvkNv6Mf5F3bTDcDCRweWw7I02_pzFrR0C-2SEYwT93Cp8vArKd_yqyokFLkzY5gSS7XVmQdWaiMixKJvZORYwqwuiLpwwsfVu8JVgeQJyCuXaF1t436EjdGabwa8dMEH9LchM01w1INw-Cg')" }}></div>
          <div className="flex flex-col overflow-hidden">
            <p className="text-sm font-medium text-text-main dark:text-white truncate">Tom Cook</p>
            <p className="text-xs text-text-sub truncate">tom@example.com</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
