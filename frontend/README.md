# Tobiversity — Frontend

The React app that people actually see when they use **Tobiversity**. It logs you in, works out who you are, and shows you a dashboard that fits your role, all by talking to the Django API. (Yes, the name again. Still because my name is Tobi.)

**Created by Tobi Olu**

**Live site:** https://tobi-dnme.github.io/Tobiversity/

---

## Concept

The frontend has one job: **show each person only what their role lets them do, and make it feel like one product.**

It started on paper, not in code. Before any React, I designed nine screens in Figma, and every component in the app can be traced back to a box on one of those wireframes.

![Student dashboard wireframe](src/assets/wireframes/01-student-dashboard.svg)

The full set, and the decisions behind it, are in [**Design**](docs/design.md).

---

## How It Works

1. You land on the **Login** page (or **Register**, which always creates a Student).
2. After login, the API returns your **token** and **role**, and the app keeps them in an `AuthContext`.
3. `ProtectedRoute` checks that context before showing any page inside the dashboard. If you're not logged in, you're sent back to Login.
4. `DashboardLayout` wraps every logged-in page with the sidebar, and the sidebar shows links for **your** role:

   * **Students** browse courses, enrol, and see the ones they're enrolled in.
   * **Teachers** create, edit and delete courses.
   * **Admins** manage courses, and also manage users: edit their details, role and enrolments, or delete them.

5. Every request after that carries your token, using one shared axios client in `src/api/client.ts`.

---

## Built With

* **React 19 & TypeScript** – Components, props and typed API data
* **Vite** – Dev server and build tool
* **React Router** – Multi-page navigation and protected routes
* **Axios** – Talking to the Django REST API
* **Plain CSS** – One stylesheet per component or page, with media queries for mobile
* **Vitest & React Testing Library** – Component tests
* **ESLint** – Code linting (`npm run lint`)
* **GitHub Actions & GitHub Pages** – Building and hosting the site

Tutorials and articles I learned from are credited in [Libraries & Sources](#libraries--sources).

---

## Getting Started

With **Node.js 20 or later** and the backend running.

```bash
# from the frontend/ folder

npm install
```

Create a file called `.env` in the `frontend/` folder, and point it at your API:

```
VITE_API_URL=http://127.0.0.1:8000/api
```

Then start the dev server:

```bash
npm run dev
```

The app is now live at `http://localhost:5173/`.


### Trying each role: the seeding command

A role-based app is only worth looking at if you can *be* each role. But my database file is no longer committed, and the live site starts empty every time it restarts, so I needed a way to create the same accounts on demand. That's what the **`seed_demo`** command is for. It lives in the backend (`backend/Tobiversity/api/management/commands/seed_demo.py`), and does four things:

1. Creates the **Student**, **Teacher** and **Admin** groups with their permissions.
2. Creates one account per role.
3. Creates the three sample courses, but only if there aren't any courses yet.
4. Enrols `demo_student` in the first course, so My Courses isn't empty.

| Username | Role | What to try |
|---|---|---|
| `demo_student` | Student | Browse, enrol, leave a course |
| `demo_teacher` | Teacher | Create, edit and delete a course |
| `demo_admin` | Admin | Manage users and their roles |

The password for all three is in the [root README](../README.md). It's public on purpose, since these accounts only exist so people can look around.

Locally, you run it once after `migrate`:

```bash
# from backend/Tobiversity/
python manage.py migrate
python manage.py seed_demo
```

It's safe to run again, because it won't duplicate anything. The deployed backend runs it every time it starts, which is why the demo accounts are always there.

---

## Learn More

| Topic | What's in it |
|---|---|
| [**Design**](docs/design.md) | The wireframes, the palette, and the decisions I made along the way |
| [**Components**](docs/components.md) | How wireframes became components, what's reused, and the tests |
| [**Validation**](docs/validation.md) | HTML, CSS and ESLint results, and the Lighthouse accessibility reports, before and after |

---

## Testing

```bash
npm test
```

Three test files in `src/components/tests/` cover the confirmation pop-up, the course list, and the Manage Users row. Details are in [Components](docs/components.md#tests).

---

## Building It Up: My Process

* **Wireframes first.** I drew the screens, then listed the components, then wrote the code.
* **`Header.tsx` was my warm-up.** A tiny component just to practise passing props from `App.tsx`.
* **`PlaceHolder.tsx`** was the "not built yet" page for screens I hadn't reached. Later I made the extras display-only instead, so nothing uses it now.
* **The search bar was a bonus.** It wasn't in the brief, but it looked good, so I built it. It only does one thing for now (see below).
* **Mobile came last.** I built desktop first, then added responsiveness after most of the code was done, when my mentor noticed it was missing. Every stylesheet ends with a `/* Media queries */` section.
* **The validators were my second pair of eyes.** They found things I'd never have spotted by looking at the page.

---

## Future Improvements

Some things are deliberately unfinished, and I'd rather be upfront about them:

* **The student profile section is static.** The calendar is an image and the To-Do list is a fixed set of items. Neither is connected to anything real yet.
* **The search bar only links to All Courses.** It passes what you typed in the address (`/courses?search=...`), but All Courses doesn't read it yet, so *whatever you search, you end up on All Courses.*
* **Courses have no images.** Every course card uses the same placeholder picture. The next step is an image field on the `Course` model in the backend, so each course can have its own picture on the dashboard and course pages.
* **Notifications, Downloads and Settings are display-only.** They're in the layout, but unclickable.
* **"Recently Added" is judged by ID,** since courses don't store a date I can sort on yet.

---

## Libraries & Sources

### Libraries

| Library | Used for |
|---|---|
| [React](https://react.dev/) & [React DOM](https://react.dev/) | The UI |
| [TypeScript](https://www.typescriptlang.org/) | Types for props and API data |
| [Vite](https://vite.dev/) | Dev server and build |
| [React Router](https://reactrouter.com/) | Pages, protected routes, links |
| [Axios](https://axios-http.com/) | API requests |
| [Vitest](https://vitest.dev/) | Test runner |
| [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) & [user-event](https://testing-library.com/docs/user-event/intro) | Testing components the way a user sees them |
| [jsdom](https://github.com/jsdom/jsdom) | A fake browser for the tests |
| [ESLint](https://eslint.org/) | Linting |
| [ValidateHTML](https://validatehtml.com/) | HTML and CSS validation (the W3C validators were offline) |
| [Lighthouse](https://developer.chrome.com/docs/lighthouse) | Accessibility audits |

### Tutorials & articles

Credited in the code, next to the lines they inspired:

* LogRocket: *How to use React Router v7 in React apps*, *Guide to React Router Navigation* (Aman Mittal), and *Axios POST requests: Handling errors, authentication, and best practices*
* Medium: *Creating Protected Routes With React Router V6* (Dennis Ivy)
* Medium: *How to handle authentication and authorization in React JS* (SecretDev)
* Medium: *Mastering Axios in React: The Easiest Guide You'll Ever Need* (Snehasishdaszy)
* Medium: *Intro to Typescript. Interface, type and enum.* (Andrii Drozdov)
* Medium: *How to Sort an Object Array by Date in JavaScript* (Tari Ibaba)
* Medium: *How to test React Router components* (Danijel Maksimovic)
* Ultimate Courses: *Navigate to a URL with Query Strings (Search Params) in React Router* (Todd Motto)
* JavaScript-World: *React.js Lists and Keys: From Basics to Advanced*
* Rifky Alfarez: *How to Integrate Axios and React Query for Data Fetching*

### AI assistance

I relied on GitHub Copilot from time to time in my editor for some predictive code suggestions and fixes, while I was writing my code. I can however verify this is my code, and I can explain each part.

---

## What I Learned

* **Wireframes pay for themselves.** Knowing the screens up front made the components obvious.
* **Props are the whole game.** Once I could pass a value and a function down, React stopped feeling like magic.
* **Let the page do the thinking.** Pages fetch and decide; components display and call what they're given.
* **Validators are patient teachers.** A one-line error message sent me off to learn something I'd have missed otherwise.
* **Accessibility is mostly small things done consistently:** a label here, a heading level there.
* **Mobile is much easier if every file has its media queries in the same place.**

---

Godspeed User.
