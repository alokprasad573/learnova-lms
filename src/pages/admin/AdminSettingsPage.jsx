import { useState } from 'react';
import { Settings, Globe, Lock, Bell, Palette, Save } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/common/Button';
import clsx from 'clsx';

const AdminSettingsPage = () => {
  const { success } = useToast();
  const [settings, setSettings] = useState({
    platformName: 'Learnova', tagline: 'Transform your learning journey', contactEmail: 'admin@learnova.com',
    maintenanceMode: false, allowRegistration: true, requireEmailVerification: false, autoApproveInstructors: false,
    maxUploadSize: 500, defaultCurrency: 'USD', platformFee: 30,
  });
  const [isSaving, setIsSaving] = useState(false);
  const [activeSection, setActiveSection] = useState('general');

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 700));
    success('Settings saved successfully!');
    setIsSaving(false);
  };

  const Toggle = ({ value, onToggle, label, desc }) => (
    <div className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-700 last:border-0">
      <div>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</p>
        {desc && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{desc}</p>}
      </div>
      <button
        onClick={onToggle}
        className={`relative w-11 h-6 rounded-full transition-colors ${value ? 'bg-primary-600' : 'bg-slate-200 dark:bg-slate-700'}`}
        role="switch" aria-checked={value}
      >
        <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${value ? 'translate-x-5' : 'translate-x-0'}`} />
      </button>
    </div>
  );

  const sections = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'payments', label: 'Payments', icon: Settings },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Platform Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">Manage Learnova platform configuration</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar nav */}
        <div className="w-full md:w-48 shrink-0">
          <nav className="space-y-1">
            {sections.map(s => (
              <button key={s.id} onClick={() => setActiveSection(s.id)}
                className={clsx(
                  'w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-left',
                  activeSection === s.id
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                )}
              >
                <s.icon className="w-4 h-4" />{s.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-5">
          {activeSection === 'general' && (
            <div className="card p-6">
              <h2 className="section-title mb-5 flex items-center gap-2"><Globe className="w-5 h-5 text-primary-500" /> General Settings</h2>
              <div className="space-y-4">
                {[
                  { key: 'platformName', label: 'Platform Name', placeholder: 'Learnova' },
                  { key: 'tagline', label: 'Tagline', placeholder: 'Your platform tagline' },
                  { key: 'contactEmail', label: 'Contact Email', placeholder: 'admin@learnova.com', type: 'email' },
                ].map(f => (
                  <div key={f.key}>
                    <label className="label">{f.label}</label>
                    <input type={f.type || 'text'} className="input" value={settings[f.key]}
                      onChange={e => setSettings(p => ({...p, [f.key]: e.target.value}))}
                      placeholder={f.placeholder} />
                  </div>
                ))}
                <Toggle value={settings.maintenanceMode} label="Maintenance Mode" desc="Prevent users from accessing the platform while you make updates."
                  onToggle={() => setSettings(p => ({...p, maintenanceMode: !p.maintenanceMode}))} />
              </div>
            </div>
          )}

          {activeSection === 'security' && (
            <div className="card p-6">
              <h2 className="section-title mb-5 flex items-center gap-2"><Lock className="w-5 h-5 text-primary-500" /> Security Settings</h2>
              <Toggle value={settings.allowRegistration} label="Allow Registration" desc="Enable or disable new user registration."
                onToggle={() => setSettings(p => ({...p, allowRegistration: !p.allowRegistration}))} />
              <Toggle value={settings.requireEmailVerification} label="Require Email Verification" desc="Users must verify their email before accessing the platform."
                onToggle={() => setSettings(p => ({...p, requireEmailVerification: !p.requireEmailVerification}))} />
              <Toggle value={settings.autoApproveInstructors} label="Auto-approve Instructors" desc="Automatically approve new instructor applications."
                onToggle={() => setSettings(p => ({...p, autoApproveInstructors: !p.autoApproveInstructors}))} />
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="card p-6">
              <h2 className="section-title mb-5 flex items-center gap-2"><Bell className="w-5 h-5 text-primary-500" /> Notification Settings</h2>
              {[
                { key: 'newUser', label: 'New User Registration', desc: 'Notify admin when a new user registers.' },
                { key: 'newCourse', label: 'New Course Submitted', desc: 'Notify admin when an instructor submits a course for review.' },
                { key: 'reportGenerated', label: 'Weekly Report', desc: 'Send weekly platform summary to admin email.' },
              ].map(({ key, label, desc }) => (
                <Toggle key={key} value={true} label={label} desc={desc} onToggle={() => success('Notification preference updated!')} />
              ))}
            </div>
          )}

          {activeSection === 'payments' && (
            <div className="card p-6">
              <h2 className="section-title mb-5 flex items-center gap-2"><Settings className="w-5 h-5 text-primary-500" /> Payment Settings</h2>
              <div className="space-y-4">
                <div>
                  <label className="label">Default Currency</label>
                  <select className="input" value={settings.defaultCurrency}
                    onChange={e => setSettings(p => ({...p, defaultCurrency: e.target.value}))}>
                    <option value="USD">USD – US Dollar</option>
                    <option value="EUR">EUR – Euro</option>
                    <option value="GBP">GBP – British Pound</option>
                    <option value="INR">INR – Indian Rupee</option>
                  </select>
                </div>
                <div>
                  <label className="label">Platform Fee (%)</label>
                  <div className="relative">
                    <input type="number" className="input pr-8" min="0" max="100" value={settings.platformFee}
                      onChange={e => setSettings(p => ({...p, platformFee: e.target.value}))} />
                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">%</span>
                  </div>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Percentage of each course sale retained by the platform.</p>
                </div>
                <div>
                  <label className="label">Max Upload Size (MB)</label>
                  <input type="number" className="input" min="1" max="2000" value={settings.maxUploadSize}
                    onChange={e => setSettings(p => ({...p, maxUploadSize: e.target.value}))} />
                </div>
              </div>
            </div>
          )}

          <Button fullWidth onClick={handleSave} isLoading={isSaving} leftIcon={Save}>
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AdminSettingsPage;
