from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.views.decorators.http import require_POST
from django.contrib import messages

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework import status
from .models import Course
from .models import (
    InstituteDetails,
    Enquiry,
    Gallery,
    SocialLinks
)

from .serializers import (
    InstituteDetailsSerializer,
    EnquirySerializer,
    GallerySerializer,
    SocialLinksSerializer
)

from datetime import datetime, timedelta
from django.http import HttpResponse
from django.utils import timezone
from openpyxl import Workbook


from django.shortcuts import render, get_object_or_404
from django.utils import timezone
from django.db.models import Q

from django.http import JsonResponse
from django.db.models import Count
from django.db.models.functions import TruncHour, TruncDate, TruncMonth


# ==========================================================
# ADMIN LOGIN
# ==========================================================

def admin_login(request):

    if request.user.is_authenticated:
        return redirect('admin_dashboard')

    if request.method == 'POST':

        username = request.POST.get('username')
        password = request.POST.get('password')

        user = authenticate(
            request,
            username=username,
            password=password
        )

        if user is not None and user.is_staff:

            login(request, user)

            return redirect('admin_dashboard')

        messages.error(
            request,
            'Invalid username or password'
        )

    return render(
        request,
        'adminpanel/login.html'
    )

# ==========================================================
# ENQUIRY CHART DATA
# ==========================================================

def get_enquiry_chart_data(filter_type="7days"):

    today = timezone.localdate()
    current_tz = timezone.get_current_timezone()

    labels = []
    counts = []

    # TODAY - Hourly
    if filter_type == "today":

        start = timezone.make_aware(
            datetime.combine(today, datetime.min.time()),
            current_tz
        )

        end = start + timedelta(days=1)

        rows = (
            Enquiry.objects
            .filter(created_at__gte=start, created_at__lt=end)
            .annotate(
                period=TruncHour("created_at", tzinfo=current_tz)
            )
            .values("period")
            .annotate(total=Count("id"))
        )

        data = {
            row["period"].hour: row["total"]
            for row in rows
        }

        for hour in range(24):
            labels.append(
                datetime.strptime(str(hour), "%H").strftime("%I %p")
            )
            counts.append(data.get(hour, 0))

    # LAST 7 DAYS / LAST 30 DAYS
    elif filter_type in ["7days", "30days"]:

        days = 7 if filter_type == "7days" else 30

        start_date = today - timedelta(days=days - 1)

        start = timezone.make_aware(
            datetime.combine(start_date, datetime.min.time()),
            current_tz
        )

        end = timezone.make_aware(
            datetime.combine(today + timedelta(days=1), datetime.min.time()),
            current_tz
        )

        rows = (
            Enquiry.objects
            .filter(created_at__gte=start, created_at__lt=end)
            .annotate(period=TruncDate("created_at", tzinfo=current_tz))
            .values("period")
            .annotate(total=Count("id"))
        )

        data = {
            row["period"]: row["total"]
            for row in rows
        }

        for i in range(days):

            current_date = start_date + timedelta(days=i)

            labels.append(current_date.strftime("%d %b"))
            counts.append(data.get(current_date, 0))

    # THIS YEAR - Monthly
    elif filter_type == "year":

        start_date = today.replace(month=1, day=1)

        start = timezone.make_aware(
            datetime.combine(start_date, datetime.min.time()),
            current_tz
        )

        end = timezone.make_aware(
            datetime.combine(
                today.replace(year=today.year + 1, month=1, day=1),
                datetime.min.time()
            ),
            current_tz
        )

        rows = (
            Enquiry.objects
            .filter(created_at__gte=start, created_at__lt=end)
            .annotate(period=TruncMonth("created_at", tzinfo=current_tz))
            .values("period")
            .annotate(total=Count("id"))
        )

        data = {
            row["period"].month: row["total"]
            for row in rows
        }

        for month in range(1, 13):

            labels.append(
                datetime(2000, month, 1).strftime("%b")
            )

            counts.append(data.get(month, 0))

    return [
        {
            "label": label,
            "count": count
        }
        for label, count in zip(labels, counts)
    ]




# ==========================================================
# ADMIN DASHBOARD
# ==========================================================

@login_required(login_url='admin_login')
def admin_dashboard(request):

    if not request.user.is_staff:
        logout(request)
        return redirect('admin_login')

    total_enquiries = Enquiry.objects.count()
    total_courses = Course.objects.count()
    total_gallery = Gallery.objects.count()

    # Default chart: Last 7 Days
    enquiry_chart_data = get_enquiry_chart_data("7days")

    # Course-wise enquiries
    course_enquiry_data = []

    courses = Course.objects.all()

    for course in courses:

        course_name = course.course_name.strip()

        if not course_name:
            course_name = course.title.strip()

        enquiry_count = Enquiry.objects.filter(
            course__iexact=course_name
        ).count()

        course_enquiry_data.append({
            'name': course_name,
            'count': enquiry_count,
        })

    context = {
        'total_enquiries': total_enquiries,
        'total_courses': total_courses,
        'total_gallery': total_gallery,

        'institute_status': 'Active',

        'enquiry_chart_data': enquiry_chart_data,
        'course_enquiry_data': course_enquiry_data,
    }

    return render(
        request,
        'adminpanel/dashboard.html',
        context
    )


# ==========================================================
# ENQUIRY ANALYTICS FILTER API
# ==========================================================

@login_required(login_url='admin_login')
def enquiry_analytics_api(request):

    if not request.user.is_staff:
        return JsonResponse(
            {'error': 'Unauthorized'},
            status=403
        )

    filter_type = request.GET.get('filter', '7days')

    if filter_type not in ['today', '7days', '30days', 'year']:
        return JsonResponse(
            {'error': 'Invalid filter'},
            status=400
        )

    data = get_enquiry_chart_data(filter_type)

    return JsonResponse({
        'enquiry_chart_data': data
    })

# ==========================================================
# ADMIN LOGOUT
# ==========================================================

@require_POST
@login_required(login_url='admin_login')
def admin_logout(request):

    logout(request)

    return redirect('admin_login')


# ==========================================================
# COURSES PAGE
# ==========================================================

@login_required(login_url='admin_login')
def admin_courses(request):

    if not request.user.is_staff:

        logout(request)

        return redirect('admin_login')

    return render(
        request,
        'adminpanel/courses.html'
    )


# ==========================================================
# GALLERY PAGE
# ==========================================================

@login_required(login_url='admin_login')
def admin_gallery(request):

    if not request.user.is_staff:

        logout(request)

        return redirect('admin_login')

    return render(
        request,
        'adminpanel/gallery.html'
    )


# ==========================================================
# INSTITUTE DETAILS PAGE
# ==========================================================

@login_required(login_url='admin_login')
def admin_institute_details(request):

    if not request.user.is_staff:

        logout(request)

        return redirect('admin_login')

    return render(
        request,
        'adminpanel/institute_details.html'
    )


# ==========================================================
# SOCIAL LINKS PAGE
# ==========================================================

@login_required(login_url='admin_login')
def admin_social_links(request):

    if not request.user.is_staff:

        logout(request)

        return redirect('admin_login')

    return render(
        request,
        'adminpanel/social_links.html'
    )


# ==========================================================
# INSTITUTE DETAILS API
# ==========================================================

@api_view(['GET', 'POST', 'PUT'])
@permission_classes([IsAuthenticated])
def institute_details_api(request):

    # ------------------------------------------------------
    # GET
    # ------------------------------------------------------

    if request.method == 'GET':

        institute = (
            InstituteDetails.objects
            .filter(is_active=True)
            .order_by('-updated_at')
            .first()
        )

        if institute is None:
            return Response(
                {
                    "message": "Institute details not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = InstituteDetailsSerializer(institute)

        return Response(serializer.data)

    # ------------------------------------------------------
    # POST
    # ------------------------------------------------------

    if request.method == 'POST':

        # New record create ஆகும்போது
        # அது மட்டும் active ஆக இருக்க வேண்டும்
        InstituteDetails.objects.filter(
            is_active=True
        ).update(is_active=False)

        serializer = InstituteDetailsSerializer(
            data=request.data
        )

        if serializer.is_valid():

            serializer.save(is_active=True)

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    # ------------------------------------------------------
    # PUT
    # ------------------------------------------------------

    if request.method == 'PUT':

        institute_id = request.data.get('id')

        if not institute_id:
            return Response(
                {
                    "message": "Institute ID is required."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            institute = InstituteDetails.objects.get(
                id=institute_id
            )
        except InstituteDetails.DoesNotExist:
            return Response(
                {
                    "message": "Institute details not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        # மற்ற எல்லா records-ஐ inactive ஆக்குகிறது
        InstituteDetails.objects.exclude(
            id=institute.id
        ).update(is_active=False)

        serializer = InstituteDetailsSerializer(
            institute,
            data=request.data
        )

        if serializer.is_valid():

            serializer.save(is_active=True)

            return Response(
                serializer.data
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

# ==========================================================
# ADMIN ENQUIRIES
# ==========================================================

@login_required(login_url='admin_login')
def admin_enquiries(request):
    enquiries = Enquiry.objects.all().order_by("-created_at")

    # Database-ல் இருக்கும் years மட்டும் dynamic-ஆ எடுத்துக்கொள்ளும்
    years = (
        Enquiry.objects
        .dates("created_at", "year", order="DESC")
    )

    enquiry_years = [year.year for year in years]

    return render(
        request,
        "adminpanel/enquiries.html",
        {
            "enquiries": enquiries,
            "enquiry_years": enquiry_years,
        }
    )
@login_required(login_url='admin_login')
def admin_enquiry_detail(request, enquiry_id):
    if not request.user.is_staff:
        logout(request)
        return redirect('admin_login')

    enquiry = get_object_or_404(
        Enquiry,
        id=enquiry_id
    )

    if not enquiry.is_read:
        enquiry.is_read = True
        enquiry.save(update_fields=["is_read"])

    return render(
        request,
        "adminpanel/enquiry_detail.html",
        {
            "enquiry": enquiry
        }
    )
@login_required(login_url='admin_login')
def export_enquiries_excel(request):
    if not request.user.is_staff:
        logout(request)
        return redirect('admin_login')

    filter_type = request.GET.get("filter", "all")
    search = request.GET.get("search", "").strip()

    enquiries = (
        Enquiry.objects
        .all()
        .order_by("-created_at")
    )

    # =====================================================
    # SEARCH FILTER
    # =====================================================

    if search:

        enquiries = enquiries.filter(
            Q(name__icontains=search) |
            Q(email__icontains=search) |
            Q(phone__icontains=search) |
            Q(course__icontains=search)
        )


    # =====================================================
    # DATE FILTER
    # =====================================================

    now = timezone.localtime(timezone.now())

    today_start = now.replace(
        hour=0,
        minute=0,
        second=0,
        microsecond=0
    )


    # TODAY
    if filter_type == "today":

        enquiries = enquiries.filter(
            created_at__gte=today_start
        )


    # YESTERDAY
    elif filter_type == "yesterday":

        yesterday_start = (
            today_start - timedelta(days=1)
        )

        enquiries = enquiries.filter(
            created_at__gte=yesterday_start,
            created_at__lt=today_start
        )


    # LAST 7 DAYS
    elif filter_type == "week":

        start = (
            today_start - timedelta(days=6)
        )

        enquiries = enquiries.filter(
            created_at__gte=start
        )


    # LAST 30 DAYS
    elif filter_type == "month":

        start = (
            today_start - timedelta(days=29)
        )

        enquiries = enquiries.filter(
            created_at__gte=start
        )


    # SPECIFIC YEAR
    elif filter_type.startswith("year-"):

        try:

            year = int(
                filter_type.replace(
                    "year-",
                    ""
                )
            )

            enquiries = enquiries.filter(
                created_at__year=year
            )

        except ValueError:
            pass


    # =====================================================
    # CREATE EXCEL
    # =====================================================

    workbook = Workbook()

    worksheet = workbook.active

    worksheet.title = "Enquiries"


    # =====================================================
    # HEADER
    # =====================================================

    worksheet.append([
        "ID",
        "Name",
        "Email",
        "Phone",
        "Course",
        "Message",
        "Date",
        "Status",
    ])


    # =====================================================
    # DATA
    # =====================================================

    for enquiry in enquiries:

        status = (
            "Read"
            if enquiry.is_read
            else "Unread"
        )

        message = getattr(
            enquiry,
            "message",
            ""
        )

        created_date = (
            timezone.localtime(
                enquiry.created_at
            ).strftime(
                "%d-%m-%Y %I:%M %p"
            )
        )

        worksheet.append([
            enquiry.id,
            enquiry.name,
            enquiry.email,
            enquiry.phone,
            enquiry.course,
            message,
            created_date,
            status,
        ])


    # =====================================================
    # AUTO COLUMN WIDTH
    # =====================================================

    for column in worksheet.columns:

        max_length = 0

        column_letter = (
            column[0].column_letter
        )

        for cell in column:

            if cell.value is not None:

                max_length = max(
                    max_length,
                    len(str(cell.value))
                )

        worksheet.column_dimensions[
            column_letter
        ].width = min(
            max_length + 2,
            40
        )


    # =====================================================
    # RESPONSE
    # =====================================================

    response = HttpResponse(
        content_type=(
            "application/"
            "vnd.openxmlformats-officedocument."
            "spreadsheetml.sheet"
        )
    )

    response[
        "Content-Disposition"
    ] = (
        'attachment; '
        'filename="CSC_Enquiries.xlsx"'
    )

    workbook.save(response)

    return response

    # ==========================================================
# GALLERY API
# ==========================================================

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def gallery_api(request):

    # ------------------------------------------------------
    # GET
    # ------------------------------------------------------

    if request.method == 'GET':

        galleries = Gallery.objects.all().order_by(
            '-created_at'
        )

        serializer = GallerySerializer(
            galleries,
            many=True
        )

        return Response(
            serializer.data
        )

    # ------------------------------------------------------
    # POST
    # ------------------------------------------------------

    if request.method == 'POST':

        serializer = GallerySerializer(
            data=request.data
        )

        if serializer.is_valid():

            serializer.save()

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
        
@api_view(['GET', 'POST', 'PUT'])
@permission_classes([AllowAny])
def social_links_api(request):

    social_links = SocialLinks.objects.first()
    if request.method in ['POST', 'PUT'] and not request.user.is_staff:
        return Response(
            {"message": "Admin access required."},
            status=status.HTTP_403_FORBIDDEN
        )

    if request.method == 'GET':

        if social_links is None:
            return Response(
                {"message": "Social links not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = SocialLinksSerializer(social_links)

        return Response(serializer.data)


    if request.method == 'POST':

        if social_links is not None:
            return Response(
                {"message": "Social links already exist."},
                status=status.HTTP_400_BAD_REQUEST
            )

        serializer = SocialLinksSerializer(
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


    if request.method == 'PUT':

        if social_links is None:
            return Response(
                {"message": "Social links not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = SocialLinksSerializer(
            social_links,
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()

            return Response(
                serializer.data
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )