"""
URL configuration for config project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import include, path
from website.views import (home_page,about_page,courses_page,gallery_page,contact_page,enquiry_page)
from django.conf import settings
from django.views.generic import RedirectView
from django.conf.urls.static import static

urlpatterns = [
    path('favicon.ico',RedirectView.as_view(url='/static/images/favicon.ico', permanent=True),),
    path('admin/', admin.site.urls),
    path('admin-panel/', include('adminpanel.urls')),
    path('api/',include('adminpanel.api_urls')),
    path("", home_page, name="home"),
    path("about/", about_page, name="about"),
    path("courses/", courses_page, name="courses"),
    path("gallery/", gallery_page, name="gallery"),
    path("contact/", contact_page, name="contact"),
    path("enquiry/", enquiry_page, name="enquiry"),    
   
    
]
urlpatterns += static(
    settings.MEDIA_URL,
    document_root=settings.MEDIA_ROOT
)
