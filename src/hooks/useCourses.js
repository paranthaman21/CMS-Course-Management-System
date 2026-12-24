import { useEffect, useState } from 'react'
import { loadCourses, saveCourses } from '../utils/courseStorage'

function generateCourseId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `course-${crypto.randomUUID().slice(0, 8)}`
  }
  return `course-${Date.now()}`
}

/**
 * Custom hook that manages course state and syncs changes to LocalStorage.
 */
export function useCourses() {
  const [courses, setCourses] = useState(() => loadCourses())

  useEffect(() => {
    saveCourses(courses)
  }, [courses])

  function addCourse(courseData) {
    const now = new Date().toISOString()
    const newCourse = {
      id: generateCourseId(),
      ...courseData,
      createdAt: now,
      updatedAt: now,
    }

    setCourses((prev) => [newCourse, ...prev])
    return newCourse
  }

  function updateCourse(courseId, courseData) {
    const now = new Date().toISOString()
    setCourses((prev) =>
      prev.map((course) =>
        course.id === courseId
          ? { ...course, ...courseData, updatedAt: now }
          : course
      )
    )
  }

  function deleteCourse(courseId) {
    setCourses((prev) => prev.filter((course) => course.id !== courseId))
  }

  return {
    courses,
    addCourse,
    updateCourse,
    deleteCourse,
  }
}
