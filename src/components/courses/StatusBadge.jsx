/**
 * Consistent status pill for Active / Inactive course states.
 * Displays both color and explicit text for accessibility.
 */
export function StatusBadge({ status }) {
  const isActive = status === 'active'

  const badgeClasses = isActive
    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
    : 'bg-amber-50 text-amber-700 border-amber-200'

  const dotClasses = isActive ? 'bg-emerald-500' : 'bg-amber-500'
  const label = isActive ? 'Active' : 'Inactive'

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${badgeClasses}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotClasses}`} aria-hidden="true" />
      {label}
    </span>
  )
}
