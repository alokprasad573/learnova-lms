import { useState } from 'react';
import { Megaphone, Plus } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';

const ANNOUNCEMENTS = [
  { id: 1, title: 'New Module Released: Advanced React Patterns', course: 'React Masterclass', date: '2024-12-08', message: 'We\'ve just released Module 6 covering advanced React patterns including Compound Components, Render Props, and HOCs.', type: 'info' },
  { id: 2, title: 'Assignment Deadline Extended', course: 'Full Stack Web Development', date: '2024-12-06', message: 'Due to popular request, the deadline for the REST API assignment has been extended by one week.', type: 'warning' },
];

const InstructorAnnouncementsPage = () => {
  const { success } = useToast();
  const [announcements, setAnnouncements] = useState(ANNOUNCEMENTS);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ title: '', message: '', course: 'All Courses' });

  const handleCreate = () => {
    if (!form.title.trim() || !form.message.trim()) return;
    const newAnn = { id: Date.now(), ...form, date: new Date().toISOString().split('T')[0], type: 'info' };
    setAnnouncements(prev => [newAnn, ...prev]);
    success('Announcement sent to all enrolled students!');
    setShowCreate(false);
    setForm({ title: '', message: '', course: 'All Courses' });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Announcements</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">Communicate with your students</p>
        </div>
        <Button leftIcon={Plus} onClick={() => setShowCreate(true)}>New Announcement</Button>
      </div>

      <div className="space-y-4">
        {announcements.map(ann => (
          <div key={ann.id} className="card p-5">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-primary-50 dark:bg-primary-900/20 shrink-0">
                <Megaphone className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-100">{ann.title}</h3>
                  <span className="text-xs text-slate-400 dark:text-slate-500 shrink-0">{ann.date}</span>
                </div>
                <p className="text-xs text-primary-600 dark:text-primary-400 font-medium mt-0.5">{ann.course}</p>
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
          <div>
            <label className="label">Course</label>
            <select className="input" value={form.course} onChange={e => setForm(p => ({...p, course: e.target.value}))}>
              <option value="All Courses">All My Courses</option>
              <option value="Full Stack Web Development">Full Stack Web Development</option>
              <option value="React Masterclass">React Masterclass</option>
            </select>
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

export default InstructorAnnouncementsPage;
