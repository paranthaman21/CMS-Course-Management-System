import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { COURSE_CATEGORIES, COURSE_STATUS, DURATION_UNITS } from '../../data/initialCourses'
import { validateCourseForm } from '../../utils/courseValidation'
import { CourseThumbnail } from './CourseThumbnail'

function getInitialValues(course) {
  if (course) {
    return {
      title: course.title,
      category: course.category,
      durationValue: String(course.durationValue),
      durationUnit: course.durationUnit,
      status: course.status,
      thumbnail: course.thumbnail || '',
    }
  }

  return {
    title: '',
    category: COURSE_CATEGORIES[0],
    durationValue: '',
    durationUnit: 'weeks',
    status: COURSE_STATUS.ACTIVE,
    thumbnail: '',
  }
}

/**
 * Reusable modal/drawer form for creating and editing a course.
 * Uses controlled inputs, inline validation, and live thumbnail preview.
 */
export function CourseForm({ isOpen, initialCourse = null, onSubmit, onClose }) {
  const isEditMode = Boolean(initialCourse)
  const [values, setValues] = useState(() => getInitialValues(initialCourse))
  const [errors, setErrors] = useState({})
  const titleInputRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return

    titleInputRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  function handleChange(field, nextValue) {
    setValues((prev) => ({ ...prev, [field]: nextValue }))
    if (errors[field]) {
      setErrors((prev) => {
        const nextErrors = { ...prev }
        delete nextErrors[field]
        return nextErrors
      })
    }
  }

  function handleSubmit(event) {
    event.preventDefault()

    const { isValid, errors: validationErrors } = validateCourseForm(values)
    if (!isValid) {
      setErrors(validationErrors)
      return
    }

    onSubmit({
      title: values.title.trim(),
      category: values.category,
      durationValue: Number(values.durationValue),
      durationUnit: values.durationUnit,
      status: values.status,
      thumbnail: values.thumbnail.trim(),
    })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="course-form-title"
        className="w-full max-w-lg bg-white h-full shadow-xl border-l border-slate-200 flex flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 id="course-form-title" className="text-lg font-semibold text-slate-900">
              {isEditMode ? 'Edit Course' : 'Add New Course'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {isEditMode
                ? 'Update the course details below.'
                : 'Fill in the details to publish a new course to the catalogue.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close course form"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} noValidate className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Title */}
          <div>
            <label htmlFor="course-title" className="block text-sm font-medium text-slate-700 mb-1.5">
              Course Title <span className="text-rose-500">*</span>
            </label>
            <input
              ref={titleInputRef}
              id="course-title"
              type="text"
              value={values.title}
              onChange={(event) => handleChange('title', event.target.value)}
              placeholder="e.g., Full Stack React & Node.js"
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? 'course-title-error' : undefined}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            {errors.title && (
              <p id="course-title-error" className="mt-1 text-xs text-rose-600">
                {errors.title}
              </p>
            )}
          </div>

          {/* Category & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="course-category" className="block text-sm font-medium text-slate-700 mb-1.5">
                Category <span className="text-rose-500">*</span>
              </label>
              <select
                id="course-category"
                value={values.category}
                onChange={(event) => handleChange('category', event.target.value)}
                aria-invalid={Boolean(errors.category)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                {COURSE_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-xs text-rose-600">{errors.category}</p>
              )}
            </div>

            <div>
              <label htmlFor="course-status" className="block text-sm font-medium text-slate-700 mb-1.5">
                Status
              </label>
              <select
                id="course-status"
                value={values.status}
                onChange={(event) => handleChange('status', event.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value={COURSE_STATUS.ACTIVE}>Active</option>
                <option value={COURSE_STATUS.INACTIVE}>Inactive</option>
              </select>
            </div>
          </div>

          {/* Duration */}
          <div>
            <label htmlFor="course-duration" className="block text-sm font-medium text-slate-700 mb-1.5">
              Duration <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <input
                id="course-duration"
                type="number"
                min="1"
                step="1"
                value={values.durationValue}
                onChange={(event) => handleChange('durationValue', event.target.value)}
                placeholder="e.g., 12"
                aria-invalid={Boolean(errors.durationValue)}
                aria-describedby={errors.durationValue ? 'course-duration-error' : undefined}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
              <select
                aria-label="Duration unit"
                value={values.durationUnit}
                onChange={(event) => handleChange('durationUnit', event.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 capitalize focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                {DURATION_UNITS.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>
            {errors.durationValue && (
              <p id="course-duration-error" className="mt-1 text-xs text-rose-600">
                {errors.durationValue}
              </p>
            )}
          </div>

          {/* Thumbnail URL + Live Preview */}
          <div>
            <label htmlFor="course-thumbnail" className="block text-sm font-medium text-slate-700 mb-1.5">
              Thumbnail URL <span className="text-slate-400 font-normal">(optional)</span>
            </label>
            <input
              id="course-thumbnail"
              type="url"
              value={values.thumbnail}
              onChange={(event) => handleChange('thumbnail', event.target.value)}
              placeholder="https://images.unsplash.com/..."
              aria-invalid={Boolean(errors.thumbnail)}
              aria-describedby={errors.thumbnail ? 'course-thumbnail-error' : undefined}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            {errors.thumbnail && (
              <p id="course-thumbnail-error" className="mt-1 text-xs text-rose-600">
                {errors.thumbnail}
              </p>
            )}

            <div className="mt-3 p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center gap-3">
              <CourseThumbnail
                src={values.thumbnail}
                title={values.title || 'Preview'}
                className="w-20 h-14 rounded-lg"
              />
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-700">Thumbnail Preview</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {values.thumbnail.trim()
                    ? 'Live preview of your image URL (falls back if unreachable).'
                    : 'No URL entered. A clean default icon will be shown.'}
                </p>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 transition-colors cursor-pointer"
            >
              {isEditMode ? 'Save Changes' : 'Save Course'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
