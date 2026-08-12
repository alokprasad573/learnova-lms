import { useState } from 'react';
import { Plus, Edit, Trash2, BookOpen } from 'lucide-react';
import { categories } from '../../data/courses';
import { useToast } from '../../context/ToastContext';
import Modal, { ConfirmModal } from '../../components/common/Modal';
import Button from '../../components/common/Button';

const COLORS = ['bg-blue-500', 'bg-violet-500', 'bg-emerald-500', 'bg-amber-500', 'bg-red-500', 'bg-indigo-500', 'bg-pink-500', 'bg-teal-500'];

const AdminCategoriesPage = () => {
  const { success } = useToast();
  const [cats, setCats] = useState(categories.map((c, i) => ({ ...c, color: COLORS[i % COLORS.length], courses: Math.floor(Math.random() * 40) + 5 })));
  const [showCreate, setShowCreate] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', icon: '📚' });

  const handleSave = () => {
    if (!form.name.trim()) return;
    if (editTarget) {
      setCats(prev => prev.map(c => c.id === editTarget.id ? { ...c, ...form } : c));
      success('Category updated!');
      setEditTarget(null);
    } else {
      setCats(prev => [...prev, { id: `cat_${Date.now()}`, ...form, color: COLORS[prev.length % COLORS.length], courses: 0 }]);
      success('Category created!');
      setShowCreate(false);
    }
    setForm({ name: '', description: '', icon: '📚' });
  };

  const handleDelete = async () => {
    await new Promise(r => setTimeout(r, 400));
    setCats(prev => prev.filter(c => c.id !== deleteTarget));
    success('Category deleted.');
    setDeleteTarget(null);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Categories</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">{cats.length} categories</p>
        </div>
        <Button leftIcon={Plus} onClick={() => { setForm({ name: '', description: '', icon: '📚' }); setShowCreate(true); }}>Add Category</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {cats.map(cat => (
          <div key={cat.id} className="card p-5 group relative overflow-hidden">
            <div className={`absolute top-0 left-0 right-0 h-1 ${cat.color}`} />
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{cat.icon}</span>
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-slate-100">{cat.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <BookOpen className="w-3.5 h-3.5" /> {cat.courses} courses
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => { setEditTarget(cat); setForm({ name: cat.name, description: cat.description || '', icon: cat.icon }); }}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
                <button onClick={() => setDeleteTarget(cat.id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            {cat.description && <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{cat.description}</p>}
          </div>
        ))}
      </div>

      {/* Create/Edit Modal */}
      <Modal
        isOpen={showCreate || !!editTarget}
        onClose={() => { setShowCreate(false); setEditTarget(null); }}
        title={editTarget ? 'Edit Category' : 'Create Category'}
        footer={
          <>
            <Button variant="secondary" onClick={() => { setShowCreate(false); setEditTarget(null); }}>Cancel</Button>
            <Button onClick={handleSave} disabled={!form.name.trim()}>{editTarget ? 'Save Changes' : 'Create Category'}</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-5 gap-2">
            <div>
              <label className="label">Icon</label>
              <input className="input text-center text-xl" value={form.icon} onChange={e => setForm(p => ({...p, icon: e.target.value}))} placeholder="📚" />
            </div>
            <div className="col-span-4">
              <label className="label">Name</label>
              <input className="input" value={form.name} onChange={e => setForm(p => ({...p, name: e.target.value}))} placeholder="Category name" />
            </div>
          </div>
          <div>
            <label className="label">Description</label>
            <textarea className="input resize-none" rows={3} value={form.description} onChange={e => setForm(p => ({...p, description: e.target.value}))} placeholder="Brief description..." />
          </div>
        </div>
      </Modal>

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Category?"
        message="Courses in this category will not be deleted but will become uncategorized."
        confirmText="Delete Category"
      />
    </div>
  );
};

export default AdminCategoriesPage;
