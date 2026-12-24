import { Menu } from 'lucide-react'

/**
 * Top navigation bar with mobile drawer trigger, page context, and admin profile placeholder.
 */
export function Topbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="p-2 -ml-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 lg:hidden cursor-pointer"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2 text-sm truncate">
          <span className="text-slate-400 hidden sm:inline">CourseFlow</span>
          <span className="text-slate-300 hidden sm:inline">/</span>
          <span className="font-semibold text-slate-800 truncate">
            Course Management
          </span>
        </div>
      </div>

      {/* Admin Profile Placeholder */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-medium text-slate-800 leading-none">
            Institute Admin
          </p>
          <p className="text-xs text-slate-500 mt-1">Catalogue Manager</p>
        </div>
        <div
          className="w-9 h-9 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 font-semibold text-xs flex items-center justify-center"
          aria-label="Institute Admin profile"
        >
          IA
        </div>
      </div>
    </header>
  )
}
