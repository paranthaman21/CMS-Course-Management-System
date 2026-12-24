import { INITIAL_COURSES } from '../data/initialCourses.js'

export const STORAGE_KEY = 'courseflow_courses_v1'

/**
 * Safely reads courses from LocalStorage.
 * Seeds INITIAL_COURSES only on first launch (when no key exists yet),
 * and falls back gracefully if stored JSON is malformed.
 */
export function loadCourses() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)

    if (raw === null) {
      saveCourses(INITIAL_COURSES)
      return INITIAL_COURSES
    }

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return INITIAL_COURSES
    }

    return parsed.filter(
      (item) => item && typeof item === 'object' && typeof item.id === 'string' && typeof item.title === 'string'
    )
  } catch {
    return INITIAL_COURSES
  }
}

/**
 * Safely persists the courses array to LocalStorage as JSON.
 */
export function saveCourses(courses) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(courses))
  } catch {
    // Ignore storage quota or private-mode errors so the UI remains usable
  }
}
