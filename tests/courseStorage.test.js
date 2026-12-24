import test from 'node:test'
import assert from 'node:assert/strict'
import { INITIAL_COURSES } from '../src/data/initialCourses.js'
import { STORAGE_KEY, loadCourses, saveCourses } from '../src/utils/courseStorage.js'

function createMockWindow(initialStore = {}) {
  const store = { ...initialStore }
  return {
    localStorage: {
      getItem(key) {
        return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null
      },
      setItem(key, value) {
        store[key] = String(value)
      },
    },
    _store: store,
  }
}

test('seeds INITIAL_COURSES on first launch when storage is empty', () => {
  globalThis.window = createMockWindow()

  const loaded = loadCourses()
  assert.equal(loaded.length, INITIAL_COURSES.length)
  assert.ok(globalThis.window._store[STORAGE_KEY])
})

test('does not re-seed when user intentionally saved an empty array', () => {
  globalThis.window = createMockWindow({
    [STORAGE_KEY]: JSON.stringify([]),
  })

  const loaded = loadCourses()
  assert.deepEqual(loaded, [])
})

test('falls back safely when LocalStorage contains malformed JSON', () => {
  globalThis.window = createMockWindow({
    [STORAGE_KEY]: '{broken-json',
  })

  const loaded = loadCourses()
  assert.equal(loaded.length, INITIAL_COURSES.length)
})

test('saveCourses persists JSON and loadCourses restores it', () => {
  globalThis.window = createMockWindow()
  const custom = [
    {
      id: 'course-999',
      title: 'Test Course',
      category: 'Design',
      durationValue: 6,
      durationUnit: 'weeks',
      status: 'active',
      thumbnail: '',
      createdAt: '2026-12-24T00:00:00.000Z',
      updatedAt: '2026-12-24T00:00:00.000Z',
    },
  ]

  saveCourses(custom)
  const loaded = loadCourses()
  assert.deepEqual(loaded, custom)
})
