import Link from "next/link"

export default function Analytics() {
  return (
    <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-4 md:p-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        {/* Breadcrumbs */}
        <div className="mb-6 flex items-center gap-2 text-sm text-text-sub dark:text-slate-400">
          <Link href="/dashboard" className="hover:text-primary transition-colors">Dashboard</Link>
          <span className="material-symbols-outlined text-base">chevron_right</span>
          <Link href="/dashboard" className="hover:text-primary transition-colors">All Links</Link>
          <span className="material-symbols-outlined text-base">chevron_right</span>
          <span className="font-medium text-text-main dark:text-white">campaign-summer-sale</span>
        </div>

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-text-main dark:text-white">campaign-summer-sale</h2>
            <div className="mt-2 flex items-center gap-2">
              <a href="https://link.sh/SmrSale23" target="_blank" className="text-primary hover:underline font-medium">https://link.sh/SmrSale23</a>
              <button className="ml-2 rounded p-1 text-text-sub hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-700 transition-colors" title="Copy to clipboard">
                <span className="material-symbols-outlined text-sm">content_copy</span>
              </button>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border-light bg-surface-light px-4 text-sm font-medium text-text-main shadow-sm hover:bg-slate-50 dark:border-border-dark dark:bg-surface-dark dark:text-white dark:hover:bg-slate-700 transition-colors">
              <span className="material-symbols-outlined text-lg">share</span>
              Share
            </button>
            <button className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-white shadow hover:bg-blue-600 transition-colors">
              <span className="material-symbols-outlined text-lg">edit</span>
              Edit Link
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Card 1 */}
          <div className="group relative overflow-hidden rounded-2xl bg-surface-light p-6 shadow-sm ring-1 ring-border-light transition-all hover:shadow-md dark:bg-surface-dark dark:ring-border-dark">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-sub dark:text-slate-400">Total Clicks</p>
                <p className="mt-2 text-3xl font-bold text-text-main dark:text-white">12,450</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                <span className="material-symbols-outlined text-2xl">ads_click</span>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="flex items-center font-medium text-emerald-600 dark:text-emerald-400">
                <span className="material-symbols-outlined text-lg">trending_up</span>
                15%
              </span>
              <span className="ml-2 text-text-sub dark:text-slate-500">vs last month</span>
            </div>
          </div>
          {/* Card 2 */}
          <div className="group relative overflow-hidden rounded-2xl bg-surface-light p-6 shadow-sm ring-1 ring-border-light transition-all hover:shadow-md dark:bg-surface-dark dark:ring-border-dark">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-sub dark:text-slate-400">Unique Visitors</p>
                <p className="mt-2 text-3xl font-bold text-text-main dark:text-white">8,200</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400">
                <span className="material-symbols-outlined text-2xl">person</span>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="flex items-center font-medium text-emerald-600 dark:text-emerald-400">
                <span className="material-symbols-outlined text-lg">trending_up</span>
                8%
              </span>
              <span className="ml-2 text-text-sub dark:text-slate-500">vs last month</span>
            </div>
          </div>
          {/* Card 3 */}
          <div className="group relative overflow-hidden rounded-2xl bg-surface-light p-6 shadow-sm ring-1 ring-border-light transition-all hover:shadow-md dark:bg-surface-dark dark:ring-border-dark">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-sub dark:text-slate-400">Top Referrer</p>
                <p className="mt-2 text-3xl font-bold text-text-main dark:text-white">Twitter</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-500 dark:bg-sky-900/20 dark:text-sky-400">
                <span className="material-symbols-outlined text-2xl">public</span>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-text-sub dark:text-slate-500">3,402 clicks from social</span>
            </div>
          </div>
        </div>

        {/* Chart Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="col-span-1 lg:col-span-2 rounded-2xl bg-surface-light p-6 shadow-sm ring-1 ring-border-light dark:bg-surface-dark dark:ring-border-dark">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-text-main dark:text-white">Click Trends</h3>
                <p className="text-sm text-text-sub dark:text-slate-400">Overview of the last 30 days</p>
              </div>
              <select className="rounded-lg border-border-light bg-background-light py-1.5 pl-3 pr-8 text-sm text-text-main focus:border-primary focus:ring-primary dark:border-border-dark dark:bg-background-dark dark:text-white">
                <option>Last 30 Days</option>
                <option>Last 7 Days</option>
                <option>Last 24 Hours</option>
              </select>
            </div>
            {/* Chart SVG */}
            <div className="relative h-[250px] w-full mt-4">
              <svg className="h-full w-full overflow-visible" viewBox="0 0 800 250">
                {/* Grid Lines */}
                <line className="text-text-sub dark:text-slate-600" stroke="currentColor" strokeDasharray="4 4" strokeOpacity="0.1" x1="0" x2="800" y1="0" y2="0"></line>
                <line className="text-text-sub dark:text-slate-600" stroke="currentColor" strokeDasharray="4 4" strokeOpacity="0.1" x1="0" x2="800" y1="62.5" y2="62.5"></line>
                <line className="text-text-sub dark:text-slate-600" stroke="currentColor" strokeDasharray="4 4" strokeOpacity="0.1" x1="0" x2="800" y1="125" y2="125"></line>
                <line className="text-text-sub dark:text-slate-600" stroke="currentColor" strokeDasharray="4 4" strokeOpacity="0.1" x1="0" x2="800" y1="187.5" y2="187.5"></line>
                <line className="text-text-sub dark:text-slate-600" stroke="currentColor" strokeOpacity="0.1" x1="0" x2="800" y1="250" y2="250"></line>
                {/* Gradient Defs */}
                <defs>
                  <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#2b8cee" stopOpacity="0.4"></stop>
                    <stop offset="100%" stopColor="#2b8cee" stopOpacity="0"></stop>
                  </linearGradient>
                </defs>
                {/* Area Path */}
                <path d="M0,200 C50,200 80,150 120,160 C180,175 220,100 280,110 C340,120 380,180 440,150 C500,120 540,50 600,60 C660,70 700,130 750,110 C780,98 800,90 800,90 L800,250 L0,250 Z" fill="url(#chartGradient)"></path>
                {/* Line Path */}
                <path d="M0,200 C50,200 80,150 120,160 C180,175 220,100 280,110 C340,120 380,180 440,150 C500,120 540,50 600,60 C660,70 700,130 750,110 C780,98 800,90 800,90" fill="none" stroke="#2b8cee" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path>
                {/* Dots */}
                <circle cx="120" cy="160" fill="#ffffff" r="4" stroke="#2b8cee" strokeWidth="2"></circle>
                <circle cx="280" cy="110" fill="#ffffff" r="4" stroke="#2b8cee" strokeWidth="2"></circle>
                <circle cx="440" cy="150" fill="#ffffff" r="4" stroke="#2b8cee" strokeWidth="2"></circle>
                <circle cx="600" cy="60" fill="#ffffff" r="4" stroke="#2b8cee" strokeWidth="2"></circle>
              </svg>
            </div>
            <div className="flex justify-between mt-4 text-xs text-text-sub dark:text-slate-500 font-medium">
              <span>Jun 1</span>
              <span>Jun 5</span>
              <span>Jun 10</span>
              <span>Jun 15</span>
              <span>Jun 20</span>
              <span>Jun 25</span>
              <span>Jun 30</span>
            </div>
          </div>
          <div className="col-span-1 rounded-2xl bg-surface-light p-6 shadow-sm ring-1 ring-border-light dark:bg-surface-dark dark:ring-border-dark flex flex-col">
            <h3 className="text-lg font-semibold text-text-main dark:text-white mb-4">Device Breakdown</h3>
            <div className="flex flex-col justify-center flex-1">
              {/* Simple Donut Chart Representation */}
              <div className="relative mx-auto size-40">
                <svg className="size-full -rotate-90" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
                  {/* Background Circle */}
                  <circle className="stroke-slate-100 dark:stroke-slate-700" cx="18" cy="18" fill="none" r="16" strokeWidth="4"></circle>
                  {/* Segment 1 (Mobile) - 60% */}
                  <circle className="stroke-primary" cx="18" cy="18" fill="none" r="16" strokeDasharray="60 100" strokeWidth="4"></circle>
                  {/* Segment 2 (Desktop) - 30% */}
                  <circle className="stroke-sky-300 dark:stroke-sky-600" cx="18" cy="18" fill="none" r="16" strokeDasharray="30 100" strokeDashoffset="-60" strokeWidth="4"></circle>
                  {/* Segment 3 (Tablet) - 10% */}
                  <circle className="stroke-indigo-400" cx="18" cy="18" fill="none" r="16" strokeDasharray="10 100" strokeDashoffset="-90" strokeWidth="4"></circle>
                </svg>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                  <span className="text-2xl font-bold text-text-main dark:text-white">60%</span>
                  <p className="text-[10px] uppercase text-text-sub dark:text-slate-400">Mobile</p>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="size-2.5 rounded-full bg-primary"></div>
                    <span className="text-sm text-text-sub dark:text-slate-400">Mobile</span>
                  </div>
                  <span className="text-sm font-semibold text-text-main dark:text-white">60%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="size-2.5 rounded-full bg-sky-300 dark:bg-sky-600"></div>
                    <span className="text-sm text-text-sub dark:text-slate-400">Desktop</span>
                  </div>
                  <span className="text-sm font-semibold text-text-main dark:text-white">30%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="size-2.5 rounded-full bg-indigo-400"></div>
                    <span className="text-sm text-text-sub dark:text-slate-400">Tablet</span>
                  </div>
                  <span className="text-sm font-semibold text-text-main dark:text-white">10%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Locations Map Section */}
        <div className="rounded-2xl bg-surface-light p-6 shadow-sm ring-1 ring-border-light dark:bg-surface-dark dark:ring-border-dark">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-text-main dark:text-white">Top Locations</h3>
            <button className="text-sm font-medium text-primary hover:text-blue-600">View Report</button>
          </div>
          <div className="flex flex-col md:flex-row gap-8">
            {/* Map Image Placeholder */}
            <div className="relative w-full md:w-2/3 h-[300px] rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-800">
              <img alt="World Map Visualization with hotspots" className="h-full w-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQ_cd0dVJL-LBcc9x2ltxFsmL4VgK4jabo_0cDybQYN2dhAFhTJQ9s_CFxV3g-GX326Z8a0txLg3LtKbnXSuB982uCQiAAzSUnVeENbrMQm1wHpcmCl8eN35TdLReqWC3AhIFIqkL9IjtsLuNC4PH_wwrcdxVZjIlz9R83RbwK5b5-T6wCS89nDLlBxK5fFH1brv7nyZ42gHZFFJBZKOgC5qGqgQZayJqsFRcauZ7IvuQvmtfmHPWtaAuxcQCfSiXBcTHWuyVlH6_0"/>
              <div className="absolute inset-0 bg-gradient-to-t from-background-light/20 to-transparent pointer-events-none"></div>
              {/* Map Markers (Fake) */}
              <div className="absolute top-[30%] left-[22%] size-3 rounded-full bg-primary border-2 border-white dark:border-slate-900 shadow-lg animate-pulse"></div>
              <div className="absolute top-[35%] left-[48%] size-4 rounded-full bg-primary border-2 border-white dark:border-slate-900 shadow-lg animate-pulse"></div>
              <div className="absolute top-[60%] left-[75%] size-2 rounded-full bg-primary border-2 border-white dark:border-slate-900 shadow-lg"></div>
            </div>
            {/* List */}
            <div className="w-full md:w-1/3 flex flex-col gap-4">
              <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex h-8 w-10 items-center justify-center rounded bg-slate-100 text-lg dark:bg-slate-700">🇺🇸</div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-text-main dark:text-white">United States</span>
                    <span className="text-sm font-bold text-text-main dark:text-white">45%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-700">
                    <div className="h-1.5 rounded-full bg-primary" style={{ width: "45%" }}></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex h-8 w-10 items-center justify-center rounded bg-slate-100 text-lg dark:bg-slate-700">🇬🇧</div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-text-main dark:text-white">United Kingdom</span>
                    <span className="text-sm font-bold text-text-main dark:text-white">22%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-700">
                    <div className="h-1.5 rounded-full bg-sky-400" style={{ width: "22%" }}></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex h-8 w-10 items-center justify-center rounded bg-slate-100 text-lg dark:bg-slate-700">🇩🇪</div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-text-main dark:text-white">Germany</span>
                    <span className="text-sm font-bold text-text-main dark:text-white">12%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-700">
                    <div className="h-1.5 rounded-full bg-indigo-400" style={{ width: "12%" }}></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex h-8 w-10 items-center justify-center rounded bg-slate-100 text-lg dark:bg-slate-700">🇮🇳</div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-text-main dark:text-white">India</span>
                    <span className="text-sm font-bold text-text-main dark:text-white">8%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-700">
                    <div className="h-1.5 rounded-full bg-purple-400" style={{ width: "8%" }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
