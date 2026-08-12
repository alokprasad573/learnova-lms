import { useState } from 'react';
import { Plus, Megaphone } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';

const ANNOUNCEMENTS = [
  { id: 1, title: 'Platform Maintenance Scheduled', message: 'Learnova will be undergoing scheduled maintenance on Saturday, December 14th from 2:00 AM to 4:00 AM UTC. During this time, the platform will be temporarily unavailable.', date: '2024-12-10', type: 'warning', target: 'All Users' },
  { id: 2, title: 'New Year Learning Challenge', message: "Start 2025 with a learning challenge! Complete any 3 courses before January 31st and earn a special 'New Year Learner' badge.", date: '2024-12-05', type: 'info', target: 'Students' },
  { id: 3, title: 'Instructor Workshop: Advanced Course Creation', message: 'Join us for an exclusive online workshop on creating engaging video courses. Register by December 20th to secure your spot.', date: '2024-12-01', type: 'success', target: 'Instructors' },
];

const AdminAnnouncementsPage = () => {
  const { success } = useToast();
  const [announcements, setAnnouncements] = useState(ANNOUNCEMENTS);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ title: '', message: '', target: 'All Users', type: 'info' });

  const handleCreate = () => {
    if (!form.title.trim() || !form.message.trim()) return;
    setAnnouncements(prev => [{
      id: Date.now(), ...form, date: new Date().toISOString().split('T')[0]
    }, ...prev]);
    success(`Announcement sent to ${form.target}!`);
    setShowCreate(false);
    setForm({ title: '', message: '', target: 'All Users', type: 'info' });
  };

  const typeStyles = {
    info: 'border-l-primary-500 bg-primary-50/50 dark:bg-primary-900/10',
    warning: 'border-l-amber-500 bg-amber-50/50 dark:bg-amber-900/10',
    success: 'border-l-emerald-500 bg-emerald-50/50 dark:bg-emerald-900/10',
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Announcements</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">Broadcast messages to platform users</p>
        </div>
        <Button leftIcon={Plus} onClick={() => setShowCreate(true)}>New Announcement</Button>
      </div>

      <div className="space-y-4">
        {announcements.map(ann => (
          <div key={ann.id} className={`card p-5 border-l-4 ${typeStyles[ann.type]}`}>
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-primary-50 dark:bg-primary-900/20 shrink-0">
                <Megaphone className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-slate-100">{ann.title}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs font-medium text-primary-600 dark:text-primary-400">→ {ann.target}</span>
                      <span className="text-xs text-slate-400 dark:text-slate-500">{ann.date}</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">{ann.message}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={showCreate}
        onClose={() => setShowCreate(false)}
        title="New Announcement"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowCreate(false)}>Cancel</Button>
            <Button onClick={handleCreate} disabled={!form.title.trim() || !form.message.trim()}>
              <Megaphone className="w-4 h-4" /> Send Announcement
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="label">Title</label>
            <input className="input" value={form.title} onChange={e => setForm(p => ({...p, title: e.target.value}))} placeholder="Announcement title..." />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Target Audience</label>
              <select className="input" value={form.target} onChange={e => setForm(p => ({...p, target: e.target.value}))}>
                <option value="All Users">All Users</option>
                <option value="Students">Students Only</option>
                <option value="Instructors">Instructors Only</option>
              </select>
            </div>
            <div>
              <label className="label">Type</label>
              <select className="input" value={form.type} onChange={e => setForm(p => ({...p, type: e.target.value}))}>
                <option value="info">Info</option>
                <option value="warning">Warning</option>
                <option value="success">Success</option>
              </select>
            </div>
          </div>
          <div>
            <label className="label">Message</label>
            <textarea className="input resize-none" rows={5} value={form.message}
              onChange={e => setForm(p => ({...p, message: e.target.value}))}
              placeholder="Write your announcement..." />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AdminAnnouncementsPage;
