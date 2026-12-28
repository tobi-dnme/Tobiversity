# API Endpoints

[← Back to the backend README](../README.md)

Everything lives under `/api/`. Every request except `register` and `login` needs the header `Authorization: Token <your token>`.

| Method | Endpoint | Who | What it does |
|---|---|---|---|
| `POST` | `/api/register/` | Anyone | Create a **Student** account |
| `POST` | `/api/login/` | Anyone | Returns `token`, `id`, `role` |
| `POST` | `/api/logout/` | Logged in | Deletes your token |
| `GET` | `/api/courses/` | Student, Teacher, Admin | List all courses |
| `GET` | `/api/courses/<pk>/` | Student, Teacher, Admin | One course |
| `POST` | `/api/courses/` | Teacher, Admin | Create a course (teachers become its owner automatically) |
| `PATCH` | `/api/courses/<pk>/` | Owner teacher, Admin | Edit a course |
| `DELETE` | `/api/courses/<pk>/` | Owner teacher, Admin | Delete a course |
| `GET` | `/api/users/` | Admin | List users |
| `GET` / `PATCH` | `/api/users/<pk>/` | Admin, or yourself | View / edit a profile (non-admins can't change protected fields) |
| `POST` / `DELETE` | `/api/users/` · `/api/users/<pk>/` | Admin | Create / delete users |
| `GET` | `/api/users/<id>/courses/` | Yourself, or Admin | The courses a user is enrolled in (Many-to-Many) |
| `GET` | `/api/teachers/<id>/courses/` | Logged in | The courses a teacher teaches (Foreign Key) |

## Good to know

* **Enrolling and leaving** is a `PATCH` to `/api/users/<id>/` with `{"courses": [1, 2]}`. The list **replaces** the old one, so the frontend sends the whole list every time.
* **Changing a role** takes two fields, because permissions come from Django *groups*, not the `role` column: the frontend sends `role` **and** `groups` together.
* **Never send `password` in a `PATCH`.** The serializer would store it as plain text instead of hashing it.
* A successful `DELETE` returns `204` with no body.

---

[← Getting Started](getting-started.md) · [Next: Data Models →](data-models.md)
