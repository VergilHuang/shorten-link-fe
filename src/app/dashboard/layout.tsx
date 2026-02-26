import { Sidebar } from "@/components/dashboard/Sidebar"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-background-light dark:bg-background-dark overflow-hidden font-display text-text-main dark:text-slate-100">
       <Sidebar />
       <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
         {children}
       </main>
    </div>
  )
}
