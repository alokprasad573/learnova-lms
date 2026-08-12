import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen, Users, DollarSign, Star, Plus, ChevronRight,
  TrendingUp, Clock, BarChart2,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { useAuth } from '../../context/AuthContext';
import { instructorDashboardData } from '../../data/dashboard';
import { getCoursesByInstructor } from '../../data/courses';
import StatCard from '../../components/common/StatCard';
import UserAvatar from '../../components/common/UserAvatar';
import { LoadingState } from '../../components/common/EmptyState';
import { useTheme } from '../../context/ThemeContext';

const InstructorDashboard = () => {
  const { user } = useAuth();
  const { isDark } = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setData(instructorDashboardData);
      setCourses(getCoursesByInstructor(user?.id || 'u2'));
      setIsLoading(false);
    }, 600);
  }, [user]);

  if (isLoading) return <LoadingState message="Loading dashboard..." />;

  const { stats, recentEnrollments, recentReviews, enrollmentData, revenueData, pendingSubmissions } = data;

  const chartProps = {
    grid: isDark ? '#334155' : '#f1f5f9',
    text: isDark ? '#94a3b8' : '#94a3b8',
    tooltip: { background: isDark ? '#1e293b' : '#fff', border: isDark ? '1px solid #334155' : '1px solid #e2e8f0', borderRadius: '12px', fontSize: '13px', color: isDark ? '#f1f5f9' : '#1e293b' },
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Instructor Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">Welcome back, {user?.name?.split(' ')[0]}!</p>
        </div>
        <Link to="/instructor/courses/create" className="btn-primary btn">
          <Plus className="w-4 h-4" /> Create Course
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="Total Courses" value={stats.totalCourses} icon={BookOpen} iconColor="text-primary-600" iconBg="bg-primary-50 dark:bg-primary-900/20" />
        <StatCard title="Total Students" value={stats.totalStudents.toLocaleString()} icon={Users} iconColor="text-violet-600" iconBg="bg-violet-50 dark:bg-violet-900/20" trend={12} trendLabel="this month" subtitle={`+${stats.newStudentsThisMonth} this month`} />
        <StatCard title="Total Revenue" value={`$${stats.totalRevenue.toLocaleString()}`} icon={DollarSign} iconColor="text-emerald-600" iconBg="bg-emerald-50 dark:bg-emerald-900/20" trend={8} subtitle={`$${stats.revenueThisMonth.toLocaleString()} this month`} />
        <StatCard title="Avg. Rating" value={stats.averageRating} icon={Star} iconColor="text-amber-600" iconBg="bg-amber-50 dark:bg-amber-900/20" subtitle={`${stats.totalReviews.toLocaleString()} reviews`} />
      </div>

      {/* Charts + enrollment */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="section-title mb-4 flex items-center gap-2"><Users className="w-5 h-5 text-primary-500" /> Student Enrollments</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={enrollmentData} barSize={20}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartProps.grid} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: chartProps.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: chartProps.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartProps.tooltip} formatter={(v) => [v, 'Students']} />
              <Bar dataKey="students" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card p-5">
          <h2 className="section-title mb-4 flex items-center gap-2"><DollarSign className="w-5 h-5 text-emerald-500" /> Revenue</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartProps.grid} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: chartProps.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: chartProps.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartProps.tooltip} formatter={(v) => [`$${v.toLocaleString()}`, 'Revenue']} />
              <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent enrollments */}
        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title">Recent Enrollments</h2>
            <Link to="/instructor/students" className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentEnrollments.map(e => (
              <div key={e.id} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <UserAvatar user={{ name: e.studentName, initials: e.studentInitials }} size="md" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{e.studentName}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{e.course}</p>
                </div>
                <span className="text-xs text-slate-400 dark:text-slate-500 shrink-0">{e.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pending submissions */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title text-base">Pending Reviews</h2>
            <Link to="/instructor/assignments" className="text-xs text-primary-600 dark:text-primary-400 hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {pendingSubmissions.map(s => (
              <div key={s.id} className="p-3 rounded-xl bg-amber-50/60 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800/30">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">{s.student}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{s.assignment}</p>
                <div className="flex items-center justify-between mt-1.5">
                  <span className="text-xs text-amber-600 dark:text-amber-400">{s.submitted}</span>
                  <Link to="/instructor/assignments" className="text-xs text-primary-600 dark:text-primary-400 font-medium hover:underline">Grade →</Link>
                </div>
              </div>
            ))}
          </div>

          {/* Recent reviews */}
          <div className="mt-5 border-t border-slate-100 dark:border-slate-700 pt-4">
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Recent Reviews</h3>
            {recentReviews.map(r => (
              <div key={r.id} className="mb-3 last:mb-0">
                <div className="flex items-center gap-2 mb-1">
                  <UserAvatar user={{ name: r.studentName, initials: r.studentInitials }} size="xs" />
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-200">{r.studentName}</span>
                  <div className="flex">
                    {[...Array(r.rating)].map((_, i) => <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />)}
                  </div>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Course performance table */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="section-title">Course Performance</h2>
          <Link to="/instructor/courses" className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
            Manage <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="table-header">
                <th className="text-left px-4 py-3 rounded-l-xl">Course</th>
                <th className="text-left px-4 py-3">Students</th>
                <th className="text-left px-4 py-3">Rating</th>
                <th className="text-left px-4 py-3 rounded-r-xl">Completion</th>
              </tr>
            </thead>
            <tbody>
              {data.coursePerformance.map((c) => (
                <tr key={c.name} className="table-row">
                  <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">{c.name}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{c.students.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span className="font-medium text-slate-700 dark:text-slate-200">{c.rating}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 max-w-24 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full">
                        <div className="h-full bg-primary-500 rounded-full" style={{ width: `${c.completion}%` }} />
                      </div>
                      <span className="text-xs text-slate-500 dark:text-slate-400">{c.completion}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;
