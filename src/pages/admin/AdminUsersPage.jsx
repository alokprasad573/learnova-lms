import { useState } from 'react';
import { Plus, Search, Edit, Trash2, Mail, Lock, Unlock } from 'lucide-react';
import { getAllUsers } from '../../data/users';
import { useToast } from '../../context/ToastContext';
import { StatusBadge } from '../../components/common/Badge';
import UserAvatar from '../../components/common/UserAvatar';
import SearchBar from '../../components/common/SearchBar';
import { ConfirmModal } from '../../components/common/Modal';
import Button from '../../components/common/Button';
import clsx from 'clsx';

const AdminUsersPage = () => {
  const { success, info } = useToast();
  const [users, setUsers] = useState(getAllUsers());
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const handleToggleStatus = (userId) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u));
    const user = users.find(u => u.id === userId);
    info(user?.status === 'active' ? 'User suspended.' : 'User reinstated.');
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    await new Promise(r => setTimeout(r, 600));
    setUsers(prev => prev.filter(u => u.id !== deleteTarget));
    success('User deleted.');
    setDeleteTarget(null);
    setIsDeleting(false);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">User Management</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">{users.length} total users</p>
        </div>
        <Button leftIcon={Plus} onClick={() => success('User creation form coming soon!')}>Add User</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Users', value: users.length, color: 'text-primary-600' },
          { label: 'Students', value: users.filter(u => u.role === 'student').length, color: 'text-primary-600' },
          { label: 'Instructors', value: users.filter(u => u.role === 'instructor').length, color: 'text-violet-600' },
          { label: 'Admins', value: users.filter(u => u.role === 'admin').length, color: 'text-orange-600' },
        ].map(s => (
          <div key={s.label} className="card p-4 text-center">
            <p className={clsx('text-2xl font-bold', s.color)}>{s.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <SearchBar value={search} onChange={setSearch} placeholder="Search users..." className="flex-1" />
        <div className="flex gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          {['all', 'student', 'instructor', 'admin'].map(r => (
            <button key={r} onClick={() => setRoleFilter(r)}
              className={clsx(
                'px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all',
                roleFilter === r ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
              )}
            >{r}</button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="table-header">
                <th className="text-left px-4 py-3 rounded-l-xl">User</th>
                <th className="text-left px-4 py-3">Role</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Joined</th>
                <th className="text-left px-4 py-3">Last Active</th>
                <th className="text-left px-4 py-3 rounded-r-xl">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(user => (
                <tr key={user.id} className="table-row">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <UserAvatar user={user} size="sm" />
                      <div>
                        <p className="font-medium text-slate-800 dark:text-slate-200">{user.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                          <Mail className="w-3 h-3" />{user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={user.role} /></td>
                  <td className="px-4 py-3"><StatusBadge status={user.status} /></td>
                  <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">{user.joined}</td>
                  <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">{user.lastActive}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => handleToggleStatus(user.id)}
                        className={clsx('p-1.5 rounded-lg transition-colors',
                          user.status === 'active' ? 'text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/20' : 'text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20')}
                        title={user.status === 'active' ? 'Suspend user' : 'Reinstate user'}>
                        {user.status === 'active' ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                      </button>
                      <button onClick={() => info('User edit coming soon!')}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => setDeleteTarget(user.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-400 dark:text-slate-500">
                    No users found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete User?"
        message="This will permanently delete the user account and all associated data. This action cannot be undone."
        confirmText="Delete User"
        isLoading={isDeleting}
      />
    </div>
  );
};

export default AdminUsersPage;
