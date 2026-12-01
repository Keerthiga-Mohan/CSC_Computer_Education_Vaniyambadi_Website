
# CSC Computer Education Vaniyambadi – Dynamic Website & Admin Dashboard

A full-stack dynamic website developed for CSC Computer Education, Vaniyambadi using Django, Django REST Framework, and MySQL.

## Project Overview

This project is designed to provide an online presence for CSC Computer Education, Vaniyambadi, along with a custom admin dashboard to manage website content dynamically.

The public website allows visitors to explore courses, view gallery images, learn about the institute, and submit enquiries. The admin dashboard enables authorized administrators to manage website information and enquiries.

## Features

### Public Website
- Home Page
- About Us
- Courses
- Gallery
- Contact Us
- Enquiry Form
- Dynamic Institute Information
- Dynamic Social Media Links

### Admin Dashboard
- Secure Admin Login and Logout
- Dashboard Statistics
- Course Management (CRUD)
- Gallery Management (CRUD)
- Enquiry Management
- Enquiry Details
- Excel Export
- Enquiry Analytics
- Institute Details Management
- Social Links Management

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript
- Bootstrap (if applicable)
- Chart.js

### Backend
- Python
- Django
- Django REST Framework

### Database
- MySQL

### Tools
- Visual Studio Code
- Git
- GitHub
- GitHub Desktop

## Project Structure


## Project Structure

```text
CSC_Computer_Education_Vaniyambadi_Website/
│
├── backend/
│   └── config/
│       ├── adminpanel/
│       ├── config/
│       ├── website/
│       ├── static/
│       ├── media/
│       └── manage.py
│
├── .gitignore
├── requirements.txt
└── README.md
```


## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Keerthiga-Mohan/CSC_Computer_Education_Vaniyambadi_Website.git
```

### 2. Navigate to the Project

```bash
cd CSC_Computer_Education_Vaniyambadi_Website
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

### 4. Activate Virtual Environment

Windows:

```bash
venv\Scripts\activate
```

### 5. Install Dependencies

```bash
python -m pip install -r requirements.txt
```

### 6. Configure Environment Variables

Create a `.env` file and configure the required Django and MySQL database settings.

Do not upload secret keys or database passwords to GitHub.

### 7. Configure MySQL Database

Create the required MySQL database and update the database configuration according to your local environment.

### 8. Run Database Migrations

```bash
python manage.py migrate
```

### 9. Start the Development Server

```bash
python manage.py runserver
```

Open the website:

http://127.0.0.1:8000/

## Admin Dashboard

Admin Dashboard:

http://127.0.0.1:8000/admin-panel/

Use your configured administrator credentials to log in.

## Author

**Keerthiga M.**

M.Sc. Computer Science

GitHub: [Keerthiga-Mohan](https://github.com/Keerthiga-Mohan)

## Project Status

Completed – Dynamic Website and Custom Admin Dashboard.
