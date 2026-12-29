# Tobiversity

A full-stack Learning Management System (LMS) designed to connect students, teachers, and admins in a simple, streamlined educational ecosystem. (Get it? Because my name is Tobi!)

**Created by Tobi Olu**

## Live

| | Link |
|---|---|
| **Website** | https://tobi-dnme.github.io/Tobiversity/ |
| **API** | https://tobiversity-api.onrender.com/api/ |

> **Please note:** the API runs on a free host that falls asleep when nobody's using it, so the **first login might take a minute**.

---

## Concept

**Tobiversity** bridges the gap between course content and classroom management.

Instead of dealing with the hassle of multiple platforms, users can get a role-based experience built specifically for their needs:

> ### **Your Role Determines Your Dashboard**

The application automatically identifies who you are upon login, and models the interface to match your exact responsibilities, keeping your workspace focused.

---

## Try It: Demo Accounts

You don't need to register to see every role. Log in with any of these on the live site:

| Username | Role | What to try |
|---|---|---|
| `demo_student` | Student | Browse courses, enrol, leave a course |
| `demo_teacher` | Teacher | Create, edit and delete a course |
| `demo_admin` | Admin | Manage users, change a role, edit enrolments |

**Password for all three:** `Tobiversity-Demo-1`

This password is public on purpose: these accounts exist so anyone can look around, and they hold no real data. You can also register your own account, but it will always be a Student.

---

## How It Works

1. You begin on a secure page where you register or log in to Tobiversity.

2. The application checks your assigned role (**Student**, **Teacher**, or **Admin**).

3. Each dashboard gives you unique actions based on that role:

   * **Students** can browse available courses, enrol, and access a list of courses they are enrolled in.
   * **Teachers** can create and manage courses.
   * **Admins** can create and manage courses, as well as manage users.

4. Navigating through courses:

   * View course lists through a logic-driven, multi-page layout.
   * Read descriptions and track learning.

---

## Features

* **Role-Based Access Control**
  Dynamically locks and unlocks features based on whether you are a student, teacher, or administrator.

* **RESTful Communication**
  A swift Django REST Framework backend securely serves structured JSON data directly to our reactive React frontend.

* **Responsive Design**
  Adapts smoothly to mobile devices and desktop monitors alike.

* **Accessible by Design**
  Checked with HTML and CSS validators, ESLint and Lighthouse, and every page I tested passes all of Lighthouse's accessibility audits.

* **Relational Database Integrity**
  Built on a structured SQL database mapping users tightly to their enrolled courses.

### Screenshots

**Login**: one page for everyone, with the role decided after you sign in.

![Login page](docs/screenshots/login.png)

**Student Dashboard**: your running courses, the newest additions, and a quick count of what you're enrolled in.

![Student dashboard](docs/screenshots/student-dashboard.png)

**All Courses**: browse everything, filter by enrolled or not, and enrol or leave in one click.

![All Courses](docs/screenshots/all-courses.png)

**Course Details**: the full description, and for teachers and admins, the Edit and Delete controls.

![Course details](docs/screenshots/course-details.png)

**New Course**: teachers and admins create courses here. The same form also handles editing and deleting.

![New Course form](docs/screenshots/new-course.png)

**Manage Users** (admin): every account, filterable by role.

![Manage Users](docs/screenshots/manage-users.png)

**Edit User** (admin): change a user's details, role and enrolled courses, or delete them.

![Edit User form](docs/screenshots/edit-user.png)

**On a phone**: below 900px the sidebar becomes a hamburger menu.

![All Courses on a mobile screen](docs/screenshots/mobile-all-courses.png)

---

## Project Structure

```
Tobiversity/
├── backend/             # Django REST Framework API
│   ├── docs/            # getting-started, api, data-models, permissions, testing
│   ├── screenshots/
│   ├── requirements.txt
│   └── Tobiversity/     # manage.py, settings, and the api app
├── frontend/            # React + TypeScript (Vite) app
│   ├── docs/            # design, components, validation
│   └── src/
└── .github/workflows/   # builds and deploys the frontend
```

| Part | Start here | Topic files |
|---|---|---|
| **Backend** | [backend/README.md](backend/README.md) | [Getting Started](backend/docs/getting-started.md) · [API](backend/docs/api.md) · [Data Models](backend/docs/data-models.md) · [Permissions](backend/docs/permissions.md) · [Testing](backend/docs/testing.md) |
| **Frontend** | [frontend/README.md](frontend/README.md) | [Design & wireframes](frontend/docs/design.md) · [Components](frontend/docs/components.md) · [Validation & Lighthouse](frontend/docs/validation.md) |

---

## Running It Locally

You'll need Python 3 and Node.js 20 or later. The short version, with each server in its own terminal:

```bash
# Terminal 1: the API (from backend/)
python -m venv venv
venv\Scripts\activate
python -m pip install -r requirements.txt
cd Tobiversity
python manage.py migrate
python manage.py seed_demo
python manage.py runserver
```

```bash
# Terminal 2: the website (from frontend/)
npm install
npm run dev
```

Open `http://localhost:5173/` and log in with a demo account. The full steps are in the [backend](backend/docs/getting-started.md) and [frontend](frontend/README.md) guides.

### Running the tests

| Part | Command | Where |
|---|---|---|
| Backend (Django) | `python manage.py test` | `backend/Tobiversity/` |
| Frontend (React) | `npm test` | `frontend/` |

---

## Deployment

The two halves are deployed separately, and both match what you get locally.

| Part | Host | How it deploys |
|---|---|---|
| **Frontend** | GitHub Pages | A GitHub Actions workflow (`.github/workflows/deploy.yml`) builds the app and publishes it every time I push to `main` |
| **Backend** | Render (free web service) | Render redeploys from `main` whenever I push |


### Frontend (GitHub Pages)

* The build runs `npm run build` inside `frontend/`, and the result is published by the workflow.
* `vite.config.ts` sets `base: '/Tobiversity/'`, and the router uses the same base, because the site lives in a sub-folder rather than at the root of a domain.

### Backend (Render)

| Setting | Value |
|---|---|
| Root Directory | `backend` |
| Build command | `pip install -r requirements.txt && cd Tobiversity && python manage.py collectstatic --no-input` |
| Start command | `cd Tobiversity && python manage.py migrate && python manage.py seed_demo && python -m gunicorn Tobiversity.wsgi:application` |
| Instance type | Free |

Environment variables (names only; the values aren't in this repo):

| Variable | Purpose |
|---|---|
| `PYTHON_VERSION` | The Python version Render builds with |
| `SECRET_KEY` | Django's secret key (generated on Render) |
| `DEBUG` | Set to `False` in production |
| `FRONTEND_URL` | The website's address, so the browser allows it to call the API (CORS) |

Render also sets `RENDER_EXTERNAL_HOSTNAME` itself, which the settings read to build `ALLOWED_HOSTS`. WhiteNoise serves the API's static files, and Gunicorn runs the app.

I tested the deployed version the same way as the local one: register, log in as each role and use each role's main pages, then ran Lighthouse on the live pages (see [Validation](frontend/docs/validation.md)).

### Good to know about the live site

I used Render's free tier, which comes with trade-offs:

* **The live data resets.** The live database is SQLite on Render's temporary disk, so anything added on the live site (new users, new courses, enrolments) disappears whenever the service restarts, redeploys, or falls asleep. The start command runs `migrate` and `seed_demo` every time, so the three demo accounts and sample courses always come back.
* **The first request is slow.** After about 15 minutes with no visitors the service sleeps, and the next request wakes it, which takes around a minute. If login seems stuck, give it a moment.
* **You may need to log in again.** Because the database resets, an old login token can stop working. If the site starts behaving strangely after a break, log out and back in.
* **Why SQLite?** Render's free Postgres database expires after 30 days, so the project stays on SQLite.
* **GitHub Pages and direct links.** Opening a deep link such as `/login` directly returns an HTTP 404 *status*, though the page still loads. Starting from the home page avoids it.

---

## Accessibility & Validation

| Check | Tool | Result |
|---|---|---|
| HTML | [ValidateHTML](https://validatehtml.com/) | 0 errors on the pages tested |
| CSS | [ValidateHTML CSS Validator](https://validatehtml.com/css-validator) | 1 error found and fixed |
| JavaScript / TypeScript | ESLint | 12 errors found and fixed |
| Python | flake8 | Style issues found and fixed |
| Accessibility | Lighthouse | Every page tested passes all its audits |

The W3C validators were offline when I ran these, which is why I used ValidateHTML. The errors, the fixes, and the before and after screenshots are in [Validation](frontend/docs/validation.md) and the [backend testing notes](backend/docs/testing.md#3-python-validation-flake8).

---

## Built With

* **Python & Django** – Backend architecture and API creation
* **Django REST Framework** – Serializers, permissions and token authentication
* **SQLite** – Relational database storage and local configuration
* **JavaScript, TypeScript & React** – Stateful frontend rendering and interactive UI
* **Vite & React Router** – Build tool and multi-page navigation
* **HTML & CSS** – Modular semantics and accessible layout design
* **Render & GitHub Pages** – Hosting for the API and the website

---

## Libraries & Sources

Every library is listed with what it's used for, in [`backend/requirements.txt`](backend/requirements.txt) and the [frontend library table](frontend/README.md#libraries--sources). The tutorials and articles I learned from are credited in comments next to the code they helped with, and listed in the [frontend README](frontend/README.md#tutorials--articles).

Other tools: [Figma](https://www.figma.com/) (wireframes), [Postman](https://www.postman.com/) (API testing), [BeeKeeper Studio](https://www.beekeeperstudio.io/) (browsing the database), [Lighthouse](https://developer.chrome.com/docs/lighthouse), [ValidateHTML](https://validatehtml.com/), and flake8.

I used AI assistants; GitHub Copilot in my editor for code suggestions and some fixes, as noted where it applies, as well as ChatGPT for my README structures. I typed the code myself and can explain each part.

---

## Future Improvements

* Make the student profile section real: the calendar and To-Do list are static for now.
* Make the search bar filter courses. At the moment it only takes you to All Courses, whatever you type.
* Add an image field to the `Course` model, so each course gets its own picture.
* Build the Notifications, Downloads and Settings pages. They're display-only for now.
* Move to a host with a persistent database, so live data survives restarts.

The full list is in the [frontend README](frontend/README.md#future-improvements).

---

Godspeed User.
