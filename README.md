# CourseFlow — Course Management System (CMS)

A clean, responsive frontend **Course Management System** built for an IT training institute. Administrators can view, create, edit, search, filter, and delete courses with persistent browser LocalStorage.

## Features
- **Dashboard & Live Metrics:** Derived summary cards for **Total**, **Active**, and **Inactive** courses.
- **Responsive Catalogue:** Semantic data table on desktop (`md+`) and stacked touch-friendly cards on mobile.
- **Add & Edit Drawer:** Single reusable form with controlled inputs, inline validation, and live thumbnail preview (with automatic fallback for missing/broken image URLs).
- **Safe Deletion:** Accessible confirmation dialog (`role="alertdialog"`) before removing a course.
- **Search & Multi-Criteria Filtering:** Case-insensitive title search combined (`AND` logic) with Category and Status filters, sidebar quick-views, and a **Clear filters** reset.
- **LocalStorage Persistence:** Automatically saves under `courseflow_courses_v1`, seeds demo data only on first launch, and recovers safely from malformed JSON.
- **Accessibility & UX:** Keyboard-accessible controls, visible `:focus-visible` outlines, `Escape`-to-close modals, and auto-dismissing confirmation banners.

## Tech Stack
- **React 19** + **Vite**
- **JavaScript (ES6+)**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React**
- **Browser LocalStorage**

## Project Structure
```text
src/
├── components/
│   ├── courses/         # CourseForm, CourseThumbnail, DeleteConfirmDialog, StatusBadge
│   ├── dashboard/       # StatsCards, CourseToolbar, CourseTable, CourseCard, EmptyState
│   └── layout/          # DashboardLayout, Sidebar, Topbar
├── data/
│   └── initialCourses.js
├── hooks/
│   └── useCourses.js
├── utils/
│   ├── courseStorage.js
│   └── courseValidation.js
├── App.jsx
├── main.jsx
└── index.css
tests/
├── courseStorage.test.js
└── courseValidation.test.js
```

## Run Locally
```bash
npm install
npm run dev
```

## Quality Checks
```bash
npm test      # Run unit tests (Node built-in test runner)
npm run lint  # Run Oxlint
npm run build # Create production bundle in dist/
```

## Documentation
Full product, design, architecture, data model, and QA specifications are available in [`docs/`](./docs).

## Scope Note
This is a frontend-only prototype. It does not include backend APIs, authentication, or multi-user synchronization; LocalStorage is used for client-side persistence.

## Author
Paranthaman
