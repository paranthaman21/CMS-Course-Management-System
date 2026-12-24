import { BookOpen, CheckCircle2, PauseCircle } from 'lucide-react'

/**
 * Summary KPI cards derived directly from the courses array.
 * Keeps metrics in sync without duplicating state.
 */
export function StatsCards({ courses = [] }) {
  const totalCount = courses.length
  const activeCount = courses.filter((course) => course.status === 'active').length
  const inactiveCount = courses.filter((course) => course.status === 'inactive').length

  const cards = [
    {
      id: 'total',
      label: 'Total Courses',
      value: totalCount,
      subtitle: 'All catalogue entries',
      icon: BookOpen,
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
    },
    {
      id: 'active',
      label: 'Active Courses',
      value: activeCount,
      subtitle: 'Open for enrolment',
      icon: CheckCircle2,
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
    },
    {
      id: 'inactive',
      label: 'Inactive Courses',
      value: inactiveCount,
      subtitle: 'Paused or archived',
      icon: PauseCircle,
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600',
    },
  ]

  return (
    <section aria-label="Course statistics" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <div
            key={card.id}
            className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs flex items-start justify-between gap-4"
          >
            <div>
              <p className="text-sm font-medium text-slate-500">{card.label}</p>
              <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                {card.value}
              </p>
              <p className="mt-1 text-xs text-slate-400">{card.subtitle}</p>
            </div>
            <div
              className={`w-10 h-10 rounded-lg ${card.iconBg} ${card.iconColor} flex items-center justify-center shrink-0`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>
        )
      })}
    </section>
  )
}
