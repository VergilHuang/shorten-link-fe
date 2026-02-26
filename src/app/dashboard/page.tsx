import { DashboardHeader } from "@/components/dashboard/DashboardHeader"

export default function Dashboard() {
    return (
        <>
            <DashboardHeader />
            <div className="flex-1 overflow-auto p-6 md:p-8">
                {/* Header Actions */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-text-main dark:text-white tracking-tight">My Links</h1>
                        <p className="text-text-sub dark:text-slate-400 mt-1">Manage and track your shortened URLs</p>
                    </div>
                    <button className="sm:hidden w-full flex items-center justify-center gap-2 h-10 px-4 bg-primary text-white text-sm font-bold rounded-lg">
                        <span className="material-symbols-outlined text-[18px]">add</span>
                        <span>Create Link</span>
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    {/* Card 1 */}
                    <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-lg">
                                <span className="material-symbols-outlined text-[20px]">ads_click</span>
                            </div>
                            <span className="text-sm font-medium text-text-sub dark:text-slate-400">Total Clicks</span>
                        </div>
                        <p className="text-2xl font-bold text-text-main dark:text-white">24,592</p>
                        <p className="text-xs text-green-600 flex items-center mt-1"><span className="material-symbols-outlined text-[14px] mr-1">trending_up</span> +12% this week</p>
                    </div>
                     {/* Card 2 */}
                    <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-purple-50 dark:bg-purple-900/20 text-purple-600 rounded-lg">
                                <span className="material-symbols-outlined text-[20px]">link</span>
                            </div>
                             <span className="text-sm font-medium text-text-sub dark:text-slate-400">Active Links</span>
                        </div>
                         <p className="text-2xl font-bold text-text-main dark:text-white">142</p>
                        <p className="text-xs text-text-sub mt-1">5 created recently</p>
                    </div>
                     {/* Card 3 */}
                    <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-orange-50 dark:bg-orange-900/20 text-orange-600 rounded-lg">
                                <span className="material-symbols-outlined text-[20px]">location_on</span>
                            </div>
                             <span className="text-sm font-medium text-text-sub dark:text-slate-400">Top Country</span>
                        </div>
                         <p className="text-2xl font-bold text-text-main dark:text-white">United States</p>
                        <p className="text-xs text-text-sub mt-1">45% of total traffic</p>
                    </div>
                </div>

                {/* Table Container */}
                <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl shadow-sm overflow-hidden">
                    {/* Filters */}
                    <div className="p-4 border-b border-border-light dark:border-border-dark flex flex-wrap gap-3 items-center justify-between">
                         <div className="flex items-center gap-2">
                             <button className="px-3 py-1.5 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 rounded-lg transition-colors">All Links</button>
                             <button className="px-3 py-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 transition-colors">Archived</button>
                         </div>
                         <div className="flex items-center gap-2">
                            <span className="text-xs text-slate-400 uppercase font-bold tracking-wider mr-2 hidden sm:inline-block">Sort by:</span>
                            <select className="text-sm border-none bg-transparent font-medium text-slate-700 dark:text-slate-300 focus:ring-0 cursor-pointer outline-none">
                                <option>Date Created (Newest)</option>
                                <option>Most Clicks</option>
                                <option>Alphabetical</option>
                            </select>
                         </div>
                    </div>
                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-border-light dark:border-border-dark">
                                    <th className="px-6 py-4 text-xs font-semibold text-text-sub uppercase tracking-wider w-1/4 min-w-[200px]">Short Link</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-text-sub uppercase tracking-wider w-1/3 min-w-[250px] hidden md:table-cell">Original URL</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-text-sub uppercase tracking-wider hidden lg:table-cell">Created Date</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-text-sub uppercase tracking-wider text-center">Clicks</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-text-sub uppercase tracking-wider text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border-light dark:divide-border-dark">
                                {/* Row 1 */}
                                <tr className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0">
                                                <span className="material-symbols-outlined text-[20px]">link</span>
                                            </div>
                                            <div>
                                                <a href="#" className="text-primary font-semibold hover:underline block">shrt.co/xyz123</a>
                                                <div className="flex items-center gap-2 mt-0.5 md:hidden">
                                                    <span className="text-xs text-slate-400 truncate max-w-[150px]">https://very-long-url.com/product/123</span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 hidden md:table-cell">
                                        <div className="flex items-center gap-2 max-w-xs">
                                            <p className="text-sm text-text-sub dark:text-slate-400 truncate">https://very-long-url.com/product/123</p>
                                            <button className="text-slate-400 hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity" title="Copy URL">
                                                <span className="material-symbols-outlined text-[16px]">content_copy</span>
                                            </button>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 hidden lg:table-cell">
                                        <span className="text-sm text-text-sub dark:text-slate-400">Oct 24, 2023</span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">1,245</span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors" title="Analytics">
                                                <span className="material-symbols-outlined text-[20px]">bar_chart</span>
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Edit">
                                                <span className="material-symbols-outlined text-[20px]">edit</span>
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" title="Delete">
                                                <span className="material-symbols-outlined text-[20px]">delete</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                                 {/* Row 2 */}
                                <tr className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400 flex-shrink-0">
                                                <span className="material-symbols-outlined text-[20px]">search</span>
                                            </div>
                                            <div>
                                                <a href="#" className="text-primary font-semibold hover:underline block">shrt.co/abc456</a>
                                                 <div className="flex items-center gap-2 mt-0.5 md:hidden">
                                                    <span className="text-xs text-slate-400 truncate max-w-[150px]">https://google.com/search?q=design</span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                     <td className="px-6 py-4 hidden md:table-cell">
                                        <div className="flex items-center gap-2 max-w-xs">
                                            <p className="text-sm text-text-sub dark:text-slate-400 truncate">https://google.com/search?q=design</p>
                                            <button className="text-slate-400 hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity" title="Copy URL">
                                                <span className="material-symbols-outlined text-[16px]">content_copy</span>
                                            </button>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 hidden lg:table-cell">
                                        <span className="text-sm text-text-sub dark:text-slate-400">Oct 22, 2023</span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300">856</span>
                                    </td>
                                     <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors" title="Analytics">
                                                <span className="material-symbols-outlined text-[20px]">bar_chart</span>
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Edit">
                                                <span className="material-symbols-outlined text-[20px]">edit</span>
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" title="Delete">
                                                <span className="material-symbols-outlined text-[20px]">delete</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                     {/* Pagination */}
                    <div className="px-6 py-4 border-t border-border-light dark:border-border-dark flex items-center justify-between">
                        <p className="text-sm text-slate-500 dark:text-slate-400 hidden sm:block">Showing <span className="font-medium text-slate-900 dark:text-white">1</span> to <span className="font-medium text-slate-900 dark:text-white">5</span> of <span className="font-medium text-slate-900 dark:text-white">128</span> results</p>
                        <div className="flex items-center gap-2 mx-auto sm:mx-0">
                            <button className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50">
                                <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                            </button>
                            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-white text-sm font-medium">1</button>
                            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 text-sm font-medium">2</button>
                             <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 text-sm font-medium">3</button>
                            <span className="text-slate-400">...</span>
                            <button className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800">
                                <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                            </button>
                        </div>
                    </div>
                </div>

                <footer className="mt-8 pt-8 border-t border-border-light dark:border-border-dark flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
                    <p>© 2023 Shorty Inc. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">Privacy</a>
                        <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">Terms</a>
                        <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">Support</a>
                    </div>
                </footer>
            </div>
        </>
    )
}
