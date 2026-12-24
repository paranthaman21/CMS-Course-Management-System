import { BookOpen, Plus, RotateCcw, SearchX } from 'lucide-react'

/**
 * Empty state for either an empty catalogue or zero matching filter results.
 */
export function EmptyState({ variant = 'empty', onAddCourse, onClearFilters }) {
  if (variant === 'no-results') {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
        <div className="mx-auto w-12 h-12 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mb-4">
          <SearchX className="w-6 h-6" aria-hidden="true" />
        </div>
        <h2 className="text-base font-semibold text-slate-900">No matching courses</h2>
        <p className="mt-1 text-sm text-slate-500 max-w-sm mx-auto">
          Try adjusting your search term or clearing the active category and status filters.
        </p>
        {onClearFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Clear filters
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
      <div className="mx-auto w-12 h-12 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
        <BookOpen className="w-6 h-6" aria-hidden="true" />
      </div>
      <h2 className="text-base font-semibold text-slate-900">No courses yet</h2>
      <p className="mt-1 text-sm text-slate-500 max-w-sm mx-auto">
        Your course catalogue is empty. Add your first training program to get started.
      </p>
      {onAddCourse && (
        <button
          type="button"
          onClick={onAddCourse}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          Add Course
        </button>
      )}
    </div>
  )
}
