from django.db import models



class Course(models.Model):

    title = models.CharField(max_length=200)

    # Full Course Name
    course_name = models.CharField(max_length=200, blank=True)

    # Tagline and Short Introduction
    short_description = models.TextField(blank=True)

    # Course Benefits
    benefits = models.TextField(blank=True)

    # Subjects Covered
    subjects_covered = models.TextField(blank=True)

    # Existing Fields
    duration = models.CharField(max_length=1000, blank=True)
    fee = models.CharField(max_length=100, blank=True)

    image = models.ImageField(
        upload_to='courses/',
        blank=True,
        null=True
    )

    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

  




    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title
        
class Gallery(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to="gallery/")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
class InstituteDetails(models.Model):

    institute_name = models.CharField(
        max_length=200,
        default="CSC Computer Education(P),Ltd."
    )

    tagline = models.CharField(
        max_length=300,
        blank=True
    )

    address = models.TextField(
        blank=True
    )

    phone = models.CharField(
        max_length=20,
        blank=True
    )

    email = models.EmailField(
        blank=True
    )

    description = models.TextField(
        blank=True
    )

    established_year = models.CharField(
        max_length=10,
        blank=True
    )

    website = models.URLField(
        blank=True
    )

    google_business_url = models.URLField(
        blank=True
    )

    is_active = models.BooleanField(
        default=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    def __str__(self):
        return self.institute_name

class Enquiry(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=15)
    course = models.CharField(max_length=200)

    created_at = models.DateTimeField(auto_now_add=True)

    is_read = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.name} - {self.course}"

class SocialLinks(models.Model):

    facebook_url = models.URLField(
        blank=True,
        null=True
    )

    instagram_url = models.URLField(
        blank=True,
        null=True
    )

    youtube_url = models.URLField(
        blank=True,
        null=True
    )

    linkedin_url = models.URLField(
        blank=True,
        null=True
    )

    whatsapp_url = models.URLField(
        blank=True,
        null=True
    )

    twitter_url = models.URLField(
        blank=True,
        null=True
    )

    is_active = models.BooleanField(
        default=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    def __str__(self):
        return "Social Links"       
# Create your models here.
