import { RotateCcw, Search } from 'lucide-react'
import { COURSE_CATEGORIES, COURSE_STATUS } from '../../data/initialCourses'

/**
 * Controlled search and filter toolbar for the course catalogue.
 */
export function CourseToolbar({
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  statusFilter,
  onStatusChange,
  onClearFilters,
  totalCount,
  filteredCount,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== '' || categoryFilter !== 'all' || statusFilter !== 'all'

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-3">
      <div className="flex flex-col lg:flex-row lg:items-center gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search courses by title"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search courses by title..."
            className="w-full rounded-lg border border-slate-300 pl-10 pr-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:items-center gap-3">
          <select
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(event) => onCategoryChange(event.target.value)}
            className="w-full lg:w-auto rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="all">All Categories</option>
            {COURSE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(event) => onStatusChange(event.target.value)}
            className="w-full lg:w-auto rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="all">All Statuses</option>
            <option value={COURSE_STATUS.ACTIVE}>Active</option>
            <option value={COURSE_STATUS.INACTIVE}>Inactive</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="sm:col-span-2 lg:col-span-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      <div className="text-xs text-slate-500">
        Showing <span className="font-semibold text-slate-700">{filteredCount}</span> of{' '}
        <span className="font-semibold text-slate-700">{totalCount}</span> courses
      </div>
    </div>
  )
}
