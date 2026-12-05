# CSC Computer Education Vaniyambadi – Dynamic Website

## Project Overview

A dynamic website and custom admin dashboard developed for CSC Computer Education, Vaniyambadi.

This project provides an online platform to display institute information, courses, gallery images, and contact details. It also includes an admin dashboard to manage website content dynamically.

## Features

### Public Website
- Home Page
- About Us
- Courses
- Gallery
- Contact Us
- Online Enquiry Form
- Dynamic Institute Details
- Dynamic Social Media Links

### Admin Dashboard
- Secure Admin Login and Logout
- Dashboard Statistics
- Course Management (CRUD)
- Gallery Management (CRUD)
- Enquiry Management
- Enquiry Details and Excel Export
- Enquiry Analytics
- Institute Details Management
- Social Links Management

**Admin Dashboard URL:** `/admin-panel/`

## Technologies Used

- Python
- Django
- Django REST Framework
- MySQL
- HTML5
- CSS3
- JavaScript
- Chart.js
- Pillow
- openpyxl
- python-dotenv
- Git and GitHub

## Project Structure

CSC_Computer_Education_Vaniyambadi_Website/
│
├── backend/
│   └── config/
│       ├── adminpanel/
│       │   ├── migrations/
│       │   ├── static/adminpanel/
│       │   │   ├── admin.css
│       │   │   └── admin.js
│       │   ├── templates/adminpanel/
│       │   │   ├── base.html
│       │   │   ├── dashboard.html
│       │   │   ├── courses.html
│       │   │   ├── gallery.html
│       │   │   ├── enquiries.html
│       │   │   ├── enquiry_detail.html
│       │   │   ├── institute_details.html
│       │   │   ├── social_links.html
│       │   │   └── login.html
│       │   ├── models.py
│       │   ├── serializers.py
│       │   ├── views.py
│       │   ├── api_views.py
│       │   ├── urls.py
│       │   ├── api_urls.py
│       │   ├── admin.py
│       │   ├── apps.py
│       │   └── tests.py
│       │
│       ├── config/
│       │   ├── settings.py
│       │   ├── urls.py
│       │   ├── asgi.py
│       │   └── wsgi.py
│       │
│       ├── website/
│       │   ├── migrations/
│       │   ├── templates/website/
│       │   │   ├── base.html
│       │   │   ├── home.html
│       │   │   ├── about.html
│       │   │   ├── courses.html
│       │   │   ├── gallery.html
│       │   │   ├── contact.html
│       │   │   └── enquiry.html
│       │   ├── models.py
│       │   └── views.py
│       │
│       ├── static/
│       │   ├── css/style.css
│       │   ├── images/
│       │   └── js/social-links.js
│       │
│       └── manage.py
├── .gitignore
├── requirements.txt
└── README.md

## Project Status

Development completed. GitHub repository setup, documentation, and automated Django CI validation are configured successfully.

## Screenshots

### Public Website – Home Page
![CSC Public Website Home Page](screenshots/home-page.png)

### Admin Dashboard
![CSC Admin Dashboard](screenshots/admin-dashboard.png)

### Admin Courses Management
![CSC Admin Courses Management](screenshots/admin-courses-management.png)


## Author

**Keerthiga M.**

GitHub: https://github.com/Keerthiga-Mohan

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Keerthiga-Mohan/CSC_Computer_Education_Vaniyambadi_Website.git
```

### 2. Navigate to the Django Project

```bash
cd CSC_Computer_Education_Vaniyambadi_Website/backend/config
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

### 4. Activate Virtual Environment

Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

### 5. Install Dependencies

```bash
python -m pip install -r ..\..\requirements.txt
```

### 6. Configure Environment Variables

Create a `.env` file inside `backend/config/` and configure the required database and Django settings.

### 7. Apply Database Migrations

```bash
python manage.py migrate
```

### 8. Create Django Superuser

```bash
python manage.py createsuperuser
```

### 9. Run Development Server

```bash
python manage.py runserver
```

### 10. Open the Website

http://127.0.0.1:8000/

## REST API

The project includes RESTful APIs developed using Django REST Framework to provide dynamic website content and backend data management.

### API Endpoints

- Courses API – `/api/courses/`
- Gallery API – `/api/gallery/`
- Institute Details API – `/api/institute-details/`
- Enquiries API – `/api/enquiries/`
- Social Links API – `/api/social-links/`

These APIs are integrated with the Django backend and support dynamic content management.

## GitHub Actions – CI

GitHub Actions is configured to automatically run Django validation checks whenever changes are pushed to the `master` branch or a pull request is created.

The CI workflow includes:

- Python 3.14 environment setup
- Dependency installation from `requirements.txt`
- MySQL 8.4 service for database testing
- Django system check using `python manage.py check`

This helps verify that the Django project and its dependencies are working correctly in a clean CI environment.

## Database Configuration

This project uses MySQL as its database. Sensitive configuration values are managed securely using environment variables through `python-dotenv`.

### Environment Variables Setup

Create a `.env` file inside the `backend/config/` directory.

Add the following configuration:

```env
SECRET_KEY=your_django_secret_key
DEBUG=True
ALLOWED_HOSTS=127.0.0.1,localhost

DB_NAME=your_database_name
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_HOST=localhost
DB_PORT=3306
```

### MySQL Database Setup

1. Make sure MySQL Server is installed and running.
2. Create a database in MySQL:

```sql
CREATE DATABASE your_database_name;
```

3. Replace the placeholder values in the `.env` file with your actual configuration.
4. Run Django migrations:

```bash
python manage.py migrate
```

**Security Note:** Never upload your `.env` file or expose your Django secret key and database credentials on GitHub.
