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

## Technologies Used

- Python
- Django
- Django REST Framework
- MySQL
- HTML5
- CSS3
- JavaScript
- Chart.js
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
│       │   └── api_urls.py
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

Development completed. Final testing and GitHub portfolio preparation are in progress.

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

### 8. Run Development Server

```bash
python manage.py runserver
```

### 9. Open the Website

http://127.0.0.1:8000/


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
