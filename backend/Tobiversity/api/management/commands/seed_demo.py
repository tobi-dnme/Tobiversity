from django.contrib.auth.models import Group, Permission
from django.core.management.base import BaseCommand

from api.models import Course, User

DEMO_PASSWORD = "Tobiversity-Demo-1"

COURSE_PERMISSIONS = ["add_course", "change_course", "delete_course", "view_course"]
USER_PERMISSIONS = ["add_user", "change_user", "delete_user", "view_user"]


class Command(BaseCommand):
    help = "Creates the groups, demo accounts and sample courses."

    def handle(self, *args, **options):
        student_group = self.make_group("Student", ["view_course"])
        teacher_group = self.make_group("Teacher", COURSE_PERMISSIONS)
        admin_group = self.make_group("Admin", COURSE_PERMISSIONS + USER_PERMISSIONS)

        student = self.make_user("demo_student", User.STUDENT, student_group)
        teacher = self.make_user("demo_teacher", User.TEACHER, teacher_group)
        self.make_user("demo_admin", User.ADMIN, admin_group)

        self.make_courses(teacher, student)
        self.stdout.write(self.style.SUCCESS("Demo data is ready."))

    def make_group(self, name, codenames):
        group, created = Group.objects.get_or_create(name=name)
        permissions = Permission.objects.filter(
            content_type__app_label="api", codename__in=codenames
        )
        group.permissions.set(permissions)
        return group

    def make_user(self, username, role, group):
        user = User.objects.filter(username=username).first()
        if user is None:
            user = User(username=username)
        user.role = role
        user.set_password(DEMO_PASSWORD)
        user.save()
        user.groups.set([group])
        return user

    def make_courses(self, teacher, student):
        if Course.objects.exists():
            return

        titles_and_descriptions = [
            ("History of Batman.", "This teaches the history of the caped crusader and his loyal butler, Alfred."),
            ("Star Trek vs Star Wars", "The age old argument over which is better. The answer is Dune."),
            ("The twisted mind of Quentin Tarantino", "Is Jackie Brown his best work? No, not even close."),
        ]

        for title, description in titles_and_descriptions:
            course = Course.objects.create(title=title, description=description, teacher=teacher)
            if title == "History of Batman.":
                student.courses.add(course)
