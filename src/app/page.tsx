"use client"

import { useState } from "react"
import Link from "next/link"
import { PublicHeader } from "@/components/public/PublicHeader"
import { PublicFooter } from "@/components/public/PublicFooter"

export default function Home() {
  const [shortened, setShortened] = useState(false)
  const [url, setUrl] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (url) {
        setShortened(true)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <PublicHeader />
      <main className="flex-grow">
        <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 px-6">
             {/* Content based on shortened state */}
             {shortened ? (
                 <div className="mx-auto max-w-4xl text-center">
                    <div className="inline-flex items-center gap-2 rounded-full bg-green-100 dark:bg-green-900/30 px-3 py-1 text-xs font-semibold text-green-600 dark:text-green-400 mb-6 ring-1 ring-inset ring-green-600/20">
                        <span className="flex h-1.5 w-1.5 rounded-full bg-green-600 dark:bg-green-400"></span>
                        Link Shortened Successfully!
                    </div>
                    <h1 className="text-4xl font-black tracking-tight text-text-main dark:text-white sm:text-6xl mb-6 leading-tight">
                        Your shortened URL <br className="hidden sm:block"/>
                        <span className="text-green-600 dark:text-green-400">is ready to share.</span>
                    </h1>
                    <p className="mx-auto max-w-2xl text-lg text-text-sub dark:text-slate-400 mb-10 leading-relaxed">
                        Track clicks, analyze data, and manage your links from your dashboard.
                    </p>
                    {/* Success Card */}
                    <div className="relative mx-auto max-w-3xl rounded-2xl bg-white dark:bg-surface-dark p-2 shadow-xl ring-1 ring-slate-900/5 dark:ring-white/10 sm:p-6">
                        <div className="flex flex-col gap-6">
                            <div className="bg-green-50 dark:bg-green-900/10 rounded-xl border border-green-200 dark:border-green-900/30 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div className="flex items-center gap-4 w-full">
                                    <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-600 text-white shadow-sm">
                                        <span className="material-symbols-outlined text-2xl">check</span>
                                    </div>
                                    <div className="flex flex-col text-left w-full">
                                        <span className="text-xs font-semibold uppercase tracking-wider text-green-600 dark:text-green-400 mb-1">Shortened URL</span>
                                        <a href="#" target="_blank" className="text-xl sm:text-2xl font-bold text-text-main dark:text-white hover:underline truncate">short.en/marketing-2024</a>
                                    </div>
                                </div>
                                <button className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center rounded-lg bg-green-600 px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 transition-all active:scale-[0.98]">
                                    <span className="material-symbols-outlined mr-2 text-[20px]">content_copy</span>
                                    Copy Link
                                </button>
                            </div>
                            {/* Details */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 px-2">
                                <div className="flex flex-col text-left p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <span className="text-xs font-medium text-text-sub dark:text-slate-400 mb-1">Original URL</span>
                                    <div className="flex items-center gap-2 text-sm text-text-main dark:text-slate-300 truncate" title={url}>
                                        <span className="material-symbols-outlined text-base text-slate-400">link</span>
                                        <span className="truncate">{url || "https://example.com/very-long-url..."}</span>
                                    </div>
                                </div>
                                <div className="flex flex-col text-left sm:text-right p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <span className="text-xs font-medium text-text-sub dark:text-slate-400 mb-1">Expiration Date</span>
                                    <div className="flex items-center gap-2 sm:justify-end text-sm text-text-main dark:text-slate-300">
                                        <span className="material-symbols-outlined text-base text-slate-400">event</span>
                                        <span>Oct 24, 2024</span>
                                    </div>
                                </div>
                            </div>
                            {/* Actions */}
                            <div className="border-t border-border-light dark:border-border-dark pt-5 mt-2 flex flex-col sm:flex-row justify-center gap-3">
                                <button className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold text-text-sub hover:text-text-main hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors">
                                    <span className="material-symbols-outlined mr-2 text-lg">qr_code</span>
                                    Get QR Code
                                </button>
                                <button className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold text-text-sub hover:text-text-main hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors">
                                    <span className="material-symbols-outlined mr-2 text-lg">analytics</span>
                                    View Analytics
                                </button>
                                <button onClick={() => { setShortened(false); setUrl("") }} className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/5 transition-colors sm:ml-auto">
                                    Shorten Another
                                    <span className="material-symbols-outlined ml-2 text-lg">add</span>
                                </button>
                            </div>
                        </div>
                    </div>
                 </div>
             ) : (
                 <div className="mx-auto max-w-4xl text-center">
                    <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary mb-6 ring-1 ring-inset ring-primary/20">
                        <span className="flex h-1.5 w-1.5 rounded-full bg-primary"></span>
                        New: Advanced Analytics Dashboard
                    </div>
                    <h1 className="text-4xl font-black tracking-tight text-text-main dark:text-white sm:text-6xl mb-6 leading-tight">
                        Shorten your links, <br className="hidden sm:block"/>
                        <span className="text-primary">expand your reach.</span>
                    </h1>
                    <p className="mx-auto max-w-2xl text-lg text-text-sub dark:text-slate-400 mb-10 leading-relaxed">
                        A simple, powerful tool to track, manage, and brand your URLs. Join thousands of marketers who trust ShortenLink for their campaigns.
                    </p>
                    <div className="relative mx-auto max-w-3xl rounded-2xl bg-white dark:bg-surface-dark p-2 shadow-xl ring-1 ring-slate-900/5 dark:ring-white/10 sm:p-4">
                        <form className="flex flex-col gap-4 sm:flex-row" onSubmit={handleSubmit}>
                            <div className="relative flex-grow group w-full">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 group-focus-within:text-primary transition-colors">
                                    <span className="material-symbols-outlined">link</span>
                                </div>
                                <input
                                    type="url"
                                    required
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                    className="block w-full rounded-xl border-0 bg-slate-50 dark:bg-slate-900/50 py-4 pl-11 pr-4 text-text-main dark:text-white ring-1 ring-inset ring-border-light dark:ring-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 shadow-sm transition-shadow"
                                    placeholder="Paste a long link here..."
                                />
                            </div>
                            <button type="submit" className="inline-flex items-center justify-center rounded-xl bg-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-primary/30 hover:bg-primary/90 hover:shadow-primary/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all active:scale-[0.98] sm:w-auto w-full">
                                Shorten
                                <span className="material-symbols-outlined ml-2 text-[20px]">arrow_forward</span>
                            </button>
                        </form>
                    </div>
                    <p className="mt-4 text-xs text-slate-500 dark:text-slate-500">
                        By clicking Shorten, you agree to our <a href="#" className="underline hover:text-slate-700 dark:hover:text-slate-300">Terms of Service</a> and <a href="#" className="underline hover:text-slate-700 dark:hover:text-slate-300">Privacy Policy</a>.
                    </p>
                 </div>
             )}
        </section>

        {/* Value Props Section */}
        <section className="py-20 bg-white dark:bg-slate-900/50 border-y border-border-light dark:border-border-dark">
            <div className="mx-auto max-w-7xl px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-text-main dark:text-white sm:text-4xl mb-4">Why use ShortenLink?</h2>
                    <p className="text-lg text-text-sub dark:text-slate-400">We provide the essential tools to help your brand grow without the complexity.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                     {/* Feature 1 */}
                     <div className="group rounded-2xl border border-border-light dark:border-border-dark bg-background-light dark:bg-slate-900 p-8 transition-all hover:shadow-lg hover:border-primary/30 hover:-translate-y-1">
                        <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-900/30 text-primary group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined text-2xl">bar_chart</span>
                        </div>
                        <h3 className="text-xl font-bold text-text-main dark:text-white mb-3">Detailed Analytics</h3>
                        <p className="text-text-sub dark:text-slate-400 leading-relaxed">
                            Gain insights into who is clicking your links. Track location, device type, and referral sources in real-time.
                        </p>
                    </div>
                    {/* Feature 2 */}
                    <div className="group rounded-2xl border border-border-light dark:border-border-dark bg-background-light dark:bg-slate-900 p-8 transition-all hover:shadow-lg hover:border-primary/30 hover:-translate-y-1">
                        <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined text-2xl">style</span>
                        </div>
                        <h3 className="text-xl font-bold text-text-main dark:text-white mb-3">Custom Branding</h3>
                         <p className="text-text-sub dark:text-slate-400 leading-relaxed">
                            Boost brand recognition by using custom domains and aliases. Create links that look professional and trustworthy.
                        </p>
                    </div>
                    {/* Feature 3 */}
                    <div className="group rounded-2xl border border-border-light dark:border-border-dark bg-background-light dark:bg-slate-900 p-8 transition-all hover:shadow-lg hover:border-primary/30 hover:-translate-y-1">
                        <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined text-2xl">verified_user</span>
                        </div>
                        <h3 className="text-xl font-bold text-text-main dark:text-white mb-3">Reliable Uptime</h3>
                         <p className="text-text-sub dark:text-slate-400 leading-relaxed">
                            Our infrastructure scales automatically to handle traffic spikes. 99.9% uptime guarantee ensures your links always work.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        {/* CTA Section */}
        <section className="relative isolate overflow-hidden py-24 px-6">
             <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.slate.100),white)] dark:bg-[radial-gradient(45rem_50rem_at_top,theme(colors.slate.800),theme(colors.background-dark))] opacity-20"></div>
             <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-3xl font-bold tracking-tight text-text-main dark:text-white sm:text-4xl mb-6">Ready to get started?</h2>
                <p className="text-lg leading-8 text-text-sub dark:text-slate-300 mb-10">
                    Join thousands of creators and marketers today. Create your free account and start tracking your success.
                </p>
                <div className="flex items-center justify-center gap-x-6">
                    <button className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all">
                        Create Free Account
                    </button>
                    <a href="#" className="text-sm font-semibold leading-6 text-text-main dark:text-white hover:text-primary transition-colors">
                        Learn more <span aria-hidden="true">→</span>
                    </a>
                </div>
             </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  )
}
