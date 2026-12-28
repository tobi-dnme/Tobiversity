# The Data Models

[← Back to the backend README](../README.md)

Two models, and I deliberately connected them in **two different ways** so I'd understand both.

## `User` - `courses` is a Many-to-Many

```python
class User(AbstractUser):
    ...
    courses = models.ManyToManyField(
        Course,
        blank=True
    )
    ...
```

A student can be enrolled in many courses, and a course can have many students. Django handles this by quietly creating a **joiner table** in the database.

`User` extends `AbstractUser`, so I kept everything Django gives you for free (username, hashed password, groups, permissions) and added a `role` field with `student` / `teacher` / `admin` choices. `AUTH_USER_MODEL = 'api.User'` in `settings.py` tells Django to use it.

## `Course` - `teacher` is a Foreign Key

```python
class Course(models.Model):
    ...
    teacher = models.ForeignKey(
        'User',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='taught_courses'
    )
    ...
```

A course has **one** teacher, but a teacher can have many courses. That's a one-to-many relationship, so it's a Foreign Key, which gives `Course` a real `teacher_id` column in the database.

`on_delete=models.SET_NULL` means that if a teacher account is deleted, their courses **don't disappear**. They just become teacher-less and admins can reassign them whenever.

## Two ways of reaching the data

Because the relationships are different, the views reach for the data differently too. Both live at the bottom of `views.py`:

```python
class StudentCourseView(APIView): # Using a ManyToMany relationship
    def get(self, request, id):
        joiner = User.courses.through.objects.filter(user_id=id)
        course_ids = joiner.values_list('course_id', flat=True)
        courses = Course.objects.filter(id__in=course_ids)
```

```python
class TeacherCourseView(APIView): # Using a ForeignKey relationship
    def get(self, request, id):
        courses = Course.objects.filter(teacher_id=id)
```

* **Many-to-Many** goes through the join table (`User.courses.through`), pulls out the `course_id` values, then fetches those courses.
* **Foreign Key** is one line, because the `teacher_id` column sits right on the `Course` table.

---

[← API](api.md) · [Next: Permissions →](permissions.md)
