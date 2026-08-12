import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import {
  User, Mail, Phone, MapPin, Globe, Edit2, Save, X, Lock, Eye, EyeOff,
  BookOpen, Award, Clock, TrendingUp,
} from 'lucide-react';
import { mockCourses } from '../../data/courses';
import { studentDashboardData } from '../../data/dashboard';
import UserAvatar from '../../components/common/UserAvatar';
import Button from '../../components/common/Button';
import ProgressBar from '../../components/common/ProgressBar';
import { StatusBadge } from '../../components/common/Badge';
import clsx from 'clsx';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const { success, error: toastError } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [form, setForm] = useState({ name: user?.name || '', bio: user?.bio || '', phone: user?.phone || '', location: user?.location || '', website: user?.website || '' });
  const [isSaving, setIsSaving] = useState(false);
  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' });
  const [showPw, setShowPw] = useState({ current: false, new: false, confirm: false });
  const [changingPw, setChangingPw] = useState(false);
  const [pwError, setPwError] = useState('');

  const enrolledCourses = mockCourses.filter(c => (user?.enrolledCourses || []).includes(c.id));
  const completedCourses = mockCourses.filter(c => (user?.completedCourses || []).includes(c.id));
  const stats = studentDashboardData.stats;

  const handleSave = async () => {
    if (!form.name.trim()) { toastError('Name is required.'); return; }
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 600));
    updateUser({ name: form.name, bio: form.bio, phone: form.phone, location: form.location, website: form.website });
    success('Profile updated successfully!');
    setIsEditing(false);
    setIsSaving(false);
  };

  const handleChangePw = async () => {
    setPwError('');
    if (!pwForm.current) { setPwError('Please enter your current password.'); return; }
    if (pwForm.current !== 'password') { setPwError('Current password is incorrect.'); return; }
    if (pwForm.newPw.length < 8) { setPwError('New password must be at least 8 characters.'); return; }
    if (pwForm.newPw !== pwForm.confirm) { setPwError('Passwords do not match.'); return; }
    setChangingPw(true);
    await new Promise(r => setTimeout(r, 700));
    success('Password changed successfully!');
    setPwForm({ current: '', newPw: '', confirm: '' });
    setChangingPw(false);
  };

  const tabs = ['overview', 'courses', 'security'];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Profile header */}
      <div className="card p-6 mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="relative">
            <UserAvatar user={user} size="2xl" />
            <button className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-primary-600 flex items-center justify-center border-2 border-white dark:border-slate-800 hover:bg-primary-700 transition-colors">
              <Edit2 className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{user?.name}</h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm">{user?.email}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <StatusBadge status={user?.role} />
                  <span className="text-xs text-slate-400 dark:text-slate-500">Joined {user?.joined}</span>
                </div>
              </div>
              {!isEditing ? (
                <Button variant="outline" size="sm" leftIcon={Edit2} onClick={() => setIsEditing(true)}>Edit Profile</Button>
              ) : (
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" leftIcon={X} onClick={() => setIsEditing(false)}>Cancel</Button>
                  <Button size="sm" leftIcon={Save} onClick={handleSave} isLoading={isSaving}>Save</Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Edit form */}
        {isEditing && (
          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Full Name</label>
              <input className="input" value={form.name} onChange={e => setForm(p => ({...p, name: e.target.value}))} placeholder="Your name" />
            </div>
            <div>
              <label className="label">Phone</label>
              <input className="input" value={form.phone} onChange={e => setForm(p => ({...p, phone: e.target.value}))} placeholder="+1 (555) 000-0000" />
            </div>
            <div>
              <label className="label">Location</label>
              <input className="input" value={form.location} onChange={e => setForm(p => ({...p, location: e.target.value}))} placeholder="City, Country" />
            </div>
            <div>
              <label className="label">Website</label>
              <input className="input" value={form.website} onChange={e => setForm(p => ({...p, website: e.target.value}))} placeholder="https://yoursite.com" />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Bio</label>
              <textarea className="input resize-none" rows={3} value={form.bio} onChange={e => setForm(p => ({...p, bio: e.target.value}))} placeholder="Tell us about yourself..." />
            </div>
          </div>
        )}

        {/* Info display */}
        {!isEditing && (
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: Mail, value: user?.email },
              { icon: Phone, value: user?.phone || 'Not set' },
              { icon: MapPin, value: user?.location || 'Not set' },
              { icon: Globe, value: user?.website || 'Not set' },
            ].map(({ icon: Icon, value }) => (
              <div key={value} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <Icon className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="truncate">{value}</span>
              </div>
            ))}
          </div>
        )}
        {user?.bio && !isEditing && (
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-700 pt-3">{user.bio}</p>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-6 w-fit">
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={clsx(
              'px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-all',
              activeTab === tab ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
            )}
          >{tab}</button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'overview' && (
        <div className="space-y-5">
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: BookOpen, label: 'Enrolled', value: stats.enrolledCourses, color: 'text-primary-600 bg-primary-50 dark:bg-primary-900/20' },
              { icon: Award, label: 'Completed', value: stats.completedCourses, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20' },
              { icon: Clock, label: 'Hours Learned', value: `${stats.totalHours}h`, color: 'text-violet-600 bg-violet-50 dark:bg-violet-900/20' },
              { icon: TrendingUp, label: 'Certificates', value: stats.certificatesEarned, color: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20' },
            ].map(s => (
              <div key={s.label} className="card p-4 flex items-center gap-3">
                <div className={clsx('p-2.5 rounded-xl', s.color)}>
                  <s.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xl font-bold text-slate-900 dark:text-white">{s.value}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="card p-5">
            <h3 className="section-title mb-3">Overall Progress</h3>
            <ProgressBar value={stats.overallProgress} showLabel label="Course completion rate" size="md" />
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{stats.streak} days</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Current streak 🔥</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{stats.quizzesCompleted}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Quizzes completed</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'courses' && (
        <div className="space-y-5">
          {enrolledCourses.length > 0 ? (
            <div className="card p-5">
              <h3 className="section-title mb-4">Enrolled Courses ({enrolledCourses.length})</h3>
              <div className="space-y-3">
                {enrolledCourses.map(course => (
                  <div key={course.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className={clsx('w-12 h-12 rounded-xl flex items-center justify-center shrink-0', course.bgColor)}>
                      <BookOpen className="w-6 h-6 text-white/60" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">{course.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-1.5">by {course.instructorName}</p>
                      <ProgressBar value={course.enrollmentProgress} size="xs" />
                    </div>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 shrink-0">{course.enrollmentProgress}%</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="card p-8 text-center">
              <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 dark:text-slate-400">No courses enrolled yet.</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'security' && (
        <div className="card p-6 max-w-md">
          <h3 className="section-title mb-5 flex items-center gap-2">
            <Lock className="w-5 h-5 text-primary-500" />
            Change Password
          </h3>

          {pwError && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 text-sm text-red-700 dark:text-red-400">
              {pwError}
            </div>
          )}

          <div className="space-y-4">
            {[
              { key: 'current', label: 'Current Password', placeholder: '••••••••' },
              { key: 'newPw', label: 'New Password', placeholder: 'Min. 8 characters' },
              { key: 'confirm', label: 'Confirm New Password', placeholder: 'Repeat new password' },
            ].map(({ key, label, placeholder }) => (
              <div key={key}>
                <label className="label">{label}</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <input
                    type={showPw[key] ? 'text' : 'password'}
                    value={pwForm[key]}
                    onChange={e => setPwForm(p => ({ ...p, [key]: e.target.value }))}
                    placeholder={placeholder}
                    className="input pl-10 pr-10"
                  />
                  <button type="button" onClick={() => setShowPw(p => ({ ...p, [key]: !p[key] }))}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                    {showPw[key] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            ))}
            <Button fullWidth onClick={handleChangePw} isLoading={changingPw} leftIcon={Lock}>
              Update Password
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
