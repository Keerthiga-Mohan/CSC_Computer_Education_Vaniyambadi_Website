
from rest_framework import serializers
from .models import Course
from .models import Gallery
from .models import InstituteDetails
from .models import Enquiry
from .models import SocialLinks
from PIL import Image, UnidentifiedImageError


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

    MAX_IMAGE_SIZE = 5 * 1024 * 1024

    def validate_image(self, image):

        # File size validation
        if image.size > self.MAX_IMAGE_SIZE:
            raise serializers.ValidationError(
                "Image size must not exceed 5 MB."
            )

        # Actual image validation
        try:
            with Image.open(image) as img:

                if img.format not in ["JPEG", "PNG", "WEBP"]:
                    raise serializers.ValidationError(
                        "Only JPEG, PNG and WebP images are allowed."
                    )

                img.verify()

        except (UnidentifiedImageError, OSError, ValueError):
            raise serializers.ValidationError(
                "Invalid or corrupted image file."
            )

        finally:
            image.seek(0)

        return image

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