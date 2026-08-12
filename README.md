# Learnova LMS

Learnova is a modern, production-quality Learning Management System (LMS) frontend built with React and Tailwind CSS. It features a polished, responsive, and functional interface with role-based experiences for students, instructors, and administrators.

## Features

- **Role-Based Routing:** Distinct dashboards and experiences for `student`, `instructor`, and `admin` roles.
- **Authentication:** Login, Registration, and Forgot Password flows.
- **Student Experience:** Course browsing, video learning interface, quizzes, assignments, and certificates.
- **Instructor Experience:** Course creation wizard, student analytics, assignment grading, and course management.
- **Admin Experience:** User, instructor, course, and category management with detailed platform analytics.
- **Modern UI:** Built with Tailwind CSS, supporting dark mode, responsive design, and subtle micro-animations.

## Technology Stack

- **Framework:** React + Vite
- **Styling:** Tailwind CSS + Vanilla CSS (for custom utility classes and animations)
- **Routing:** React Router DOM
- **Icons:** Lucide React
- **Charts:** Recharts

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd learnova-lms
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## Design Architecture

- State is managed via Context API (`AuthContext`, `ThemeContext`, `ToastContext`).
- Components are designed to be modular and reusable.
- The `services/api.js` layer is designed to be easily replaced by real backend API calls (e.g., using Axios or Fetch to communicate with an Express.js backend).
- The current implementation uses mock static data located in the `src/data` folder to simulate API responses.

## Folder Structure

```
src/
├── assets/           # Static assets
├── components/       # Reusable React components (UI elements, layout, etc.)
├── context/          # React Context providers
├── data/             # Mock data files
├── layouts/          # Application layouts (e.g., AppLayout, Sidebar, Navbar)
├── pages/            # Role-specific pages (Auth, Student, Instructor, Admin)
├── routes/           # Routing configuration and protected routes
├── services/         # API service layer
├── App.jsx           # Main application entry point
├── index.css         # Global styles and Tailwind configuration
└── main.jsx          # React DOM rendering
```
