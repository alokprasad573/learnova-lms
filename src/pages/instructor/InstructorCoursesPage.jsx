import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus, Search, Eye, Edit, Trash2, ToggleLeft, ToggleRight, Star, Users, BookOpen, ChevronDown,
} from 'lucide-react';
import { getCoursesByInstructor } from '../../data/courses';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { StatusBadge, DifficultyBadge } from '../../components/common/Badge';
import { LoadingState } from '../../components/common/EmptyState';
import { ConfirmModal } from '../../components/common/Modal';
import Button from '../../components/common/Button';
import clsx from 'clsx';

const InstructorCoursesPage = () => {
  const { user } = useAuth();
  const { success, info } = useToast();
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setCourses(getCoursesByInstructor(user?.id || 'u2'));
      setIsLoading(false);
    }, 400);
  }, [user]);

  const filtered = courses.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleTogglePublish = (courseId) => {
    setCourses(prev => prev.map(c =>
      c.id === courseId ? { ...c, isPublished: !c.isPublished } : c
    ));
    const course = courses.find(c => c.id === courseId);
    info(course?.isPublished ? 'Course unpublished.' : 'Course published!');
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    await new Promise(r => setTimeout(r, 600));
    setCourses(prev => prev.filter(c => c.id !== deleteTarget));
    success('Course deleted successfully.');
    setDeleteTarget(null);
    setIsDeleting(false);
  };

  if (isLoading) return <LoadingState message="Loading courses..." />;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Courses</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">{courses.length} courses</p>
        </div>
        <Link to="/instructor/courses/create" className="btn-primary btn">
          <Plus className="w-4 h-4" /> Create New Course
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Courses', value: courses.length },
          { label: 'Published', value: courses.filter(c => c.isPublished).length },
          { label: 'Total Students', value: courses.reduce((a, c) => a + c.totalStudents, 0).toLocaleString() },
          { label: 'Avg. Rating', value: (courses.reduce((a, c) => a + c.rating, 0) / (courses.length || 1)).toFixed(1) },
        ].map(s => (
          <div key={s.label} className="card p-4 text-center">
            <p className="text-xl font-bold text-slate-900 dark:text-white">{s.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search courses..."
          className="input pl-10"
        />
      </div>

      {/* Courses grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map(course => (
          <div key={course.id} className="card p-5">
            <div className="flex gap-4">
              <div className={clsx('w-16 h-16 rounded-xl flex items-center justify-center shrink-0', course.bgColor)}>
                <BookOpen className="w-7 h-7 text-white/60" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-sm leading-snug line-clamp-2">{course.title}</h3>
                  <StatusBadge status={course.isPublished ? 'published' : 'draft'} />
                </div>
                <div className="flex items-center gap-3 mt-1 text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />{course.rating}</span>
                  <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{course.totalStudents.toLocaleString()}</span>
                  <DifficultyBadge level={course.difficulty} />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-slate-700">
              <Link to={`/courses/${course.id}`} className="flex-1 btn-secondary btn btn-sm">
                <Eye className="w-3.5 h-3.5" /> Preview
              </Link>
              <Link to={`/instructor/courses/${course.id}/edit`} className="flex-1 btn-outline btn btn-sm">
                <Edit className="w-3.5 h-3.5" /> Edit
              </Link>
              <button
                onClick={() => handleTogglePublish(course.id)}
                className={clsx(
                  'p-1.5 rounded-lg transition-colors',
                  course.isPublished
                    ? 'text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/20'
                    : 'text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20'
                )}
                title={course.isPublished ? 'Unpublish' : 'Publish'}
              >
                {course.isPublished ? <ToggleRight className="w-5 h-5" /> : <ToggleLeft className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setDeleteTarget(course.id)}
                className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 transition-colors"
                title="Delete course"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="md:col-span-2 card p-10 text-center">
            <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
            <p className="text-slate-500 dark:text-slate-400">No courses found. {search ? 'Try a different search.' : ''}</p>
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Course?"
        message="This action cannot be undone. All course content, enrollments, and student progress will be permanently deleted."
        confirmText="Delete Course"
        isLoading={isDeleting}
      />
    </div>
  );
};

export default InstructorCoursesPage;
