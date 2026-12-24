/**
 * Shared responsive shell for the CourseFlow dashboard.
 * Uses CSS Grid / Flexbox so the sidebar sits beside the main workspace on desktop,
 * and collapses cleanly on smaller viewports (drawer behavior added in Phase 3).
 */
export function DashboardLayout({ sidebar, topbar, children }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Desktop Sidebar Slot */}
      {sidebar}

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {topbar}

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  )
}
