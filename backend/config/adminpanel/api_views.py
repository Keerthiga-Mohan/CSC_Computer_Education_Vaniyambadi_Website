
from rest_framework import viewsets, generics
from rest_framework.permissions import IsAdminUser, AllowAny
from .models import Course, Gallery, InstituteDetails, Enquiry
from .serializers import (CourseSerializer,GallerySerializer,InstituteDetailsSerializer,EnquirySerializer)
from rest_framework.throttling import AnonRateThrottle




class CourseViewSet(viewsets.ModelViewSet):
    serializer_class = CourseSerializer

    def get_queryset(self):
        queryset = Course.objects.all()

        if self.request.user.is_staff:
            return queryset

        return queryset.filter(is_active=True)

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [AllowAny()]

        return [IsAdminUser()]




class GalleryListCreateAPIView(generics.ListCreateAPIView):
    serializer_class = GallerySerializer

    def get_queryset(self):

        queryset = Gallery.objects.all().order_by("-created_at")

        if self.request.user.is_staff:
            return queryset

        return queryset.filter(is_active=True)

    def get_permissions(self):
        if self.request.method == "GET":
            return [AllowAny()]
        return [IsAdminUser()]


class GalleryDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = GallerySerializer

    def get_queryset(self):
        queryset = Gallery.objects.all()

        if self.request.user.is_staff:
            return queryset

        return queryset.filter(is_active=True)

    def get_permissions(self):
        if self.request.method == "GET":
            return [AllowAny()]
        return [IsAdminUser()]



class InstituteDetailsAPIView(generics.ListCreateAPIView):
    serializer_class = InstituteDetailsSerializer

    def get_queryset(self):
        return InstituteDetails.objects.filter(
            is_active=True
        ).order_by('-id')[:1]

    def get_permissions(self):
        if self.request.method == "GET":
            return [AllowAny()]
        return [IsAdminUser()]


class InstituteDetailsDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = InstituteDetails.objects.all()
    serializer_class = InstituteDetailsSerializer

    def get_permissions(self):
        if self.request.method == "GET":
            return [AllowAny()]
        return [IsAdminUser()]

class EnquiryAnonRateThrottle(AnonRateThrottle):
    scope = "enquiry"

    def get_rate(self):
        return "5/hour"

class EnquiryViewSet(viewsets.ModelViewSet):
    queryset = Enquiry.objects.all().order_by("-created_at")
    serializer_class = EnquirySerializer
    def get_throttles(self):
        if self.request.method == "POST" and not self.request.user.is_authenticated:
            return [EnquiryAnonRateThrottle()]

        return []

    def get_permissions(self):
        if self.request.method == "POST":
            return [AllowAny()]

        return [IsAdminUser()]