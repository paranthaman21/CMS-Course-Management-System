import { COURSE_CATEGORIES, COURSE_STATUS, DURATION_UNITS } from '../data/initialCourses.js'

/**
 * Validates course form values and returns { isValid, errors }.
 * Keeps validation logic pure and separate from React UI components.
 */
export function validateCourseForm(values) {
  const errors = {}

  const title = typeof values.title === 'string' ? values.title.trim() : ''
  if (!title) {
    errors.title = 'Course title is required.'
  } else if (title.length < 3) {
    errors.title = 'Course title must be at least 3 characters.'
  }

  if (!COURSE_CATEGORIES.includes(values.category)) {
    errors.category = 'Please select a valid category.'
  }

  const rawDuration = values.durationValue
  const parsedDuration = Number(rawDuration)
  if (rawDuration === '' || rawDuration === null || rawDuration === undefined) {
    errors.durationValue = 'Duration is required.'
  } else if (!Number.isFinite(parsedDuration) || parsedDuration <= 0) {
    errors.durationValue = 'Duration must be greater than 0.'
  } else if (!Number.isInteger(parsedDuration)) {
    errors.durationValue = 'Duration must be a whole number.'
  }

  if (!DURATION_UNITS.includes(values.durationUnit)) {
    errors.durationUnit = 'Please select weeks or months.'
  }

  const validStatuses = [COURSE_STATUS.ACTIVE, COURSE_STATUS.INACTIVE]
  if (!validStatuses.includes(values.status)) {
    errors.status = 'Please select a valid status.'
  }

  const thumbnail = typeof values.thumbnail === 'string' ? values.thumbnail.trim() : ''
  if (thumbnail) {
    try {
      const parsedUrl = new URL(thumbnail)
      if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        errors.thumbnail = 'Thumbnail URL must start with http:// or https://.'
      }
    } catch {
      errors.thumbnail = 'Please enter a valid image URL.'
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}
