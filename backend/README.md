# Tobiversity — Backend

The Django REST Framework API that powers **Tobiversity**. It stores the users and courses, decides who is allowed to do what, and passes legible JSON over to the React frontend. (Still not over the name... because my name is Tobi.)

**Created by Tobi Olu**

---

## Concept

The backend has one job: **know who you are, and only let you do what your role allows.**

Every request that comes in gets asked three questions:

1. *Who are you?* → Token authentication (you log in, you get a token, you send it back with every request).
2. *What's your role?* → Student, Teacher or Admin, backed by Django **groups** and **permissions**.
3. *Is this actually yours?* → Object-level checks, so a teacher can only edit **their own** courses.

---

## How It Works

1. A new user makes the request `POST /api/register/`. They always start out as a **Student**, no matter what they send.

![Successful registration](screenshots/register.png)

2. They log in at `POST /api/login/` and get back a token, their `id` and their `role`.

3. Every request after that carries the token in a header:

   ```
   Authorization: Token {{insert-token-here}}
   ```

4. The view checks the permission classes in `api/permissions.py` before it does anything:

   * **Students** can view courses, and see the courses they're enrolled in.
   * **Teachers** can view, create, edit and delete **their own** courses.
   * **Admins** can manage every course and every user.

5. Logging out (`POST /api/logout/`) deletes the token, so it can't be used again.

---

## Built With

* **Python & Django** – Models, migrations, admin and the project skeleton
* **Django REST Framework** – Serializers, class-based API views, token authentication
* **SQLite** – Database (`db.sqlite3`, created locally)
* **django-cors-headers** – Lets the React frontend call the API
* **Gunicorn & WhiteNoise** – Running and serving the API when deployed on Render
* **Postman** – Manual testing of every endpoint
* **Django's test framework** – Automated tests in `api/tests.py`
* **flake8** – Python linting

Every library is pinned in [`requirements.txt`](requirements.txt). The tutorials I learned from are credited in comments above the code they helped with.

---

## Quick Start

You'll need a recent Python 3. From the `backend/` folder:

```bash
python -m venv venv
venv\Scripts\activate          # Mac/Linux: source venv/bin/activate
python -m pip install -r requirements.txt

cd Tobiversity
python manage.py migrate
python manage.py seed_demo
python manage.py runserver
```

The API is now live at `http://127.0.0.1:8000/api/`. The full walkthrough, including the demo accounts, is in [Getting Started](docs/getting-started.md).

---

## Learn More

| Topic | What's in it |
|---|---|
| [**Getting Started**](docs/getting-started.md) | Setup, my initial accounts, the demo accounts, my server setup, environment variables |
| [**API**](docs/api.md) | Every endpoint, who can use it, and what it returns |
| [**Data Models**](docs/data-models.md) | `User`, `Course` and the two ways I connected them |
| [**Permissions**](docs/permissions.md) | Roles, the permission classes, and why you can't pick your role at signup |
| [**Testing**](docs/testing.md) | Postman, Django unit tests, and flake8, with screenshots |

---

## What I Learned

* **Models:** The same table can be reached in different ways, depending on whether the relationship is Many-to-Many (through the join table) or a Foreign Key (a column right on the model).
* **Permissions are a design problem, not a checkbox.** Group permissions say *what kind* of thing you can do; object permissions say *which* things.
* **Rewriting beats patching** when the requirements change shape.
* **Test the "no" cases.** The happy path almost always works. The bugs hide everywhere else.
* **Postman and unit tests are different tools.** One is for exploring; the other is for never having to explore the same thing twice.
* **Terminals:** keeping each job in its own terminal made everything smoother.

---

Godspeed User.
