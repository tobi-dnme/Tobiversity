# Tobiversity — Code Validation & Accessibility

Every tool I ran against the frontend, what it flagged, and what I changed.

[← Back to the frontend README](../README.md)

> **A note on the tools.** The official W3C HTML validator and the W3C CSS Validator (Jigsaw) were both offline when I ran these checks. I used [ValidateHTML](https://validatehtml.com/) for HTML and its [CSS validator](https://validatehtml.com/css-validator) instead.

---

## HTML Validation

### Student Dashboard (ValidateHTML)

Error:
Line 10:1005 - Multiple `<main>` elements present in document (`no-multiple-main`)

(`App.tsx`) `<main>`
(`DashboardLayout.tsx`) `<main className="main-area">`

![Validator result before the fix](../src/assets/validations/html-sd-before.png)

Solution:
A page should only have one `<main>` to tell screen readers where the page's main content begins. My `App.tsx` wrapped the whole application in a `<main>`, and `DashboardLayout.tsx` had its own `<main>` inside it, so every dashboard page contained two. I changed the wrapper in `App.tsx` to a `<div>`. The Login and Register pages were relying on that wrapper for their only `<main>`, so I also changed the form side of `AuthLayout.tsx` from a `<div>` to a `<main>`. No CSS targeted the `main` element itself, so nothing changed visually.

![Validator result after the fix](../src/assets/validations/html-sd-after.png)

### All Courses (ValidateHTML)

Result before: **73 / 100, Grade C: 3 errors, 15 warnings.**

Errors:
- Line 10:1883 - `<button>` element is not permitted as a descendant of `<a>` (`element-permitted-content`)
- Line 10:2304 - `<button>` element is not permitted as a descendant of `<a>` (`element-permitted-content`)
- Line 10:2729 - `<button>` element is not permitted as a descendant of `<a>` (`element-permitted-content`)

Warnings:
- 2 × `unique-landmark` (Lines 10:57, 10:769)
- 1 × `heading-level` (Line 10:78)
- 1 × `input-missing-label` (Line 10:1136)
- 11 × `no-implicit-button-type`

![Validator result before the fix](../src/assets/validations/html-all-courses-before.png)

Solution:
HTML does not allow a `<button>` inside an `<a>` element. In `AllCourseCard.tsx`, the course link wrapped an inner action button, which caused the same `element-permitted-content` error on every card. I moved the `<Link>` onto the course title and put the action `<button type="button">` outside the link as a sibling, keeping the card layout intact. That cleared all 3 errors and lifted the score to **88 / 100, Grade B: 0 errors, 9 warnings.**

![Validator result after the fix](../src/assets/validations/html-all-courses-after.png)

I fixed the 9 warnings that were left in a later commit, one rule at a time:

| Warning | Fix |
|---|---|
| `unique-landmark` | Both `<nav>` elements (the sidebar and the mobile navbar) now have an `aria-label`, so a screen reader can tell them apart |
| `heading-level` | The logos in `Sidebar.tsx` and `AuthLayout.tsx` were `<h2>` tags that made the heading order jump around. They're plain `<div>`s now |
| `input-missing-label` | The search input has `aria-label="Search courses"` |
| `no-implicit-button-type` | Buttons that aren't meant to submit a form now have `type="button"` |


### Course Details (ValidateHTML)

Errors: none. Warnings: none. **100 / 100, Grade A.**

![Validator result for Course Details](../src/assets/validations/html-course-details-before.png)

Solution:
No changes were needed for this page.

---

## CSS Validation

Error:
Line 721:16 (combined `all-styles.css`, mapped to `SearchBar.css`) - Invalid value for `align-items` property (`SyntaxMatchError`)

![CSS validator result before the fix](../src/assets/validations/css-before.png)

Solution:
Jigsaw was unavailable, so I combined the stylesheets under `frontend/src` into a temporary `all-styles.css` file and checked that with the [ValidateHTML CSS Validator](https://validatehtml.com/css-validator). It flagged an invalid `align-items: right;` declaration (`SyntaxMatchError`), which browsers silently ignore. I changed `SearchBar.css` from `align-items: right;` to `align-items: flex-end;`, removed the temporary `all-styles.css`, and re-validated.

![CSS validator result after the fix](../src/assets/validations/css-after.png)

---

## JavaScript / TypeScript Validation (ESLint)

I ran `npm run lint`, which found 12 errors.

Error:
`CourseDetails.tsx` 7:16 error Prefer using the primitive `number` as a type name, rather than the upper-cased `Number`

(7) `enrolledIds: Number[];`

Solution:
`Number` with a capital N is the boxed wrapper object type, not the normal `number` type TypeScript expects for IDs. I swapped it to `number[]`.


Errors (10):
`StudentDashboard.tsx` 23:33 to 33:3 error React Hook "useState" is called conditionally (`react-hooks/rules-of-hooks`)

(19) `if (!user) { return null }`
(23) `const [courses, setCourses] = useState<Course[]>([]);`

Solution (assisted by GitHub Copilot):
React needs hooks to run in the same order every time the component renders. I had an early `return null` sitting above the hooks, so I moved that guard down to right before the main `return`, after the hooks. The effect and click handlers already check for a missing user.


---

## Python Validation (flake8)

The Python checks are in the [backend documentation](../../backend/README.md).

---

## Accessibility: Lighthouse

I ran Lighthouse's **Accessibility** audit on the **live site** (not localhost), in Chrome's Incognito window so no extensions interfered. I tested seven pages, each as the role that would normally see it:

| Page | Logged in as | Device | Before | After | What I changed |
|---|---|---|---|---|---|
| Login | (logged out) | Mobile | 100 | — | Nothing |
| All Courses | Student | Mobile | 17/17 | — | Nothing |
| Manage Users | Admin | Mobile | 17/17 | — | Nothing |
| New Course | Teacher | Desktop | 17/17 | — | Nothing |
| Student Dashboard | Student (`demo_student`) | Desktop | 18/19 | **19/19** | Heading order |
| Course Details | Teacher | Desktop | 11/12 | **12/12** | Heading order |
| Edit User | Admin | Desktop | 11/13 | **13/13** | Form labels |

Lighthouse shows Snapshot runs as "passed / total audits", so I've written each in the form Lighthouse gave me. I only re-ran the three pages that had something to fix.

**Login** and **All Courses**, **Manage Users** and **New Course** passed first time:

| | |
|---|---|
| ![Lighthouse: Login](../src/assets/validations/lighthouse-login.png) | ![Lighthouse: All Courses](../src/assets/validations/lighthouse-all-courses.png) |
| ![Lighthouse: Manage Users](../src/assets/validations/lighthouse-manage-users.png) | ![Lighthouse: New Course](../src/assets/validations/lighthouse-new-course.png) |

### Student Dashboard and Course Details: heading order

Failed audit: *Heading elements are not in a sequentially-descending order.*

My page jumped from an `<h1>` straight to `<h3>`s. Screen reader users often move through a page by its headings, so a skipped level is confusing. I made the welcome banner and the course title `<h2>` and kept the section titles below them, then fixed the sidebar logo (which was also a heading).

| Before | After |
|---|---|
| ![Student dashboard before](../src/assets/validations/lighthouse-before-sd.png) | ![Student dashboard after](../src/assets/validations/lighthouse-after-sd.png) |
| ![Course details before](../src/assets/validations/lighthouse-before-course-details.png) | ![Course details after](../src/assets/validations/lighthouse-after-course-details.png) |

### Edit User: form labels

Failed audits: *Form elements do not have associated labels* and *Select elements do not have associated labels.*

I had a `<label>` sitting above each field, but nothing connected the two. A visible label isn't enough: it needs a matching `htmlFor` on the label and `id` on the field, so assistive technology reads out what the box is for. I added both to the username, email, role and courses fields.

| Before | After |
|---|---|
| ![Edit user before](../src/assets/validations/lighthouse-before-edit-user.png) | ![Edit user after](../src/assets/validations/lighthouse-after-edit-user.png) |


---

[← Back to components](components.md)
