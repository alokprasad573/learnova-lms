import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import UserAvatar from '../../components/common/UserAvatar';
import Button from '../../components/common/Button';
import { Save, Bell, Globe, Shield } from 'lucide-react';

const InstructorSettingsPage = () => {
  const { user, updateUser } = useAuth();
  const { success } = useToast();
  const [form, setForm] = useState({ name: user?.name || '', bio: user?.bio || '', website: user?.website || '', location: user?.location || '' });
  const [isSaving, setIsSaving] = useState(false);
  const [notifs, setNotifs] = useState({ newEnrollment: true, newReview: true, assignmentSubmission: true, quizAttempt: false, newsletter: false });

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 600));
    updateUser(form);
    success('Settings saved!');
    setIsSaving(false);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>

      {/* Profile */}
      <div className="card p-6">
        <h2 className="section-title mb-5 flex items-center gap-2"><Shield className="w-5 h-5 text-primary-500" /> Profile Settings</h2>
        <div className="flex items-center gap-4 mb-5">
          <UserAvatar user={user} size="xl" />
          <div>
            <p className="font-semibold text-slate-800 dark:text-slate-100">{user?.name}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          {[
            { key: 'name', label: 'Display Name', placeholder: 'Your name' },
            { key: 'website', label: 'Website', placeholder: 'https://yoursite.com' },
            { key: 'location', label: 'Location', placeholder: 'City, Country' },
          ].map(({ key, label, placeholder }) => (
            <div key={key}>
              <label className="label">{label}</label>
              <input className="input" value={form[key]} onChange={e => setForm(p => ({...p, [key]: e.target.value}))} placeholder={placeholder} />
            </div>
          ))}
        </div>
        <div className="mb-4">
          <label className="label">Bio</label>
          <textarea className="input resize-none" rows={3} value={form.bio} onChange={e => setForm(p => ({...p, bio: e.target.value}))} placeholder="Tell students about yourself..." />
        </div>
        <Button leftIcon={Save} onClick={handleSave} isLoading={isSaving}>Save Changes</Button>
      </div>

      {/* Notifications */}
      <div className="card p-6">
        <h2 className="section-title mb-5 flex items-center gap-2"><Bell className="w-5 h-5 text-primary-500" /> Notification Preferences</h2>
        <div className="space-y-4">
          {[
            { key: 'newEnrollment', label: 'New Enrollment', desc: 'When a student enrolls in your course' },
            { key: 'newReview', label: 'New Review', desc: 'When a student leaves a review' },
            { key: 'assignmentSubmission', label: 'Assignment Submission', desc: 'When a student submits an assignment' },
            { key: 'quizAttempt', label: 'Quiz Attempt', desc: 'When a student completes a quiz' },
            { key: 'newsletter', label: 'Platform Newsletter', desc: 'News and updates from Learnova' },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{desc}</p>
              </div>
              <button
                onClick={() => setNotifs(p => ({...p, [key]: !p[key]}))}
                className={`relative w-11 h-6 rounded-full transition-colors ${notifs[key] ? 'bg-primary-600' : 'bg-slate-200 dark:bg-slate-700'}`}
                role="switch" aria-checked={notifs[key]}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${notifs[key] ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>
          ))}
        </div>
        <Button className="mt-4" leftIcon={Save} onClick={() => success('Notification preferences saved!')}>Save Preferences</Button>
      </div>
    </div>
  );
};

export default InstructorSettingsPage;
