import { Clock, Pencil, Trash2 } from 'lucide-react'
import { CourseThumbnail } from '../courses/CourseThumbnail'
import { StatusBadge } from '../courses/StatusBadge'

/**
 * Desktop table view for the course catalogue.
 */
export function CourseTable({ courses, onEdit, onDelete }) {
  return (
    <div className="hidden md:block bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th scope="col" className="py-3.5 px-5">Course</th>
              <th scope="col" className="py-3.5 px-4">Category</th>
              <th scope="col" className="py-3.5 px-4">Duration</th>
              <th scope="col" className="py-3.5 px-4">Status</th>
              <th scope="col" className="py-3.5 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {courses.map((course) => (
              <tr
                key={course.id}
                className="hover:bg-slate-50/70 transition-colors"
              >
                <td className="py-3.5 px-5">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <CourseThumbnail
                      src={course.thumbnail}
                      title={course.title}
                      className="w-14 h-10 rounded-lg"
                    />
                    <span className="font-medium text-slate-900 truncate max-w-xs lg:max-w-sm">
                      {course.title}
                    </span>
                  </div>
                </td>

                <td className="py-3.5 px-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700">
                    {course.category}
                  </span>
                </td>

                <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                    {course.durationValue} {course.durationUnit}
                  </span>
                </td>

                <td className="py-3.5 px-4 whitespace-nowrap">
                  <StatusBadge status={course.status} />
                </td>

                <td className="py-3.5 px-5 text-right whitespace-nowrap">
                  <div className="inline-flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => onEdit?.(course)}
                      aria-label={`Edit ${course.title}`}
                      className="p-2 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete?.(course)}
                      aria-label={`Delete ${course.title}`}
                      className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
