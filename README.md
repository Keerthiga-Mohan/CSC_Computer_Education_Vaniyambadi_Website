# CSC Computer Education Vaniyambadi – Dynamic Website & Admin Dashboard

A dynamic website and custom admin dashboard developed for CSC Computer Education, Vaniyambadi, using Python, Django, Django REST Framework, MySQL, and JavaScript.

## Project Overview

This project provides a responsive public-facing website and a custom administration dashboard for managing institute information, courses, gallery images, enquiries, and social media links.

The website allows visitors to explore the institute, view available courses, browse the gallery, and submit enquiries online.

Administrators can manage website content and monitor enquiries through a dedicated dashboard.

## Features

### Public Website
- Home page with institute introduction.
- About page.
- Dynamic courses listing.
- Dynamic gallery.
- Contact information.
- Online enquiry submission form.
- Responsive design.

### Custom Admin Dashboard
- Secure admin login.
- Dashboard overview and statistics.
- Course management (Create, Read, Update, Delete).
- Gallery management.
- Enquiry management.
- Enquiry search and date filters.
- Enquiry status management.
- Excel export.
- Enquiry charts and statistics.
- Institute details management.
- Social media links management.

### Security
- Role-based administrative access.
- Django authentication and permission checks.
- CSRF protection for enquiry submissions.
- Anonymous enquiry rate limiting.
- Environment-based configuration.
- JavaScript output escaping for safer rendering.

## Technologies Used

- Python
- Django
- Django REST Framework
- MySQL
- PyMySQL
- JavaScript
- HTML5
- CSS3
- Chart.js
- Pillow
- openpyxl
- python-dotenv
- Git and GitHub
- GitHub Actions
## Project Structure

```text
CSC_Computer_Education_Vaniyambadi_Website/
│
├── .github/
│   └── workflows/
│       └── main.yml
│
├── backend/
│   └── config/
│       ├── config/
│       │   ├── __init__.py
│       │   ├── settings.py
│       │   ├── urls.py
│       │   ├── asgi.py
│       │   └── wsgi.py
│       │
│       ├── adminpanel/
│       │   ├── migrations/
│       │   ├── static/adminpanel/
│       │   │   ├── admin.css
│       │   │   └── admin.js
│       │   ├── templates/adminpanel/
│       │   │   ├── base.html
│       │   │   ├── courses.html
│       │   │   ├── dashboard.html
│       │   │   ├── enquiries.html
│       │   │   ├── enquiry_detail.html
│       │   │   ├── gallery.html
│       │   │   ├── institute_details.html
│       │   │   ├── login.html
│       │   │   └── social_links.html
│       │   ├── admin.py
│       │   ├── api_urls.py
│       │   ├── api_views.py
│       │   ├── apps.py
│       │   ├── models.py
│       │   ├── serializers.py
│       │   ├── tests.py
│       │   ├── urls.py
│       │   └── views.py
│       │
│       ├── website/
│       │   ├── migrations/
│       │   ├── templates/website/
│       │   │   ├── about.html
│       │   │   ├── base.html
│       │   │   ├── contact.html
│       │   │   ├── courses.html
│       │   │   ├── enquiry.html
│       │   │   ├── gallery.html
│       │   │   └── home.html
│       │   ├── admin.py
│       │   ├── apps.py
│       │   ├── models.py
│       │   ├── tests.py
│       │   └── views.py
│       │
│       ├── static/
│       │   ├── css/style.css
│       │   ├── images/
│       │   │   ├── csclogo.jpeg
│       │   │   ├── csclogo.png
│       │   │   ├── favicon.ico
│       │   │   └── hero-background.png
│       │   └── js/social-links.js
│       │
│       └── manage.py
│
├── screenshots/
│   ├── home-page-new.png
│   ├── admin-dashboard.png
│   └── admin-courses-management.png
│
├── .env.example
├── .gitignore
├── README.md
└── requirements.txt

```


## Project Screenshots

### Home Page

![CSC Computer Education Home Page](screenshots/home-page-new.png)

### Admin Dashboard

![CSC Admin Dashboard](screenshots/admin-dashboard.png)

### Admin Courses Management

![CSC Admin Courses Management](screenshots/admin-courses-management.png)

## Project Status

**Development Status: Completed**

The public website, custom admin dashboard, REST APIs, security improvements, and GitHub Actions CI workflow have been implemented.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Keerthiga-Mohan/CSC_Computer_Education_Vaniyambadi_Website.git

cd CSC_Computer_Education_Vaniyambadi_Website
```

### 2. Create a Virtual Environment

```bash
python -m venv backend/config/venv
```

Activate the virtual environment on Windows:

```powershell
.\backend\config\venv\Scripts\Activate.ps1
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Copy the example environment file into the Django configuration directory.

```powershell
Copy-Item .env.example backend\config\.env
```

Open `backend/config/.env` and update the configuration with your own values.

```env
SECRET_KEY=your_django_secret_key
DEBUG=True
ALLOWED_HOSTS=127.0.0.1,localhost

DB_NAME=csc_website
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_HOST=localhost
DB_PORT=3306
```

**Important:** Never commit your actual `.env` file or expose database credentials and Django secret keys.

### 5. Create the MySQL Database

Create a MySQL database named:

```sql
CREATE DATABASE csc_website;
```

Make sure your MySQL server is running and the database credentials in `.env` are correct.

### 6. Run Database Migrations

Navigate to the Django project directory:

```powershell
cd backend\config
```

Run:

```bash
python manage.py migrate
```

### 7. Create a Superuser

```bash
python manage.py createsuperuser
```

### 8. Start the Development Server

```bash
python manage.py runserver
```

Open the website:

```text
http://127.0.0.1:8000/
```

The custom admin dashboard is available at:

```text
http://127.0.0.1:8000/admin-panel/
```

## REST API

The project uses Django REST Framework to provide API endpoints.

| Endpoint | Description |
|---|---|
| `/api/courses/` | Course management |
| `/api/gallery/` | Gallery management |
| `/api/institute-details/` | Institute information |
| `/api/enquiries/` | Enquiry management |
| `/api/social-links/` | Social media links |

API access and write permissions are controlled through the configured authentication and permission classes.

## GitHub Actions CI

The project includes a GitHub Actions workflow.

**Workflow:** Django CI

**Configuration:**
- Triggered on push and pull requests to the `master` branch.
- Ubuntu latest runner.
- Python 3.14.
- MySQL 8.4 service.
- Installs dependencies from the root `requirements.txt`.
- Executes Django system checks using:

```bash
python manage.py check
```

The workflow verifies Django configuration through automated CI checks.

## Database Configuration

The project uses MySQL as its database.

Database settings are managed through environment variables in:

```text
backend/config/.env
```

Database name:

```text
csc_website
```

The `.env.example` file provides the configuration template required for local setup.

## Security Note

- Keep `SECRET_KEY` and database credentials private.
- Do not commit the actual `.env` file.
- Use `DEBUG=False` in production.
- Configure HTTPS and secure cookies before production deployment.
- Review allowed hosts and production security settings before deployment.

## Author

**Keerthiga M.**

Full Stack Developer

GitHub: [Keerthiga-Mohan](https://github.com/Keerthiga-Mohan)

## Repository

[CSC Computer Education Vaniyambadi – GitHub Repository](https://github.com/Keerthiga-Mohan/CSC_Computer_Education_Vaniyambadi_Website)
