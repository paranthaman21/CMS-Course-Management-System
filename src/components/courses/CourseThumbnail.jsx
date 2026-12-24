import { useState } from 'react'
import { BookOpen } from 'lucide-react'

/**
 * Displays a course thumbnail image with automatic fallback
 * when the URL is empty or fails to load.
 */
export function CourseThumbnail({ src, title, className = 'w-14 h-10 rounded-lg' }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const trimmedSrc = typeof src === 'string' ? src.trim() : ''
  const hasError = Boolean(trimmedSrc) && failedSrc === trimmedSrc

  if (!trimmedSrc || hasError) {
    return (
      <div
        className={`${className} bg-indigo-50 border border-indigo-100 text-indigo-500 flex items-center justify-center shrink-0`}
        aria-label={`${title || 'Course'} placeholder thumbnail`}
      >
        <BookOpen className="w-4 h-4" aria-hidden="true" />
      </div>
    )
  }

  return (
    <img
      src={trimmedSrc}
      alt={title ? `${title} course thumbnail` : 'Course thumbnail'}
      onError={() => setFailedSrc(trimmedSrc)}
      className={`${className} object-cover bg-slate-100 border border-slate-200 shrink-0`}
      loading="lazy"
    />
  )
}
