# Tobiversity — Components

How the wireframes turned into React components, and how I made sure the same code isn't written twice.

[← Back to the frontend README](../README.md)

---

## Starting Small: `Header.tsx`

My first component was `Header.tsx`, written purely as practice per my mentor's suggestion. It takes a value through a `type HeaderProps` and shows it. I wrote it to learn how props flow from `App.tsx` down into a component. It taught me the pattern I used everywhere afterwards:

```tsx
type HeaderProps = {
  organisation: string;
};
```

Once the real layout existed, nothing needed it, so it isn't rendered anywhere now. I left it in as a reminder of where I started.

`PlaceHolder.tsx` was my other early file: a "this page does not exist... yet" component for screens I hadn't built. Once I decided that the extra sidebar items would be display-only, no route needed it, so it's currently unused too.

---

## From Wireframe to Component

I started with wireframes thanks to my knowledge of product design and limited experience with Figma. My mentor, Nathan, asked me to look at each wireframe and drew circles around anything that appeared more than once or had its own job. Each circle became a component.

### The layout

| Wireframe area | Component |
|---|---|
| Dark side panel | `Sidebar.tsx` (desktop) and `Navbar.tsx` (mobile hamburger) |
| Frame around every logged-in page | `DashboardLayout.tsx` |
| Split login/register screen | `AuthLayout.tsx` |
| Keeps logged-out visitors out | `ProtectedRoute.tsx` |

### The dashboards

| Wireframe area | Component |
|---|---|
| Top banner | `WelcomeBanner.tsx` |
| "At a Glance" numbers | `StatCard.tsx` |
| Currently Running Courses | `CurrentCourseCards.tsx` → `CurrentCourseCard.tsx` |
| Recently Added Courses | `CourseDetails.tsx` → `CourseDetail.tsx` |
| Profile side panel | `ProfileSection.tsx` (and `TeacherPanelStats.tsx` for teachers) |
| Search box | `SearchBar.tsx` |

### The course pages

| Wireframe area | Component |
|---|---|
| My Courses list | `MyCourseCards.tsx` → `MyCourseCard.tsx` |
| All Courses grid | `AllCourseCards.tsx` → `AllCourseCard.tsx` |
| Teacher's course table | `ManageCourses.tsx` → `ManageCourse.tsx` |

### The admin pages

| Wireframe area | Component |
|---|---|
| Users table | `ManageUserTable.tsx` → `ManageUserRow.tsx` |

Notice the pattern where a plural component (`MyCourseCards`) holds the list, and a singular one (`MyCourseCard`) draws one item. It keeps each file small enough to understand in one go. Kinda smart.

---

## Reusability

These are the places where one component does several jobs.

| Component | Reused by | How |
|---|---|---|
| `AreYouSure.tsx` | Deleting a course and deleting a user | Takes `message`, `onYes`, `onNo` and `saving` as props, so the wording changes but the pop-up doesn't |
| `Confirmation.tsx` | Enrolling and leaving a course (My Courses, All Courses, Course Details and the dashboard) | Shows "You have successfully…", and the message is a prop |
| `CourseForm.tsx` | New, edit and delete a course | A `mode` prop (`"new"`, `"edit"`, `"delete"`) changes the heading, the fields and the buttons |
| `UserForm.tsx` | Edit and delete a user | Same `mode` trick |
| `AuthLayout.tsx` | Login and Register | Both pages are children of one layout route |
| `DashboardLayout.tsx` | Every logged-in page | Sidebar, search and content area written once |
| `SearchBar.tsx` | Both dashboards, My Courses, All Courses, Course Details and the Course Form | One component, dropped into each page header |

### Pages own the logic, components just draw
A rule I stuck to: **pages fetch the data and decide what happens, components receive it as props and call functions they're handed.** For example, `MyCourseCard` doesn't know how to un-enrol anyone. It calls `onLeaveClick(id)`, and the page does the actual work. It makes the components easy to test, because I can hand them a fake function.

### One place for talking to the API
Every request lives in `src/api/` (`auth.ts`, `courses.ts`, `users.ts`), all through a single axios client in `client.ts`. Components never build a URL themselves. Who is logged in is kept in one `AuthContext.tsx`, so any component can ask `useAuth()` for the user, rather than passing it down through every layer.

---

## Tests

I wrote React component tests with **Vitest** and **React Testing Library**, in `src/components/tests/`:

| File | What it checks |
|---|---|
| `AreYouSure.test.tsx` | The message shows, and the Yes/No buttons call the right function |
| `CourseDetails.test.tsx` | The list of recent courses renders (wrapped in a `MemoryRouter`, because it contains links) |
| `ManageUserRow.test.tsx` | The role label, the "No email" fallback, and that **Delete is hidden on your own account** |

```bash
cd frontend
npm test
```

---

[← Back to design](design.md) · [Code validation →](validation.md)
