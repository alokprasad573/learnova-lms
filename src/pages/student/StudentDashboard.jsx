import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen, Award, Flame, TrendingUp, Clock, CheckCircle, ClipboardList,
  ArrowRight, Calendar, Bell, ChevronRight, BarChart2,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart,
} from 'recharts';
import { useAuth } from '../../context/AuthContext';
import { studentDashboardData, mockCertificates } from '../../data/dashboard';
import { mockCourses } from '../../data/courses';
import StatCard from '../../components/common/StatCard';
import CourseCard from '../../components/courses/CourseCard';
import ProgressBar from '../../components/common/ProgressBar';
import { LoadingState } from '../../components/common/EmptyState';
import Badge from '../../components/common/Badge';
import { useTheme } from '../../context/ThemeContext';
import clsx from 'clsx';

const urgencyColors = {
  high: 'text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400',
  medium: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400',
  low: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400',
};

const annColors = {
  info: 'border-l-primary-500 bg-primary-50/50 dark:bg-primary-900/10',
  warning: 'border-l-amber-500 bg-amber-50/50 dark:bg-amber-900/10',
  success: 'border-l-emerald-500 bg-emerald-50/50 dark:bg-emerald-900/10',
};

const StudentDashboard = () => {
  const { user } = useAuth();
  const { isDark } = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  useEffect(() => {
    // Simulate async data load
    const timer = setTimeout(() => {
      setData(studentDashboardData);
      const courses = mockCourses.filter((c) => (user?.enrolledCourses || []).includes(c.id));
      setEnrolledCourses(courses);
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [user]);

  if (isLoading) return <LoadingState message="Loading your dashboard..." />;

  const { stats, upcomingTasks, announcements, activityData, weeklyProgress } = data;
  const inProgressCourses = enrolledCourses.filter((c) => c.enrollmentProgress > 0 && c.enrollmentProgress < 100);
  const recommendedCourses = mockCourses.filter((c) => !(user?.enrolledCourses || []).includes(c.id)).slice(0, 3);

  const chartColor = isDark ? '#60a5fa' : '#3b82f6';
  const gridColor = isDark ? '#334155' : '#f1f5f9';
  const textColor = isDark ? '#94a3b8' : '#94a3b8';

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Good {getGreeting()}, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
            You're on a <span className="font-semibold text-primary-600">{stats.streak}-day</span> learning streak. Keep it up!
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800">
            <Flame className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-bold text-amber-700 dark:text-amber-400">{stats.streak} day streak</span>
          </div>
          <Link to="/courses" className="btn-primary btn text-sm">
            Explore Courses <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <StatCard
          title="Enrolled Courses"
          value={stats.enrolledCourses}
          icon={BookOpen}
          iconColor="text-primary-600"
          iconBg="bg-primary-50 dark:bg-primary-900/20"
          trend={12}
          trendLabel="this month"
        />
        <StatCard
          title="Completed"
          value={stats.completedCourses}
          icon={CheckCircle}
          iconColor="text-emerald-600"
          iconBg="bg-emerald-50 dark:bg-emerald-900/20"
        />
        <StatCard
          title="Overall Progress"
          value={`${stats.overallProgress}%`}
          icon={TrendingUp}
          iconColor="text-violet-600"
          iconBg="bg-violet-50 dark:bg-violet-900/20"
          trend={8}
          trendLabel="vs last month"
        />
        <StatCard
          title="Certificates"
          value={stats.certificatesEarned}
          icon={Award}
          iconColor="text-amber-600"
          iconBg="bg-amber-50 dark:bg-amber-900/20"
        />
        <StatCard
          title="Total Hours"
          value={`${stats.totalHours}h`}
          icon={Clock}
          iconColor="text-teal-600"
          iconBg="bg-teal-50 dark:bg-teal-900/20"
          subtitle={`${stats.quizzesCompleted} quizzes done`}
        />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Continue Learning */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="section-title">Continue Learning</h2>
              <Link to="/courses" className="text-sm text-primary-600 dark:text-primary-400 hover:underline font-medium flex items-center gap-1">
                All courses <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            {inProgressCourses.length > 0 ? (
              <div className="space-y-4">
                {inProgressCourses.map((course) => (
                  <div key={course.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                    <div className={clsx('w-14 h-14 rounded-xl shrink-0 flex items-center justify-center', course.bgColor)}>
                      <BookOpen className="w-7 h-7 text-white/60" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">{course.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">by {course.instructorName}</p>
                      <ProgressBar value={course.enrollmentProgress} showLabel size="sm" />
                    </div>
                    <Link
                      to={`/learn/${course.id}/${course.modules?.[0]?.lessons?.[0]?.id || 'l1'}`}
                      className="btn-primary btn btn-sm shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      Continue
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                <p className="text-sm text-slate-500 dark:text-slate-400">No courses in progress</p>
                <Link to="/courses" className="mt-3 btn-primary btn btn-sm inline-flex">Browse Courses</Link>
              </div>
            )}
          </div>

          {/* Activity Chart */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="section-title flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-primary-500" />
                This Week's Activity
              </h2>
              <span className="text-xs text-slate-400 dark:text-slate-500">Minutes spent learning</span>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={activityData} barSize={24}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="day" tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: isDark ? '#1e293b' : '#fff',
                    border: isDark ? '1px solid #334155' : '1px solid #e2e8f0',
                    borderRadius: '12px',
                    fontSize: '13px',
                    color: isDark ? '#f1f5f9' : '#1e293b',
                  }}
                  formatter={(v) => [`${v} min`, 'Learning time']}
                />
                <Bar dataKey="minutes" fill={chartColor} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Weekly Progress Chart */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="section-title">Learning Progress</h2>
              <span className="text-xs text-slate-400 dark:text-slate-500">Hours per week</span>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={weeklyProgress}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={chartColor} stopOpacity={0.15} />
                    <stop offset="95%" stopColor={chartColor} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="week" tick={{ fill: textColor, fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: textColor, fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: isDark ? '#1e293b' : '#fff',
                    border: isDark ? '1px solid #334155' : '1px solid #e2e8f0',
                    borderRadius: '12px',
                    fontSize: '13px',
                    color: isDark ? '#f1f5f9' : '#1e293b',
                  }}
                  formatter={(v) => [`${v}h`, 'Hours']}
                />
                <Area type="monotone" dataKey="hours" stroke={chartColor} strokeWidth={2} fill="url(#colorHours)" dot={{ fill: chartColor, r: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Upcoming Tasks */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="section-title text-base">Upcoming Tasks</h2>
              <Link to="/assignments" className="text-xs text-primary-600 dark:text-primary-400 hover:underline font-medium">View all</Link>
            </div>
            <div className="space-y-2.5">
              {upcomingTasks.slice(0, 4).map((task) => (
                <div key={task.id} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <div className={clsx('p-1.5 rounded-lg shrink-0', urgencyColors[task.urgency])}>
                    {task.type === 'quiz' ? <ClipboardList className="w-3.5 h-3.5" /> : <Calendar className="w-3.5 h-3.5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 line-clamp-1">{task.title}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 truncate">{task.course}</p>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
                      Due {formatDate(task.dueDate)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Announcements */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="section-title text-base flex items-center gap-2">
                <Bell className="w-4 h-4 text-primary-500" />
                Announcements
              </h2>
              {announcements.filter((a) => a.isNew).length > 0 && (
                <Badge variant="blue">{announcements.filter((a) => a.isNew).length} new</Badge>
              )}
            </div>
            <div className="space-y-2.5">
              {announcements.slice(0, 3).map((ann) => (
                <div
                  key={ann.id}
                  className={clsx('p-3 rounded-xl border-l-4', annColors[ann.type])}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">{ann.title}</p>
                    {ann.isNew && <Badge variant="blue" className="shrink-0">New</Badge>}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{ann.message}</p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1.5">{formatDate(ann.date)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certificate preview */}
          {mockCertificates.length > 0 && (
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="section-title text-base">My Certificates</h2>
                <Link to="/certificates" className="text-xs text-primary-600 dark:text-primary-400 hover:underline font-medium">View all</Link>
              </div>
              {mockCertificates.map((cert) => (
                <div
                  key={cert.id}
                  className={clsx(
                    'rounded-xl p-4 text-white',
                    'bg-gradient-to-br', cert.color
                  )}
                >
                  <div className="flex items-start justify-between mb-3">
                    <Award className="w-6 h-6 text-white/80" />
                    <span className="text-xs bg-white/20 px-2 py-0.5 rounded-lg font-medium">Certificate</span>
                  </div>
                  <p className="text-sm font-bold leading-tight mb-1">{cert.courseName}</p>
                  <p className="text-xs text-white/70">Completed {formatDate(cert.completedDate)}</p>
                  <div className="mt-3 flex gap-2">
                    <Link
                      to="/certificates"
                      className="flex-1 text-center py-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-xs font-medium transition-colors"
                    >
                      View →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recommended Courses */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="section-title">Recommended for You</h2>
          <Link to="/courses" className="text-sm text-primary-600 dark:text-primary-400 hover:underline font-medium flex items-center gap-1">
            Browse all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {recommendedCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
};

// Helpers
const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'morning';
  if (hour < 17) return 'afternoon';
  return 'evening';
};

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export default StudentDashboard;
