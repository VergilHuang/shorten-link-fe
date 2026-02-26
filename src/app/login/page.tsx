import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function Login() {
  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-text-main dark:text-slate-100">
      <header className="sticky top-0 z-50 w-full border-b border-border-light dark:border-border-dark bg-white/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-2xl">link</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-text-main dark:text-white">ShortenLink</span>
                </Link>
            </div>
            <div className="flex items-center gap-3">
                <span className="hidden sm:inline-block text-sm text-text-sub dark:text-slate-400">Don't have an account?</span>
                <Link href="/signup" className="flex h-9 items-center justify-center rounded-lg bg-primary/10 px-4 text-sm font-semibold text-primary hover:bg-primary/20 transition-colors">
                    Sign Up
                </Link>
            </div>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center p-6 relative">
         <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.slate.100),white)] dark:bg-[radial-gradient(45rem_50rem_at_top,theme(colors.slate.800),theme(colors.background-dark))] opacity-40"></div>
         <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-xl ring-1 ring-slate-900/5 dark:ring-white/10 p-8 sm:p-10">
            <div className="mb-8 text-center">
                <h1 className="text-2xl font-bold tracking-tight text-text-main dark:text-white mb-2">Welcome back</h1>
                <p className="text-sm text-text-sub dark:text-slate-400">Please enter your details to sign in.</p>
            </div>
            <form className="space-y-6">
                 <div>
                    <label htmlFor="email" className="block text-sm font-medium leading-6 text-text-main dark:text-slate-200 mb-2">Email address</label>
                    <div className="relative">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                            <span className="material-symbols-outlined text-slate-400 text-xl">mail</span>
                        </div>
                        <Input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className="pl-10 pr-3 py-6 h-auto rounded-xl border-0 bg-slate-50 dark:bg-slate-800 ring-1 ring-inset ring-slate-200 dark:ring-slate-700 placeholder:text-slate-400 focus-visible:ring-primary shadow-sm" />
                    </div>
                </div>
                 <div>
                    <label htmlFor="password" className="block text-sm font-medium leading-6 text-text-main dark:text-slate-200 mb-2">Password</label>
                    <div className="relative">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                            <span className="material-symbols-outlined text-slate-400 text-xl">lock</span>
                        </div>
                        <Input id="password" name="password" type="password" autoComplete="current-password" required placeholder="••••••••" className="pl-10 pr-3 py-6 h-auto rounded-xl border-0 bg-slate-50 dark:bg-slate-800 ring-1 ring-inset ring-slate-200 dark:ring-slate-700 placeholder:text-slate-400 focus-visible:ring-primary shadow-sm" />
                    </div>
                    <div className="flex items-center justify-end mt-2">
                        <Link href="#" className="text-xs font-semibold text-primary hover:text-primary/80">Forgot password?</Link>
                    </div>
                </div>
                 <Button type="submit" className="w-full py-6 rounded-xl font-bold text-sm shadow-lg shadow-primary/25 h-auto">Sign in</Button>
            </form>
             <div className="mt-8">
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-border-light dark:border-border-dark"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="bg-white dark:bg-slate-900 px-2 text-text-sub">Or continue with</span>
                    </div>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-4">
                     {/* Google & Github buttons */}
                     <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-white dark:bg-slate-800 px-3 py-2.5 text-sm font-semibold text-text-main dark:text-white ring-1 ring-inset ring-slate-200 dark:ring-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 focus:outline-offset-0 transition-colors">
                        <svg className="h-5 w-5" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                        </svg>
                        <span className="text-sm">Google</span>
                    </button>
                    <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-white dark:bg-slate-800 px-3 py-2.5 text-sm font-semibold text-text-main dark:text-white ring-1 ring-inset ring-slate-200 dark:ring-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 focus:outline-offset-0 transition-colors">
                        <svg className="h-5 w-5 text-[#181717] dark:text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"></path>
                        </svg>
                        <span className="text-sm">GitHub</span>
                    </button>
                </div>
             </div>
             <p className="mt-8 text-center text-xs text-text-sub">
                Protected by reCAPTCHA and subject to the Google <a href="#" className="underline hover:text-text-main dark:hover:text-slate-300">Privacy Policy</a> and <a href="#" className="underline hover:text-text-main dark:hover:text-slate-300">Terms of Service</a>.
            </p>
         </div>
      </main>

      <footer className="border-t border-border-light dark:border-border-dark bg-white dark:bg-background-dark py-8 px-6">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
                <span className="text-sm text-text-sub dark:text-slate-400">
                    © 2023 ShortenLink Inc.
                </span>
            </div>
            <div className="flex gap-6 text-sm text-text-sub dark:text-slate-400">
                <a href="#" className="hover:text-primary dark:hover:text-primary transition-colors">Privacy</a>
                <a href="#" className="hover:text-primary dark:hover:text-primary transition-colors">Terms</a>
                <a href="#" className="hover:text-primary dark:hover:text-primary transition-colors">Contact</a>
            </div>
        </div>
      </footer>
    </div>
  )
}
