import { useEffect, useState } from 'react'
import { CheckCircle2, Plus, X } from 'lucide-react'
import { useCourses } from './hooks/useCourses'
import { DashboardLayout } from './components/layout/DashboardLayout'
import { Sidebar } from './components/layout/Sidebar'
import { Topbar } from './components/layout/Topbar'
import { StatsCards } from './components/dashboard/StatsCards'
import { CourseToolbar } from './components/dashboard/CourseToolbar'
import { CourseTable } from './components/dashboard/CourseTable'
import { CourseCard } from './components/dashboard/CourseCard'
import { EmptyState } from './components/dashboard/EmptyState'
import { CourseForm } from './components/courses/CourseForm'
import { DeleteConfirmDialog } from './components/courses/DeleteConfirmDialog'

function App() {
  const { courses, addCourse, updateCourse, deleteCourse } = useCourses()

  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingCourse, setEditingCourse] = useState(null)
  const [deletingCourse, setDeletingCourse] = useState(null)
  const [feedback, setFeedback] = useState('')

  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => {
    if (!feedback) return

    const timer = window.setTimeout(() => {
      setFeedback('')
    }, 4000)

    return () => window.clearTimeout(timer)
  }, [feedback])

  const courseCounts = {
    all: courses.length,
    active: courses.filter((course) => course.status === 'active').length,
    inactive: courses.filter((course) => course.status === 'inactive').length,
  }

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      !normalizedQuery || course.title.toLowerCase().includes(normalizedQuery)
    const matchesCategory =
      categoryFilter === 'all' || course.category === categoryFilter
    const matchesStatus =
      statusFilter === 'all' || course.status === statusFilter

    return matchesSearch && matchesCategory && matchesStatus
  })

  function handleClearFilters() {
    setSearchQuery('')
    setCategoryFilter('all')
    setStatusFilter('all')
  }

  function openAddForm() {
    setEditingCourse(null)
    setIsFormOpen(true)
  }

  function openEditForm(course) {
    setEditingCourse(course)
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
    setEditingCourse(null)
  }

  function handleSaveCourse(courseData) {
    if (editingCourse) {
      updateCourse(editingCourse.id, courseData)
      setFeedback(`"${courseData.title}" was updated.`)
      closeForm()
      return
    }

    const created = addCourse(courseData)
    setFeedback(`"${created.title}" was added to the catalogue.`)
    closeForm()
  }

  function handleConfirmDelete(courseToDelete) {
    deleteCourse(courseToDelete.id)
    setDeletingCourse(null)
    setFeedback(`"${courseToDelete.title}" was deleted.`)
  }

  const formKey = isFormOpen ? (editingCourse?.id ?? 'new') : 'closed'

  function renderCourseList() {
    if (courses.length === 0) {
      return <EmptyState variant="empty" onAddCourse={openAddForm} />
    }

    if (filteredCourses.length === 0) {
      return <EmptyState variant="no-results" onClearFilters={handleClearFilters} />
    }

    return (
      <>
        <CourseTable
          courses={filteredCourses}
          onEdit={openEditForm}
          onDelete={setDeletingCourse}
        />
        <div className="grid grid-cols-1 gap-3 md:hidden">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onEdit={openEditForm}
              onDelete={setDeletingCourse}
            />
          ))}
        </div>
      </>
    )
  }

  return (
    <DashboardLayout
      sidebar={
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          activeStatus={statusFilter}
          onSelectStatus={setStatusFilter}
          counts={courseCounts}
        />
      }
      topbar={<Topbar onMenuClick={() => setIsSidebarOpen(true)} />}
    >
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Courses
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your institute&apos;s course catalogue, schedules, and availability.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddForm}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          Add Course
        </button>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          role="status"
          className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>{feedback}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback('')}
            aria-label="Dismiss notification"
            className="p-1 rounded-md text-emerald-600 hover:bg-emerald-100 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Dashboard Content */}
      <div className="space-y-6">
        <StatsCards courses={courses} />

        <CourseToolbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          categoryFilter={categoryFilter}
          onCategoryChange={setCategoryFilter}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          onClearFilters={handleClearFilters}
          totalCount={courses.length}
          filteredCount={filteredCourses.length}
        />

        {renderCourseList()}
      </div>

      {/* Add / Edit Course Drawer */}
      <CourseForm
        key={formKey}
        isOpen={isFormOpen}
        initialCourse={editingCourse}
        onSubmit={handleSaveCourse}
        onClose={closeForm}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog
        course={deletingCourse}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingCourse(null)}
      />
    </DashboardLayout>
  )
}

export default App
