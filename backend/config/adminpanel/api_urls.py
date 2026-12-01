from rest_framework.routers import DefaultRouter
from .api_views import CourseViewSet, EnquiryViewSet
from django.urls import path
from .api_views import (GalleryListCreateAPIView,GalleryDetailAPIView,InstituteDetailsAPIView,InstituteDetailsDetailAPIView)
from . import views
router = DefaultRouter()

router.register(
    'courses',
    CourseViewSet,
    basename='course'
)
router.register(
    'enquiries',
    EnquiryViewSet,
    basename='enquiry'
)

urlpatterns = router.urls

urlpatterns += [
    path(
        "gallery/",
        GalleryListCreateAPIView.as_view(),
        name="gallery-list"
    ),

    path(
        "gallery/<int:pk>/",
        GalleryDetailAPIView.as_view(),
        name="gallery-detail"
    ),

    path(
        "institute-details/",
        InstituteDetailsAPIView.as_view(),
        name="institute-details"
    ),
    path(
    "institute-details/<int:pk>/",
    InstituteDetailsDetailAPIView.as_view(),
    name="institute-details-detail"
),

    path(
        'social-links/',
        views.social_links_api,
        name='social-links-api'
    ),
]