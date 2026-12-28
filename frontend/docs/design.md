# Tobiversity — Frontend Design

Where the frontend started: **before I wrote any React, I drew it.**

[← Back to the frontend README](../README.md)

---

## The Wireframes

I designed nine screens in Figma, working from what the backend could actually do (the roles, the endpoints, and the two models). The brief says each role gets its own dashboard, so that's where I began.

### Student

| Student Dashboard | My Courses |
|---|---|
| ![Student dashboard wireframe](../src/assets/wireframes/01-student-dashboard.svg) | ![My Courses wireframe](../src/assets/wireframes/03-student-my-courses.svg) |

### Teacher

![Teacher dashboard wireframe](../src/assets/wireframes/02-teacher-dashboard.svg)

### Shared pages

| All Courses | Course Detail |
|---|---|
| ![All Courses wireframe](../src/assets/wireframes/04-all-courses.svg) | ![Course Detail wireframe](../src/assets/wireframes/05-course-detail.svg) |

### Teacher & Admin

| Course Form | Manage Users (Admin) |
|---|---|
| ![Course form wireframe](../src/assets/wireframes/06-course-form-teacher-admin.svg) | ![Manage Users wireframe](../src/assets/wireframes/07-admin-manage-users.svg) |

### Logged out

| Login | Register |
|---|---|
| ![Login wireframe](../src/assets/wireframes/08-login.svg) | ![Register wireframe](../src/assets/wireframes/09-register.svg) |

---

## Design Decisions

### One layout, three sidebars
Every logged-in page shares the same frame: a dark sidebar on the left and the page on the right. The sidebar changes with your role, so the interface only ever shows you what you're allowed to do.

| Role | Sidebar links |
|---|---|
| **Student** | Dashboard, My Courses, All Courses |
| **Teacher** | Dashboard, My Courses, New Course, All Courses |
| **Admin** | Manage Users, All Courses, New Course |

### A limited palette
I kept to a small palette: a deep maroon (`#300000`), a brighter red for accents (`#a70101`), white, and greys. I picked it because white text on the maroon has a contrast ratio of about 18.7:1, and the accent red against white is about 7.9:1. Both are well above the 4.5:1 that WCAG asks for. Lighthouse's contrast check passed on every page I tested.

### Features that aren't in the brief are display-only
My wireframes include Notifications, Downloads, Settings, a To-Do list and a Calendar. None of them were in the brief, but they made the dashboards feel like a real product. Rather than build half-working pages, I decided they'd be **display-only**: they appear in the layout but are unclickable and don't lead anywhere. Students get Notifications, Downloads and Settings. Teachers get Notifications and Settings. Admins only get Settings.

### Changes I made to the wireframes while building
* **Manage Users has no "Courses" column.** A count on its own wasn't useful. Instead, the Edit User form has a **Courses dropdown** where an admin ticks the courses a user is enrolled in.
* **Edit User has a Delete section at the bottom**, using the same confirmation pop-up I'd already built for courses.
* **The search bar** was never in the brief, but it looked good in the header, so I built it anyway. It's honest about its limits: whatever you type, it only takes you to **All Courses**.
* **The Course Form is one form with three modes** (new, edit and delete), instead of three separate pages.

### Responsive, added afterwards
I built for desktop first, and added mobile once most of the code was done, after my mentor pointed out it was missing. Each stylesheet got a `/* Media queries */` section at the bottom with the rules for smaller screens, and the same two breakpoints almost everywhere:

| Breakpoint | What changes |
|---|---|
| `900px` | The sidebar turns into a top bar with a hamburger menu; two-column layouts stack |
| `600px` | Card grids drop to a single column, page headers stack, filter buttons wrap |

Putting the rules at the bottom of each file meant I never had to touch the desktop styling, and every file follows the same pattern.

### Accessible by default
Form labels are linked to their inputs, each page has a single `<main>` landmark, both navigation areas have names, and buttons that aren't meant to submit have `type="button"`. Most of these came out of the validators and Lighthouse; the full story is in [validation.md](validation.md).

---

[Next: How the wireframes became components →](components.md)
