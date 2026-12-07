# 🎓 ScholarshipConnect BD

**ScholarshipConnect BD: A Web-Based Platform for Scholarship Discovery, Student Networking, and Application Management**

---

## 📖 Overview

**ScholarshipConnect BD** is a full-stack web application designed to help Bangladeshi students discover local and international scholarships, track application deadlines, connect with mentors and peers, and manage their scholarship applications in one centralized platform.

---

## ✨ Key Features

- **Scholarship Discovery:** Browse, search, and filter scholarships by country, degree level, funding type, and deadline.
- **Application Management:** Track saved scholarships and manage application statuses in one place.
- **Student Networking & Community:** Connect with fellow applicants, alumni, and mentors for guidance and experience sharing.
- **Blog & Resources:** Read articles, guides, and tips on scholarship preparation.
- **Notifications:** Stay updated on deadlines, application updates, and community activity.
- **User Authentication & Profiles:** Secure student registration, login, and academic profile management.
- **Admin Dashboard:** Manage scholarship listings, user accounts, and platform content.

---

## 🛠️ Tech Stack

### Frontend
- Next.js (TypeScript)
- HTML5
- CSS3
- Bootstrap

### Backend
- Python
- Django
- Django REST Framework

### Database
- SQLite (for Development)
- PostgreSQL (for Production)

### Development Tools
- Git
- GitHub
- Visual Studio Code
- Postman

---

## 📁 Project Structure

```text
ScholarshipConnect-BD/
│
├── web/                              # Frontend (Next.js + TypeScript)
│   ├── public/                       # Static assets (SVGs, images)
│   ├── src/
│   │   ├── app/                      # Next.js App Router pages & layouts
│   │   ├── components/               # Reusable UI components
│   │   ├── context/                  # React Context providers
│   │   ├── lib/                      # Utility functions & API clients
│   │   └── types/                    # TypeScript type definitions
│   ├── next.config.ts                # Next.js configuration
│   ├── package.json                  # Frontend dependencies & scripts
│   ├── tsconfig.json                 # TypeScript configuration
│   └── vercel.json                   # Vercel deployment configuration
│
├── backend/                          # Backend (Django + Django REST Framework)
│   ├── core/                         # Project settings, URLs, WSGI/ASGI
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── asgi.py
│   │   └── wsgi.py
│   ├── accounts/                     # User authentication & profile management
│   │   ├── admin.py
│   │   ├── authentication.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── signals.py
│   │   ├── urls.py
│   │   └── views.py
│   ├── scholarships/                 # Scholarship listings, search & management
│   │   ├── admin.py
│   │   ├── management/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── views.py
│   ├── applications/                 # Scholarship application tracking
│   │   ├── admin.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── views.py
│   ├── community/                    # Student networking & discussions
│   │   ├── admin.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── views.py
│   ├── blog/                         # Articles & scholarship guides
│   │   ├── admin.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── views.py
│   ├── notifications/                # User notifications & alerts
│   │   ├── admin.py
│   │   ├── fcm_service.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── views.py
│   ├── ai_assistant/                 # AI-based scholarship assistance
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── services.py
│   │   ├── urls.py
│   │   └── views.py
│   ├── payments/                     # Payment integration
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── views.py
│   ├── docs/                         # System design & architecture diagrams
│   │   ├── diagrams/
│   │   └── SYSTEM_DESIGN.md
│   ├── manage.py                     # Django management script
│   ├── requirements.txt              # Python dependencies
│   └── build.sh                      # Production build script
│
├── README.md                         # Project documentation
├── LICENSE                           # Project license
└── package.json                      # Root workspace configuration
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18+ recommended) & **npm**
- **Python** (v3.10+ recommended) & **pip**
- **Git**

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/ScholarshipConnect-BD.git
cd ScholarshipConnect-BD
```

### 2. Backend Setup (Django)
```bash
cd backend
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
The backend server will run at `http://127.0.0.1:8000/`.

### 3. Frontend Setup (Next.js)
```bash
cd web
npm install
npm run dev
```
The frontend application will run at `http://localhost:3000/`.

---

## 👥 Team Members

- **Nur Mohammed Al-Amin**
- **Mostar-Shid Billah**
- **Dipta Dey**
- **Shudipto Ghosh**

---

## 🏫 Academic Information

- **University:** Bangladesh University of Business and Technology (BUBT)
- **Department:** Computer Science and Engineering (CSE)
- **Course:** Software Engineering Lab (CSE-328)
- **Project Title:** ScholarshipConnect BD: A Web-Based Platform for Scholarship Discovery, Student Networking, and Application Management

---

## 🔮 Future Improvements

- AI-based scholarship recommendations
- Automated eligibility checking
- Email and SMS deadline reminders
- Scholarship document management
- Advanced student-mentor communication
- Mobile application
- Integration with additional scholarship providers

---

## 📄 License

This project is developed for academic purposes under the Department of CSE, BUBT.
