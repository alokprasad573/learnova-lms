import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users, BookOpen, DollarSign, TrendingUp, ChevronRight, AlertTriangle, UserCheck,
  ActivitySquare, Star,
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { adminDashboardData } from '../../data/dashboard';
import { LoadingState } from '../../components/common/EmptyState';
import StatCard from '../../components/common/StatCard';
import UserAvatar from '../../components/common/UserAvatar';
import { StatusBadge } from '../../components/common/Badge';
import { useTheme } from '../../context/ThemeContext';

const AdminDashboard = () => {
  const { isDark } = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    setTimeout(() => { setData(adminDashboardData); setIsLoading(false); }, 600);
  }, []);

  if (isLoading) return <LoadingState message="Loading admin dashboard..." />;

  const { stats, userGrowth, revenueData, recentUsers, recentCourses, alerts } = data;

  const chartStyle = {
    grid: isDark ? '#334155' : '#f1f5f9',
    text: '#94a3b8',
    tooltip: { background: isDark ? '#1e293b' : '#fff', border: isDark ? '1px solid #334155' : '1px solid #e2e8f0', borderRadius: '12px', fontSize: '13px', color: isDark ? '#f1f5f9' : '#1e293b' },
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">Platform overview and management</p>
      </div>

      {/* Alerts */}
      {alerts?.length > 0 && (
        <div className="space-y-2">
          {alerts.map(alert => (
            <div key={alert.id} className={`flex items-start gap-3 p-4 rounded-xl border ${
              alert.type === 'warning' ? 'bg-amber-50 border-amber-200 dark:bg-amber-900/20 dark:border-amber-800' :
              'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800'
            }`}>
              <AlertTriangle className={`w-4 h-4 shrink-0 mt-0.5 ${alert.type === 'warning' ? 'text-amber-500' : 'text-red-500'}`} />
              <div>
                <p className={`text-sm font-medium ${alert.type === 'warning' ? 'text-amber-700 dark:text-amber-400' : 'text-red-700 dark:text-red-400'}`}>{alert.title}</p>
                <p className={`text-xs mt-0.5 ${alert.type === 'warning' ? 'text-amber-600 dark:text-amber-500' : 'text-red-600 dark:text-red-500'}`}>{alert.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="Total Users" value={stats.totalUsers.toLocaleString()} icon={Users} iconColor="text-primary-600" iconBg="bg-primary-50 dark:bg-primary-900/20" trend={stats.newUsersThisMonth} subtitle={`+${stats.newUsersThisMonth} this month`} />
        <StatCard title="Total Courses" value={stats.totalCourses} icon={BookOpen} iconColor="text-violet-600" iconBg="bg-violet-50 dark:bg-violet-900/20" subtitle={`${stats.publishedCourses} published`} />
        <StatCard title="Monthly Revenue" value={`$${stats.monthlyRevenue.toLocaleString()}`} icon={DollarSign} iconColor="text-emerald-600" iconBg="bg-emerald-50 dark:bg-emerald-900/20" trend={8} subtitle={`$${stats.totalRevenue.toLocaleString()} total`} />
        <StatCard title="Total Enrollments" value={stats.totalEnrollments.toLocaleString()} icon={TrendingUp} iconColor="text-amber-600" iconBg="bg-amber-50 dark:bg-amber-900/20" trend={15} subtitle={`Avg ${stats.avgRating} rating`} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="section-title mb-4">User Growth</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={userGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartStyle.grid} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: chartStyle.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: chartStyle.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartStyle.tooltip} formatter={v => [v.toLocaleString(), 'Users']} />
              <Line type="monotone" dataKey="students" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 3 }} name="Students" />
              <Line type="monotone" dataKey="instructors" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6', r: 3 }} name="Instructors" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="card p-5">
          <h2 className="section-title mb-4">Revenue Overview</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={revenueData} barSize={20}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartStyle.grid} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: chartStyle.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: chartStyle.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartStyle.tooltip} formatter={v => [`$${v.toLocaleString()}`, 'Revenue']} />
              <Bar dataKey="revenue" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Users */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title">Recent Users</h2>
            <Link to="/admin/users" className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">View all <ChevronRight className="w-4 h-4" /></Link>
          </div>
          <div className="space-y-3">
            {recentUsers.map(u => (
              <div key={u.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <UserAvatar user={{ name: u.name, initials: u.initials }} size="md" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{u.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{u.email}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <StatusBadge status={u.role} />
                  <span className="text-xs text-slate-400 dark:text-slate-500">{u.joined}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Courses */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title">Recent Courses</h2>
            <Link to="/admin/courses" className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">View all <ChevronRight className="w-4 h-4" /></Link>
          </div>
          <div className="space-y-3">
            {recentCourses.map(c => (
              <div key={c.id} className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${c.bgColor}`}>
                  <BookOpen className="w-5 h-5 text-white/60" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{c.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <p className="text-xs text-slate-500 dark:text-slate-400">{c.instructor}</p>
                    <span className="text-xs text-amber-500 flex items-center gap-0.5"><Star className="w-3 h-3 fill-amber-400" />{c.rating}</span>
                  </div>
                </div>
                <StatusBadge status={c.status} className="shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: UserCheck, label: 'Approve Instructors', count: 3, to: '/admin/instructors', color: 'text-primary-600 bg-primary-50 dark:bg-primary-900/20' },
          { icon: BookOpen, label: 'Review Courses', count: 5, to: '/admin/courses', color: 'text-violet-600 bg-violet-50 dark:bg-violet-900/20' },
          { icon: ActivitySquare, label: 'View Reports', count: null, to: '/admin/reports', color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20' },
          { icon: AlertTriangle, label: 'Support Tickets', count: 2, to: '/admin/settings', color: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20' },
        ].map(({ icon: Icon, label, count, to, color }) => (
          <Link key={label} to={to} className="card p-4 flex items-center gap-3 hover:shadow-md transition-shadow">
            <div className={`p-2.5 rounded-xl ${color}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</p>
              {count && <p className="text-xs text-amber-600 dark:text-amber-400 font-medium">{count} pending</p>}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
