# Getting Started

[← Back to the backend README](../README.md)

---

## Setup

You'll need a recent Python 3. From the `backend/` folder, create a virtual environment, activate it, and install the requirements:

```bash
python -m venv venv
venv\Scripts\activate
python -m pip install -r requirements.txt
```

> **Please note:** use `python -m pip`, not just `pip`. It guarantees the packages go into the environment you activated, which fixed a `No module named 'whitenoise'` error for me.

Then, from `backend/Tobiversity/`, build the database and fill it:

```bash
python manage.py migrate
python manage.py seed_demo
python manage.py runserver
```

The API is now live at `http://127.0.0.1:8000/api/`.

The database file (`db.sqlite3`) isn't committed any more, so every fresh clone starts from `migrate`.

> **Please note:** `RegisterView` looks for a group called `"Student"`, so this group must exist in your database. `seed_demo` creates it.

---

## Accounts

There are two sets, from two stages of the project.

### My initial accounts (`data.json`)

Before the frontend, I committed a `data.json` fixture with the three groups (**Student**, **Teacher**, **Admin**), some accounts, and three courses:

| Username | Role |
|---|---|
| `Tobi` | Admin |
| `Sensei_Nathan` | Teacher |
| `Mr_Doe` | Teacher |
| `Decoy` | Student |
| `BurnerAccount` | Student |

The courses are *History of Batman.*, *Star Trek vs Star Wars* and *The twisted mind of Quentin Tarantino*.

To load them into a fresh database (after `migrate`):

```bash
python manage.py loaddata data.json
```

These are my own accounts, so their passwords aren't published. To log in, use the demo accounts below.

![Successful Login](../screenshots/login.png)

### The demo accounts (`seed_demo`)

When it came time to deploy, I needed accounts that **anyone** could log in with, and a database that could be rebuilt from nothing. So I wrote a management command, `api/management/commands/seed_demo.py`. It:

1. Creates the **Student**, **Teacher** and **Admin** groups with their permissions.
2. Creates one account per role.
3. Creates the three sample courses, but only if there aren't any yet.
4. Enrols `demo_student` in *History of Batman.*

| Username | Role |
|---|---|
| `demo_student` | Student |
| `demo_teacher` | Teacher |
| `demo_admin` | Admin |

The password is in the [root README](../../README.md). It's public on purpose. It's safe to run `seed_demo` as many times as you like, because it won't create duplicates (it just resets the demo passwords). The deployed API runs it on every start.

---

## My Setup: Three Terminals

I work with **three terminals open at all times**. It saved me a lot of confusion.

| Terminal | Where | What it does |
|---|---|---|
| **Terminal 1** | Inside VS Code | Local commands: `python manage.py test`, `makemigrations`, `migrate`, `seed_demo`, `git` |
| **Terminal 2** | External (outside VS Code) | The **backend** server only: `python manage.py runserver` |
| **Terminal 3** | A second external window | The **frontend** server only: `npm run dev` |

Both servers just sit in their own windows and stay alive, so I can run tests, migrate and commit without stopping either of them (or accidentally typing a command into a window that's running a server).

 **Terminal 1**
![VSCode Terminal for running local commands](../screenshots/vs_terminal.png)

 **Terminal 2**
![External Terminal running the development server](../screenshots/exterminal.png)

 **Terminal 3**
![External Terminal running the React App](../screenshots/exterminal2.png)

---

[Next: API →](api.md)
