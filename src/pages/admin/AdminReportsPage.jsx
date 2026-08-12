import { useState, useEffect } from 'react';
import { FileBarChart, Download } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { adminDashboardData } from '../../data/dashboard';
import { LoadingState } from '../../components/common/EmptyState';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/common/Button';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const AdminReportsPage = () => {
  const { isDark } = useTheme();
  const { success } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const [period, setPeriod] = useState('month');

  useEffect(() => {
    setTimeout(() => { setData(adminDashboardData); setIsLoading(false); }, 500);
  }, []);

  if (isLoading) return <LoadingState message="Generating reports..." />;

  const chartStyle = {
    grid: isDark ? '#334155' : '#f1f5f9',
    text: '#94a3b8',
    tooltip: { background: isDark ? '#1e293b' : '#fff', border: isDark ? '1px solid #334155' : '1px solid #e2e8f0', borderRadius: '12px', fontSize: '13px', color: isDark ? '#f1f5f9' : '#1e293b' },
  };

  const categoryData = [
    { name: 'Web Dev', value: 35 },
    { name: 'Data Sci', value: 25 },
    { name: 'Mobile', value: 18 },
    { name: 'Design', value: 12 },
    { name: 'Other', value: 10 },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Reports</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">Platform analytics and insights</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            {['week', 'month', 'year'].map(p => (
              <button key={p} onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${period === p ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}
              >{p}</button>
            ))}
          </div>
          <Button variant="outline" size="sm" leftIcon={Download} onClick={() => success('Downloading report...')}>Export</Button>
        </div>
      </div>

      {/* Summary metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Users', value: data.stats.totalUsers.toLocaleString(), change: '+12.5%' },
          { label: 'Total Courses', value: data.stats.totalCourses, change: '+8.3%' },
          { label: 'Total Revenue', value: `$${data.stats.totalRevenue.toLocaleString()}`, change: '+15.2%' },
          { label: 'Avg. Rating', value: data.stats.avgRating, change: '+0.3' },
        ].map(m => (
          <div key={m.label} className="card p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{m.label}</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{m.value}</p>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-0.5">{m.change} vs last {period}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="section-title mb-4">User Growth</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={data.userGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartStyle.grid} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: chartStyle.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: chartStyle.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartStyle.tooltip} />
              <Line type="monotone" dataKey="students" stroke="#3b82f6" strokeWidth={2} name="Students" dot={{ fill: '#3b82f6', r: 3 }} />
              <Line type="monotone" dataKey="instructors" stroke="#8b5cf6" strokeWidth={2} name="Instructors" dot={{ fill: '#8b5cf6', r: 3 }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="card p-5">
          <h2 className="section-title mb-4">Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data.revenueData} barSize={22}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartStyle.grid} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: chartStyle.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: chartStyle.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartStyle.tooltip} formatter={v => [`$${v.toLocaleString()}`, 'Revenue']} />
              <Bar dataKey="revenue" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card p-5">
          <h2 className="section-title mb-4">Enrollments by Category</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={90} dataKey="value" paddingAngle={3}>
                {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={chartStyle.tooltip} formatter={v => [`${v}%`, 'Share']} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px', color: chartStyle.text }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="card p-5">
          <h2 className="section-title mb-4">Platform Summary</h2>
          <div className="space-y-3">
            {[
              { label: 'Total Students', value: data.stats.totalUsers - 5, color: 'bg-primary-500' },
              { label: 'Active Courses', value: data.stats.publishedCourses, color: 'bg-violet-500' },
              { label: 'Total Enrollments', value: data.stats.totalEnrollments.toLocaleString(), color: 'bg-emerald-500' },
              { label: 'Certificates Issued', value: '1,428', color: 'bg-amber-500' },
              { label: 'Support Tickets', value: '23', color: 'bg-red-500' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full shrink-0 ${item.color}`} />
                <span className="text-sm text-slate-600 dark:text-slate-400 flex-1">{item.label}</span>
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReportsPage;
