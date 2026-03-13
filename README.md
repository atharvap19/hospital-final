# Family Doctor Hospital - Full Stack Website

A complete hospital website with React frontend and Node.js/Express/MySQL backend.

## Project Structure

```
Hospital_final/
├── frontend/          # React + Vite + Tailwind CSS
└── backend/           # Node.js + Express + MySQL
```

## Prerequisites

- Node.js (v16 or higher)
- MySQL Server (v8.0 or higher)
- npm or yarn

---

## Backend Setup

### 1. Navigate to backend folder
```bash
cd backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Edit the `.env` file and update:
```
DB_PASSWORD=your_actual_mysql_password
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_app_password
```

### 4. Set up the MySQL database
Open MySQL Workbench or MySQL CLI and run:
```bash
mysql -u root -p < config/database.sql
```
Or copy-paste the contents of `config/database.sql` into your MySQL client.

### 5. Start the backend server
```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

The backend will run at: `http://localhost:5000`

### API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Health check |
| GET | /api/departments | Get all departments |
| GET | /api/departments/:id | Get department with doctors |
| GET | /api/doctors | Get all doctors |
| GET | /api/doctors?department_id=1 | Filter doctors by department |
| GET | /api/doctors/:id | Get single doctor |
| POST | /api/appointments | Book appointment |
| GET | /api/appointments | Get all appointments |
| PATCH | /api/appointments/:id/status | Update appointment status |
| POST | /api/contact | Send contact message |
| GET | /api/contact | Get all messages |
| GET | /api/testimonials | Get testimonials |

---

## Frontend Setup

### 1. Navigate to frontend folder
```bash
cd frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

The frontend will run at: `http://localhost:5173`

### 4. Build for production
```bash
npm run build
```

---

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | / | Landing page with hero, services, doctors, testimonials |
| About | /about | Hospital info, mission, vision, facilities |
| Departments | /departments | All medical departments |
| Doctors | /doctors | Doctor listing with department filter |
| Services | /services | All hospital services |
| Gallery | /gallery | Photo gallery with lightbox |
| Appointment | /appointment | Book appointment form |
| Contact | /contact | Contact form and info |

---

## Tech Stack

**Frontend:**
- React 18
- Vite 4
- Tailwind CSS 3
- React Router DOM 6
- Axios
- Lucide React (icons)

**Backend:**
- Node.js
- Express 4
- MySQL2
- CORS
- dotenv
- bcryptjs
- express-validator
- nodemailer

---

## Running Both Servers

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Then open `http://localhost:5173` in your browser.

The frontend proxy is configured in `vite.config.js` to forward `/api` requests to the backend at `http://localhost:5000`.

---

## Notes

- The frontend includes fallback data so it works even without the backend running
- Update `.env` with your MySQL credentials before starting the backend
- The `.env` file is excluded from git via `.gitignore`
