
from rest_framework import viewsets, generics
from rest_framework.permissions import IsAdminUser
from .models import Course, Gallery, InstituteDetails, Enquiry
from .serializers import (CourseSerializer,GallerySerializer,InstituteDetailsSerializer,EnquirySerializer)




class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    permission_classes = [IsAdminUser]


class GalleryListCreateAPIView(generics.ListCreateAPIView):
    queryset = Gallery.objects.all().order_by("-created_at")
    serializer_class = GallerySerializer


class GalleryDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Gallery.objects.all()
    serializer_class = GallerySerializer


class InstituteDetailsAPIView(generics.ListCreateAPIView):
    serializer_class = InstituteDetailsSerializer

    def get_queryset(self):
        return InstituteDetails.objects.filter(
            is_active=True
        ).order_by('-id')[:1]

class InstituteDetailsDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = InstituteDetails.objects.all()
    serializer_class = InstituteDetailsSerializer

class EnquiryViewSet(viewsets.ModelViewSet):
    queryset = Enquiry.objects.all().order_by("-created_at")
    serializer_class = EnquirySerializer