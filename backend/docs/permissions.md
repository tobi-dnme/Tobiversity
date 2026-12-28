# Roles & Permissions

[← Back to the backend README](../README.md)

This was easily the part that took the longest, and where I learned the most.

## How roles are built

Roles are Django **groups**, each with a set of model permissions:

| Group | Course permissions | User permissions |
|---|---|---|
| **Student** | `view_course` | — |
| **Teacher** | `view`, `add`, `change`, `delete` | — |
| **Admin** | `view`, `add`, `change`, `delete` | `view`, `add`, `change`, `delete` |

> **Please note:** permissions come from a user's **group**, not from the `role` field. The `role` field is what the frontend reads to pick a dashboard, so when an admin changes someone's role, their group has to change too.

The custom permission classes in `api/permissions.py` turn those into actual rules:

| Class | Used by | What it does |
|---|---|---|
| `CoursePermission` | `CourseView` | Maps each HTTP method to a Django permission (`GET` → `api.view_course`, `POST` → `api.add_course`, and so on). Then, for `PATCH`/`DELETE`, checks the teacher actually owns that course. |
| `UserPermission` | `UserView` | Admins can do everything. A normal user can view and edit **only their own** profile, and can't touch protected fields (`role`, `is_staff`, `is_superuser`, `is_active`, `groups`, `user_permissions`). |
| `IsSelfOrAdmin` | `StudentCourseView` | You can see your own enrolled courses; admins can see anyone's. |

## Rewriting the classes (more than once)

My first permission classes were simple, and they worked for the easy cases. As soon as the real requirements showed up (teachers owning their own courses, users editing only themselves, admins overriding everything), I realised patching them wasn't going to cut it. I **rewrote the classes entirely** rather than adding more `if` statements.

The end result is a clear sharing of responsibility:

* `has_permission` answers *"are you allowed to do this kind of thing at all?"*
* `has_object_permission` answers *"are you allowed to do it to **this** specific thing?"*

```python
def has_object_permission(self, request, view, obj):

    if request.method in SAFE_METHODS:
        return True

    if request.user.has_perm("api.change_user"):
        return True

    if "teacher" in request.data:
        return False

    return obj.teacher_id == request.user.pk
```

Reading that top to bottom: anyone can read; admins (the only group with `change_user`) can do anything; a teacher can't reassign a course to someone else by sneaking a `teacher` field into the request; and otherwise you have to be the course's teacher.

## Why you can't pick your role at signup

Early on it's tempting to let the signup form send `"role": "admin"`... bad idea. I did that initially, before realising it's only useful to test code.

```python
class RegisterView(APIView):
    def post(self, request):
        serializer = UserSerializer(data=request.data, partial=True)

        if serializer.is_valid():
            user = serializer.save(role=User.STUDENT)
            student_group = Group.objects.get(name="Student")
            user.groups.add(student_group)
```

Whatever the client sends, `serializer.save(role=User.STUDENT)` overrides it, and the new user is added to the **Student** group. Also, `UserSerializer.create()` only passes `username`, `email`, `password` and `role` on to `create_user()`, so things like `is_superuser` in the request body are simply ignored.

I **kept `role` in the serializers** on purpose, though. The frontend needs to *read* it (login returns it, and `GET /api/users/<id>/` includes it) so the right dashboard can be shown. And admins creating users through `POST /api/users/` can still set it. So the field is still there, you just can't self-assign it.

---

[← Data Models](data-models.md) · [Next: Testing →](testing.md)
