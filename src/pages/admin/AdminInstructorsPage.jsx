import { useState } from 'react';
import { CheckCircle, XCircle, Eye, Star, BookOpen } from 'lucide-react';
import { getInstructors } from '../../data/users';
import { useToast } from '../../context/ToastContext';
import { StatusBadge } from '../../components/common/Badge';
import UserAvatar from '../../components/common/UserAvatar';
import Button from '../../components/common/Button';
import { ConfirmModal } from '../../components/common/Modal';

const AdminInstructorsPage = () => {
  const { success } = useToast();
  const [instructors, setInstructors] = useState(getInstructors());
  const [approveTarget, setApproveTarget] = useState(null);
  const [rejectTarget, setRejectTarget] = useState(null);

  const handleApprove = async () => {
    await new Promise(r => setTimeout(r, 500));
    setInstructors(prev => prev.map(i => i.id === approveTarget ? { ...i, status: 'active', verified: true } : i));
    success('Instructor approved! They can now create and publish courses.');
    setApproveTarget(null);
  };

  const handleReject = async () => {
    await new Promise(r => setTimeout(r, 500));
    setInstructors(prev => prev.map(i => i.id === rejectTarget ? { ...i, status: 'suspended', verified: false } : i));
    success('Instructor application rejected.');
    setRejectTarget(null);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Instructor Management</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">{instructors.length} instructors</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total Instructors', value: instructors.length },
          { label: 'Verified', value: instructors.filter(i => i.verified).length },
          { label: 'Pending Approval', value: instructors.filter(i => i.status === 'pending').length },
        ].map(s => (
          <div key={s.label} className="card p-4 text-center">
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{s.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="table-header">
                <th className="text-left px-4 py-3 rounded-l-xl">Instructor</th>
                <th className="text-left px-4 py-3">Courses</th>
                <th className="text-left px-4 py-3">Students</th>
                <th className="text-left px-4 py-3">Rating</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3 rounded-r-xl">Actions</th>
              </tr>
            </thead>
            <tbody>
              {instructors.map(inst => (
                <tr key={inst.id} className="table-row">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <UserAvatar user={inst} size="md" />
                      <div>
                        <div className="flex items-center gap-1">
                          <p className="font-medium text-slate-800 dark:text-slate-200">{inst.name}</p>
                          {inst.verified && <CheckCircle className="w-3.5 h-3.5 text-primary-500" />}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{inst.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                      <BookOpen className="w-3.5 h-3.5" />{inst.coursesCreated || 0}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{(inst.totalStudents || 0).toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />{inst.rating || 'N/A'}
                    </span>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={inst.status} /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => success('Instructor profile viewer coming soon!')}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      {inst.status !== 'active' && (
                        <button onClick={() => setApproveTarget(inst.id)}
                          className="p-1.5 rounded-lg text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors" title="Approve">
                          <CheckCircle className="w-4 h-4" />
                        </button>
                      )}
                      {inst.status === 'active' && (
                        <button onClick={() => setRejectTarget(inst.id)}
                          className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors" title="Suspend">
                          <XCircle className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        isOpen={!!approveTarget}
        onClose={() => setApproveTarget(null)}
        onConfirm={handleApprove}
        title="Approve Instructor?"
        message="This instructor will be able to create and publish courses on the platform."
        confirmText="Approve"
        variant="primary"
      />
      <ConfirmModal
        isOpen={!!rejectTarget}
        onClose={() => setRejectTarget(null)}
        onConfirm={handleReject}
        title="Suspend Instructor?"
        message="This instructor will no longer be able to create or publish courses."
        confirmText="Suspend"
      />
    </div>
  );
};

export default AdminInstructorsPage;
