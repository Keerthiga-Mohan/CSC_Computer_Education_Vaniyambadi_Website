from django.contrib import admin

from .models import Course


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = (
        "course_code",
        "course_name",
        "course_duration",
        "course_fee",
        "status",
    )

    list_filter = ("status", "category")

    search_fields = (
        "course_code",
        "course_name",
    )
# Register your models here.
