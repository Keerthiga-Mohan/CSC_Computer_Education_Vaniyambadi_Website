from django.db import models


class Course(models.Model):
    course_code = models.CharField(max_length=20, unique=True)
    course_name = models.CharField(max_length=200)
    category = models.CharField(max_length=100, blank=True)
    short_description = models.TextField(blank=True)
    full_description = models.TextField(blank=True)
    eligibility = models.TextField(blank=True)
    prerequisites = models.TextField(blank=True)
    syllabus = models.TextField(blank=True)
    projects = models.TextField(blank=True)
    course_duration = models.CharField(max_length=100, blank=True)
    course_fee = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        null=True,
        blank=True
    )
    course_image = models.ImageField(
        upload_to="courses/",
        null=True,
        blank=True
    )
    status = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.course_code} - {self.course_name}"