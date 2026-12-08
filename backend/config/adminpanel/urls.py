from django.urls import path
from . import views


urlpatterns = [

    # ==========================
    # ADMIN LOGIN
    # ==========================

    path(
        'login/',
        views.admin_login,
        name='admin_login'
    ),


    # ==========================
    # ADMIN DASHBOARD
    # ==========================

    path(
        '',
        views.admin_dashboard,
        name='admin_dashboard_home'
    ),

    path(
        'dashboard/',
        views.admin_dashboard,
        name='admin_dashboard'
    ),


    # ==========================
    # ADMIN LOGOUT
    # ==========================

    path(
        'logout/',
        views.admin_logout,
        name='admin_logout'
    ),


    # ==========================
    # COURSES
    # ==========================

    path(
        'courses/',
        views.admin_courses,
        name='admin_courses'
    ),


    # ==========================
    # GALLERY
    # ==========================

    path(
        'gallery/',
        views.admin_gallery,
        name='admin_gallery'
    ),


    # ==========================
    # ENQUIRIES
    # ==========================

    path(
        'enquiries/',
        views.admin_enquiries,
        name='admin_enquiries'
    ),



    # ==========================
    # INSTITUTE DETAILS
    # ==========================

    path(
        'institute-details/',
        views.admin_institute_details,
        name='admin_institute_details'
    ),


    # ==========================
    # SOCIAL LINKS
    # ==========================

  


    # ==========================
    # INSTITUTE DETAILS API
    # ==========================

    path(
        'api/institute-details/',
        views.institute_details_api,
        name='institute_details_api'
    ),
   



path(
        "enquiries/<int:enquiry_id>/",
        views.admin_enquiry_detail,
        name="admin_enquiry_detail"
    ),


path(
    "api/enquiries/export/",
    views.export_enquiries_excel,
    name="export_enquiries_excel",
),
path(
    'api/enquiry-analytics/',
    views.enquiry_analytics_api,
    name='enquiry_analytics_api'
),
path(
    'social-links/',
    views.admin_social_links,
    name='admin_social_links'
),

]