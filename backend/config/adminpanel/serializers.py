
from rest_framework import serializers
from .models import Course
from .models import Gallery
from .models import InstituteDetails
from .models import Enquiry
from .models import SocialLinks


class CourseSerializer(serializers.ModelSerializer):


    class Meta:
        model = Course
        fields = [
            'id',
            'title',
            'course_name',
            'short_description',
            'benefits',
            'subjects_covered',
            'duration',
            'fee',
            'image',
            'is_active',
            'created_at',
            'updated_at',
        ]


class GallerySerializer(serializers.ModelSerializer):

    class Meta:
        model = Gallery
        fields = [
            "id",
            "title",
            "description",
            "image",
            "is_active",
            "created_at",
        ]


class InstituteDetailsSerializer(serializers.ModelSerializer):

    class Meta:
        model = InstituteDetails
        fields = [
            'id',
            'institute_name',
            'tagline',
            'address',
            'phone',
            'email',
            'description',
            'established_year',
            'website',
            'google_business_url',
            'is_active',
            'updated_at',
        ]
class EnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Enquiry
        fields = [
            "id",
            "name",
            "email",
            "phone",
            "course",
            "created_at",
            "is_read",
        ]
        read_only_fields = ["id", "created_at", "is_read"]

class SocialLinksSerializer(serializers.ModelSerializer):

    class Meta:
        model = SocialLinks

        fields = [
            'id',
            'facebook_url',
            'instagram_url',
            'youtube_url',
            'linkedin_url',
            'whatsapp_url',
            'twitter_url',
            'is_active',
            'updated_at',
        ]