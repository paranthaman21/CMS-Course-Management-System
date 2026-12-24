import test from 'node:test'
import assert from 'node:assert/strict'
import { validateCourseForm } from '../src/utils/courseValidation.js'

test('accepts a valid course payload', () => {
  const result = validateCourseForm({
    title: 'React & TypeScript Bootcamp',
    category: 'Development',
    durationValue: '12',
    durationUnit: 'weeks',
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
  })

  assert.equal(result.isValid, true)
  assert.deepEqual(result.errors, {})
})

test('allows empty optional thumbnail', () => {
  const result = validateCourseForm({
    title: 'Cloud Fundamentals',
    category: 'Other',
    durationValue: '4',
    durationUnit: 'months',
    status: 'inactive',
    thumbnail: '',
  })

  assert.equal(result.isValid, true)
})

test('rejects missing title, invalid duration, and bad thumbnail URL', () => {
  const result = validateCourseForm({
    title: '  ',
    category: 'InvalidCategory',
    durationValue: '-3',
    durationUnit: 'weeks',
    status: 'active',
    thumbnail: 'not-a-valid-url',
  })

  assert.equal(result.isValid, false)
  assert.ok(result.errors.title)
  assert.ok(result.errors.category)
  assert.ok(result.errors.durationValue)
  assert.ok(result.errors.thumbnail)
})

test('rejects fractional duration values', () => {
  const result = validateCourseForm({
    title: 'Data Analytics',
    category: 'Data Science',
    durationValue: '2.5',
    durationUnit: 'months',
    status: 'active',
    thumbnail: '',
  })

  assert.equal(result.isValid, false)
  assert.equal(result.errors.durationValue, 'Duration must be a whole number.')
})
