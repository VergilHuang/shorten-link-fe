import Link from "next/link"
import { PublicHeader } from "@/components/public/PublicHeader"
import { PublicFooter } from "@/components/public/PublicFooter"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function Signup() {
  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-text-main dark:text-slate-100">
      <PublicHeader />
      <main className="flex-grow flex items-center justify-center py-12 px-6 sm:px-8 relative">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.slate.100),white)] dark:bg-[radial-gradient(45rem_50rem_at_top,theme(colors.slate.800),theme(colors.background-dark))] opacity-20"></div>
        <div className="w-full max-w-md">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl ring-1 ring-slate-900/5 dark:ring-white/10 p-8 sm:p-10">
                <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mx-auto mb-6">
                        <span className="material-symbols-outlined text-3xl">person_add</span>
                    </div>
                    <h2 className="text-center text-2xl font-bold leading-9 tracking-tight text-text-main dark:text-white">
                        Create your account
                    </h2>
                    <p className="mt-2 text-center text-sm leading-6 text-text-sub dark:text-slate-400">
                        Start shortening links for free today
                    </p>
                </div>
                <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                    <form className="space-y-6" action="#" method="POST">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium leading-6 text-text-main dark:text-slate-200">Full Name</label>
                            <div className="mt-2">
                                <Input id="name" name="name" type="text" autoComplete="name" required placeholder="John Doe" className="py-3 h-auto rounded-lg bg-slate-50 dark:bg-slate-900/50 dark:text-white placeholder:text-slate-400" />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium leading-6 text-text-main dark:text-slate-200">Email address</label>
                            <div className="mt-2">
                                <Input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className="py-3 h-auto rounded-lg bg-slate-50 dark:bg-slate-900/50 dark:text-white placeholder:text-slate-400" />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium leading-6 text-text-main dark:text-slate-200">Password</label>
                            <div className="mt-2">
                                <Input id="password" name="password" type="password" autoComplete="new-password" required className="py-3 h-auto rounded-lg bg-slate-50 dark:bg-slate-900/50 dark:text-white placeholder:text-slate-400" />
                            </div>
                            <p className="mt-2 text-xs text-text-sub">Must be at least 8 characters</p>
                        </div>
                        <div className="flex items-start">
                            <div className="flex h-6 items-center">
                                <input id="terms" name="terms" type="checkbox" required className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary bg-slate-50 dark:bg-slate-900/50 dark:border-slate-700" />
                            </div>
                            <div className="ml-3 text-sm leading-6">
                                <label htmlFor="terms" className="font-medium text-slate-700 dark:text-slate-300">I agree to the <a href="#" className="font-semibold text-primary hover:text-primary/80">Terms of Service</a> and <a href="#" className="font-semibold text-primary hover:text-primary/80">Privacy Policy</a>.</label>
                            </div>
                        </div>
                        <div>
                            <Button type="submit" className="w-full py-6 rounded-xl text-base shadow-lg shadow-primary/25 h-auto font-bold">Create Account</Button>
                        </div>
                    </form>
                    <p className="mt-10 text-center text-sm text-text-sub dark:text-slate-400">
                        Already have an account?{" "}
                        <Link href="/login" className="font-semibold leading-6 text-primary hover:text-primary/80 transition-colors">Sign in</Link>
                    </p>
                </div>
            </div>
             <div className="mt-8 text-center max-w-sm mx-auto">
                <div className="flex justify-center gap-6 mb-4">
                    <div className="flex items-center gap-2 text-xs text-text-sub dark:text-slate-400">
                        <span className="material-symbols-outlined text-base text-green-500">check_circle</span>
                        <span>Free Forever</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-text-sub dark:text-slate-400">
                        <span className="material-symbols-outlined text-base text-green-500">check_circle</span>
                        <span>No Credit Card</span>
                    </div>
                </div>
            </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
