import { Clock, Pencil, Trash2 } from 'lucide-react'
import { CourseThumbnail } from '../courses/CourseThumbnail'
import { StatusBadge } from '../courses/StatusBadge'

/**
 * Mobile card representation of a single course record.
 */
export function CourseCard({ course, onEdit, onDelete }) {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-3">
      <div className="flex items-start gap-3">
        <CourseThumbnail
          src={course.thumbnail}
          title={course.title}
          className="w-16 h-12 rounded-lg"
        />

        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-slate-900 leading-snug">
            {course.title}
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700">
              {course.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-slate-500">
              <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              {course.durationValue} {course.durationUnit}
            </span>
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
        <StatusBadge status={course.status} />

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit?.(course)}
            aria-label={`Edit ${course.title}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
            Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete?.(course)}
            aria-label={`Delete ${course.title}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-200 text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            Delete
          </button>
        </div>
      </div>
    </article>
  )
}
