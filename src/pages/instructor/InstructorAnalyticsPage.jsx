import { useState, useEffect } from 'react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import { instructorDashboardData } from '../../data/dashboard';
import { LoadingState } from '../../components/common/EmptyState';
import { useTheme } from '../../context/ThemeContext';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const InstructorAnalyticsPage = () => {
  const { isDark } = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    setTimeout(() => { setData(instructorDashboardData); setIsLoading(false); }, 500);
  }, []);

  if (isLoading) return <LoadingState message="Loading analytics..." />;

  const chartStyle = {
    grid: isDark ? '#334155' : '#f1f5f9',
    text: isDark ? '#94a3b8' : '#94a3b8',
    tooltip: { background: isDark ? '#1e293b' : '#fff', border: isDark ? '1px solid #334155' : '1px solid #e2e8f0', borderRadius: '12px', fontSize: '13px', color: isDark ? '#f1f5f9' : '#1e293b' },
  };

  const quizData = [
    { name: 'JS Fundamentals', attempts: 245, avgScore: 78, passRate: 82 },
    { name: 'React Hooks', attempts: 189, avgScore: 71, passRate: 74 },
    { name: 'CSS Flexbox', attempts: 312, avgScore: 85, passRate: 91 },
  ];

  const ratingDist = [
    { name: '5 Stars', value: 68 }, { name: '4 Stars', value: 22 },
    { name: '3 Stars', value: 7 }, { name: '2 Stars', value: 2 }, { name: '1 Star', value: 1 },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Analytics</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">Performance insights for your courses</p>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Students', value: data.stats.totalStudents.toLocaleString(), change: '+12%' },
          { label: 'Total Revenue', value: `$${data.stats.totalRevenue.toLocaleString()}`, change: '+8%' },
          { label: 'Avg. Rating', value: data.stats.averageRating, change: '+0.2' },
          { label: 'Total Reviews', value: data.stats.totalReviews.toLocaleString(), change: '+15%' },
        ].map(m => (
          <div key={m.label} className="card p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{m.label}</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{m.value}</p>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-0.5">{m.change} this month</p>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="section-title mb-4">Monthly Enrollments</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data.enrollmentData} barSize={22}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartStyle.grid} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: chartStyle.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: chartStyle.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartStyle.tooltip} formatter={v => [v, 'Students']} />
              <Bar dataKey="students" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card p-5">
          <h2 className="section-title mb-4">Monthly Revenue</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={data.revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartStyle.grid} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: chartStyle.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: chartStyle.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartStyle.tooltip} formatter={v => [`$${v.toLocaleString()}`, 'Revenue']} />
              <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2.5} dot={{ fill: '#10b981', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quiz performance */}
        <div className="card p-5">
          <h2 className="section-title mb-4">Quiz Performance</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={quizData} barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartStyle.grid} vertical={false} />
              <XAxis dataKey="name" tick={{ fill: chartStyle.text, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: chartStyle.text, fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={chartStyle.tooltip} />
              <Bar dataKey="avgScore" fill="#3b82f6" name="Avg Score %" radius={[4, 4, 0, 0]} />
              <Bar dataKey="passRate" fill="#10b981" name="Pass Rate %" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Rating distribution */}
        <div className="card p-5">
          <h2 className="section-title mb-4">Rating Distribution</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={ratingDist} cx="50%" cy="50%" innerRadius={50} outerRadius={90} dataKey="value" paddingAngle={3}>
                {ratingDist.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={chartStyle.tooltip} formatter={v => [`${v}%`, 'Percentage']} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px', color: chartStyle.text }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Course performance table */}
      <div className="card p-5">
        <h2 className="section-title mb-4">Course Performance Summary</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="table-header">
                <th className="text-left px-4 py-3 rounded-l-xl">Course</th>
                <th className="text-left px-4 py-3">Students</th>
                <th className="text-left px-4 py-3">Rating</th>
                <th className="text-left px-4 py-3">Completion</th>
                <th className="text-left px-4 py-3 rounded-r-xl">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {data.coursePerformance.map(c => (
                <tr key={c.name} className="table-row">
                  <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">{c.name}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{c.students.toLocaleString()}</td>
                  <td className="px-4 py-3 text-amber-600 dark:text-amber-400 font-medium">⭐ {c.rating}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full">
                        <div className="h-full bg-primary-500 rounded-full" style={{ width: `${c.completion}%` }} />
                      </div>
                      <span className="text-xs text-slate-500">{c.completion}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-emerald-600 dark:text-emerald-400 font-medium">
                    ${(c.students * 45).toLocaleString()}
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

export default InstructorAnalyticsPage;
