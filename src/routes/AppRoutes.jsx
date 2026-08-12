import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute, RoleRoute, PublicRoute } from './ProtectedRoute';
import AppLayout from '../layouts/AppLayout';

// Auth
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';

// Student
import StudentDashboard from '../pages/student/StudentDashboard';
import CoursesPage from '../pages/student/CoursesPage';
import CourseDetailPage from '../pages/student/CourseDetailPage';
import LearnPage from '../pages/student/LearnPage';
import QuizzesPage from '../pages/student/QuizzesPage';
import QuizDetailPage from '../pages/student/QuizDetailPage';
import AssignmentsPage from '../pages/student/AssignmentsPage';
import AssignmentDetailPage from '../pages/student/AssignmentDetailPage';
import CertificatesPage from '../pages/student/CertificatesPage';
import ProfilePage from '../pages/student/ProfilePage';

// Instructor
import InstructorDashboard from '../pages/instructor/InstructorDashboard';
import InstructorCoursesPage from '../pages/instructor/InstructorCoursesPage';
import CreateCoursePage from '../pages/instructor/CreateCoursePage';
import InstructorStudentsPage from '../pages/instructor/InstructorStudentsPage';
import InstructorAssignmentsPage from '../pages/instructor/InstructorAssignmentsPage';
import InstructorQuizzesPage from '../pages/instructor/InstructorQuizzesPage';
import InstructorAnalyticsPage from '../pages/instructor/InstructorAnalyticsPage';
import InstructorAnnouncementsPage from '../pages/instructor/InstructorAnnouncementsPage';
import InstructorSettingsPage from '../pages/instructor/InstructorSettingsPage';

// Admin
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminUsersPage from '../pages/admin/AdminUsersPage';
import AdminStudentsPage from '../pages/admin/AdminStudentsPage';
import AdminInstructorsPage from '../pages/admin/AdminInstructorsPage';
import AdminCoursesPage from '../pages/admin/AdminCoursesPage';
import AdminCategoriesPage from '../pages/admin/AdminCategoriesPage';
import AdminReportsPage from '../pages/admin/AdminReportsPage';
import AdminAnnouncementsPage from '../pages/admin/AdminAnnouncementsPage';
import AdminSettingsPage from '../pages/admin/AdminSettingsPage';

// Shared
import NotFoundPage from '../pages/NotFoundPage';

const AppRoutes = () => (
  <Routes>
    {/* Root redirect */}
    <Route path="/" element={<Navigate to="/login" replace />} />

    {/* Public auth routes — redirect if already logged in */}
    <Route element={<PublicRoute />}>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
    </Route>

    {/* Protected routes (require login) */}
    <Route element={<ProtectedRoute />}>
      <Route element={<AppLayout />}>
        {/* Student routes */}
        <Route element={<RoleRoute roles={['student']} />}>
          <Route path="/dashboard" element={<StudentDashboard />} />
          <Route path="/quizzes" element={<QuizzesPage />} />
          <Route path="/quizzes/:id" element={<QuizDetailPage />} />
          <Route path="/assignments" element={<AssignmentsPage />} />
          <Route path="/assignments/:id" element={<AssignmentDetailPage />} />
          <Route path="/certificates" element={<CertificatesPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>

        {/* Shared between authenticated users (course browsing) */}
        <Route element={<RoleRoute roles={['student', 'instructor', 'admin']} />}>
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:id" element={<CourseDetailPage />} />
        </Route>

        {/* Instructor routes */}
        <Route element={<RoleRoute roles={['instructor']} />}>
          <Route path="/instructor" element={<InstructorDashboard />} />
          <Route path="/instructor/courses" element={<InstructorCoursesPage />} />
          <Route path="/instructor/courses/create" element={<CreateCoursePage />} />
          <Route path="/instructor/courses/:id/edit" element={<CreateCoursePage />} />
          <Route path="/instructor/students" element={<InstructorStudentsPage />} />
          <Route path="/instructor/assignments" element={<InstructorAssignmentsPage />} />
          <Route path="/instructor/quizzes" element={<InstructorQuizzesPage />} />
          <Route path="/instructor/analytics" element={<InstructorAnalyticsPage />} />
          <Route path="/instructor/announcements" element={<InstructorAnnouncementsPage />} />
          <Route path="/instructor/settings" element={<InstructorSettingsPage />} />
        </Route>

        {/* Admin routes */}
        <Route element={<RoleRoute roles={['admin']} />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsersPage />} />
          <Route path="/admin/students" element={<AdminStudentsPage />} />
          <Route path="/admin/instructors" element={<AdminInstructorsPage />} />
          <Route path="/admin/courses" element={<AdminCoursesPage />} />
          <Route path="/admin/categories" element={<AdminCategoriesPage />} />
          <Route path="/admin/reports" element={<AdminReportsPage />} />
          <Route path="/admin/announcements" element={<AdminAnnouncementsPage />} />
          <Route path="/admin/settings" element={<AdminSettingsPage />} />
        </Route>
      </Route>

      {/* Full-screen learn page (outside AppLayout) */}
      <Route element={<RoleRoute roles={['student', 'instructor', 'admin']} />}>
        <Route path="/learn/:courseId/:lessonId" element={<LearnPage />} />
      </Route>
    </Route>

    {/* 404 */}
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

export default AppRoutes;
