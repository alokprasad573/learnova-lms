import { useState } from 'react';
import { Eye, ToggleRight, ToggleLeft, Trash2, Star, Users, BookOpen } from 'lucide-react';
import { mockCourses } from '../../data/courses';
import { useToast } from '../../context/ToastContext';
import { StatusBadge, DifficultyBadge } from '../../components/common/Badge';
import SearchBar from '../../components/common/SearchBar';
import { ConfirmModal } from '../../components/common/Modal';
import { Link } from 'react-router-dom';
import clsx from 'clsx';

const AdminCoursesPage = () => {
  const { success, info } = useToast();
  const [courses, setCourses] = useState(mockCourses);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = courses.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.instructorName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || (statusFilter === 'published' ? c.isPublished : !c.isPublished);
    return matchSearch && matchStatus;
  });

  const handleToggle = (id) => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, isPublished: !c.isPublished } : c));
    const course = courses.find(c => c.id === id);
    info(course?.isPublished ? 'Course unpublished.' : 'Course published!');
  };

  const handleDelete = async () => {
    await new Promise(r => setTimeout(r, 500));
    setCourses(prev => prev.filter(c => c.id !== deleteTarget));
    success('Course deleted.');
    setDeleteTarget(null);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Course Management</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">{courses.length} total courses</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total Courses', value: courses.length },
          { label: 'Published', value: courses.filter(c => c.isPublished).length },
          { label: 'Total Students', value: courses.reduce((a, c) => a + c.totalStudents, 0).toLocaleString() },
        ].map(s => (
          <div key={s.label} className="card p-4 text-center">
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{s.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <SearchBar value={search} onChange={setSearch} placeholder="Search courses or instructors..." className="flex-1" />
        <div className="flex gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          {['all', 'published', 'draft'].map(f => (
            <button key={f} onClick={() => setStatusFilter(f)}
              className={clsx('px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all',
                statusFilter === f ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
              )}>{f}</button>
          ))}
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="table-header">
                <th className="text-left px-4 py-3 rounded-l-xl">Course</th>
                <th className="text-left px-4 py-3">Instructor</th>
                <th className="text-left px-4 py-3">Category</th>
                <th className="text-left px-4 py-3">Students</th>
                <th className="text-left px-4 py-3">Rating</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3 rounded-r-xl">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(course => (
                <tr key={course.id} className="table-row">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', course.bgColor)}>
                        <BookOpen className="w-5 h-5 text-white/60" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-800 dark:text-slate-200 line-clamp-1 max-w-[200px]">{course.title}</p>
                        <DifficultyBadge level={course.difficulty} />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{course.instructorName}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{course.category}</td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                      <Users className="w-3.5 h-3.5" />{course.totalStudents.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400 font-medium">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />{course.rating}
                    </span>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={course.isPublished ? 'published' : 'draft'} /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Link to={`/courses/${course.id}`} className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors">
                        <Eye className="w-4 h-4" />
                      </Link>
                      <button onClick={() => handleToggle(course.id)}
                        className={clsx('p-1.5 rounded-lg transition-colors',
                          course.isPublished ? 'text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/20' : 'text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20')}>
                        {course.isPublished ? <ToggleRight className="w-5 h-5" /> : <ToggleLeft className="w-5 h-5" />}
                      </button>
                      <button onClick={() => setDeleteTarget(course.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="px-4 py-10 text-center text-slate-400">No courses found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Course?"
        message="This will permanently delete the course. All student enrollments and progress will be lost."
        confirmText="Delete Course"
      />
    </div>
  );
};

export default AdminCoursesPage;
