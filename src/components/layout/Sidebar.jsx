import { BookOpen, CheckCircle2, GraduationCap, PauseCircle, X } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'all', label: 'All Courses', icon: BookOpen },
  { id: 'active', label: 'Active Courses', icon: CheckCircle2 },
  { id: 'inactive', label: 'Inactive Courses', icon: PauseCircle },
]

/**
 * Primary navigation sidebar.
 * Renders inline on desktop (lg+) and as a slide-over drawer on mobile/tablet.
 */
export function Sidebar({
  isOpen,
  onClose,
  activeStatus = 'all',
  onSelectStatus,
  counts = { all: 0, active: 0, inactive: 0 },
}) {
  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Sidebar navigation"
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-200 ease-out lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-xs">
              <GraduationCap className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <span className="block text-base font-bold tracking-tight text-slate-900 leading-none">
                CourseFlow
              </span>
              <span className="block text-[11px] font-medium text-slate-500 mt-1">
                Training CMS
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 lg:hidden cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-4 space-y-1" aria-label="Course views">
          <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Catalogue
          </p>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = activeStatus === item.id
            const itemClasses = isActive
              ? 'bg-indigo-50 text-indigo-700 font-semibold'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium'
            const iconClasses = isActive ? 'text-indigo-600' : 'text-slate-400'

            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => {
                  onSelectStatus?.(item.id)
                  onClose()
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors cursor-pointer ${itemClasses}`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${iconClasses}`} aria-hidden="true" />
                <span className="flex-1 text-left">{item.label}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-indigo-100 text-indigo-700'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {counts[item.id] ?? 0}
                </span>
              </button>
            )
          })}
        </nav>

        {/* Footer Info */}
        <div className="p-4 border-t border-slate-200">
          <div className="rounded-lg bg-slate-50 border border-slate-200/80 p-3">
            <p className="text-xs font-medium text-slate-700">IT Training Institute</p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Frontend Prototype · LocalStorage
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}
