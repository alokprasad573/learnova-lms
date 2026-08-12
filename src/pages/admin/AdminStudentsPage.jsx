import AdminUsersPage from './AdminUsersPage';
// Admin Students is the same as Users page filtered to students only
// Reuse the component with a filter preset
const AdminStudentsPage = () => <AdminUsersPage defaultRole="student" />;
export default AdminStudentsPage;
