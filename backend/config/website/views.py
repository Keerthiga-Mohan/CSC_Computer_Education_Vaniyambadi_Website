from django.shortcuts import render



def home_page(request):
    return render(request, "website/home.html")


def about_page(request):
    return render(request, "website/about.html")


def courses_page(request):
    return render(request, "website/courses.html")


def gallery_page(request):
    return render(request, "website/gallery.html")


def contact_page(request):
    return render(request, "website/contact.html")


def enquiry_page(request):
    return render(request, "website/enquiry.html")
# Create your views here.
