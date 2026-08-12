import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, BookOpen, GraduationCap, ClipboardList, Award, User, Users,
  PlusCircle, BarChart3, Megaphone, Settings, Shield, Tag, FileBarChart,
  Video, ChevronLeft, ChevronRight,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import clsx from 'clsx';

// Navigation items per role
const studentNav = [
  { label: 'Dashboard', icon: LayoutDashboard, to: '/dashboard' },
  { label: 'My Courses', icon: BookOpen, to: '/courses' },
  { label: 'Quizzes', icon: ClipboardList, to: '/quizzes' },
  { label: 'Assignments', icon: GraduationCap, to: '/assignments' },
  { label: 'Certificates', icon: Award, to: '/certificates' },
  { label: 'Profile', icon: User, to: '/profile' },
];

const instructorNav = [
  { label: 'Dashboard', icon: LayoutDashboard, to: '/instructor' },
  { label: 'My Courses', icon: BookOpen, to: '/instructor/courses' },
  { label: 'Create Course', icon: PlusCircle, to: '/instructor/courses/create' },
  { label: 'Students', icon: Users, to: '/instructor/students' },
  { label: 'Assignments', icon: ClipboardList, to: '/instructor/assignments' },
  { label: 'Quizzes', icon: Video, to: '/instructor/quizzes' },
  { label: 'Analytics', icon: BarChart3, to: '/instructor/analytics' },
  { label: 'Announcements', icon: Megaphone, to: '/instructor/announcements' },
  { label: 'Settings', icon: Settings, to: '/instructor/settings' },
];

const adminNav = [
  { label: 'Dashboard', icon: LayoutDashboard, to: '/admin' },
  { label: 'Users', icon: Users, to: '/admin/users' },
  { label: 'Students', icon: GraduationCap, to: '/admin/students' },
  { label: 'Instructors', icon: User, to: '/admin/instructors' },
  { label: 'Courses', icon: BookOpen, to: '/admin/courses' },
  { label: 'Categories', icon: Tag, to: '/admin/categories' },
  { label: 'Reports', icon: FileBarChart, to: '/admin/reports' },
  { label: 'Announcements', icon: Megaphone, to: '/admin/announcements' },
  { label: 'Settings', icon: Settings, to: '/admin/settings' },
];

const roleNavMap = {
  student: studentNav,
  instructor: instructorNav,
  admin: adminNav,
};

const roleBadgeMap = {
  student: { label: 'Student', color: 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400' },
  instructor: { label: 'Instructor', color: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400' },
  admin: { label: 'Admin', color: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' },
};

const Sidebar = ({ isCollapsed, onToggleCollapse, onClose }) => {
  const { user } = useAuth();
  const location = useLocation();
  const navItems = roleNavMap[user?.role] || studentNav;
  const roleBadge = roleBadgeMap[user?.role];

  return (
    <aside
      className={clsx(
        'h-full bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800',
        'flex flex-col transition-all duration-300 ease-in-out',
        isCollapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Brand */}
      <div className={clsx(
        'h-16 flex items-center border-b border-slate-100 dark:border-slate-800 shrink-0',
        isCollapsed ? 'justify-center px-2' : 'px-4 gap-3'
      )}>
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center shrink-0">
          <span className="text-white font-bold text-sm">L</span>
        </div>
        {!isCollapsed && (
          <span className="font-bold text-slate-900 dark:text-white text-lg">
            Learn<span className="text-primary-600">ova</span>
          </span>
        )}
      </div>

      {/* Nav items */}
      <nav className="flex-1 overflow-y-auto scrollbar-hide py-3 px-2" aria-label="Main navigation">
        {!isCollapsed && (
          <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            {user?.role === 'admin' ? 'Administration' : user?.role === 'instructor' ? 'Teaching' : 'Learning'}
          </p>
        )}
        <ul className="space-y-0.5">
          {navItems.map((item) => {
            const isActive = item.to === '/dashboard'
              ? location.pathname === '/dashboard'
              : item.to === '/instructor'
              ? location.pathname === '/instructor'
              : item.to === '/admin'
              ? location.pathname === '/admin'
              : location.pathname.startsWith(item.to);

            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/instructor' || item.to === '/admin' || item.to === '/dashboard'}
                  onClick={onClose}
                  className={clsx(
                    'flex items-center rounded-xl text-sm font-medium transition-all duration-150',
                    'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset',
                    isCollapsed ? 'justify-center p-2.5' : 'gap-3 px-3 py-2.5',
                    isActive
                      ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                  )}
                  title={isCollapsed ? item.label : undefined}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <item.icon className={clsx('shrink-0', isCollapsed ? 'w-5 h-5' : 'w-4.5 h-4.5 w-[18px] h-[18px]')} />
                  {!isCollapsed && <span>{item.label}</span>}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Role badge + collapse toggle */}
      <div className="border-t border-slate-100 dark:border-slate-800 p-3 space-y-2 shrink-0">
        {!isCollapsed && roleBadge && (
          <div className={clsx('flex items-center gap-2 px-3 py-2 rounded-xl', roleBadge.color)}>
            <Shield className="w-3.5 h-3.5 shrink-0" />
            <span className="text-xs font-semibold">{roleBadge.label} Account</span>
          </div>
        )}
        {/* Collapse toggle (desktop only) */}
        <button
          onClick={onToggleCollapse}
          className="hidden lg:flex w-full items-center justify-center p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
