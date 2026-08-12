import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ChevronRight, BookOpen, Star } from 'lucide-react';
import { mockAssignments } from '../../data/assignments';
import { StatusBadge } from '../../components/common/Badge';
import { LoadingState } from '../../components/common/EmptyState';
import clsx from 'clsx';

const AssignmentsPage = () => {
  const [assignments, setAssignments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    setTimeout(() => { setAssignments(mockAssignments); setIsLoading(false); }, 400);
  }, []);

  const filters = ['all', 'pending', 'submitted', 'graded'];
  const filtered = filter === 'all' ? assignments : assignments.filter(a => a.status === filter);

  const isOverdue = (dueDate, status) => {
    return new Date(dueDate) < new Date() && status === 'pending';
  };

  if (isLoading) return <LoadingState message="Loading assignments..." />;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Assignments</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">Submit your work and track your grades</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total', value: assignments.length },
          { label: 'Pending', value: assignments.filter(a => a.status === 'pending').length },
          { label: 'Submitted', value: assignments.filter(a => a.status === 'submitted').length },
          { label: 'Graded', value: assignments.filter(a => a.status === 'graded').length },
        ].map(s => (
          <div key={s.label} className="card p-4 text-center">
            <p className="text-xl font-bold text-slate-900 dark:text-white">{s.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-6 w-fit">
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={clsx(
              'px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-all',
              filter === f ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            )}
          >{f}</button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((assignment) => {
          const overdue = isOverdue(assignment.dueDate, assignment.status);
          return (
            <div key={assignment.id} className="card p-5">
              <div className="flex items-start gap-4">
                <div className={clsx(
                  'w-10 h-10 rounded-xl flex items-center justify-center shrink-0',
                  assignment.status === 'graded' ? 'bg-emerald-50 dark:bg-emerald-900/20' :
                  assignment.status === 'submitted' ? 'bg-primary-50 dark:bg-primary-900/20' :
                  overdue ? 'bg-red-50 dark:bg-red-900/20' : 'bg-amber-50 dark:bg-amber-900/20'
                )}>
                  {assignment.status === 'graded' ? (
                    <Star className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <BookOpen className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <h3 className="font-semibold text-slate-800 dark:text-slate-100">{assignment.title}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{assignment.courseName}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <StatusBadge status={overdue ? 'late' : assignment.status} />
                      {assignment.grade && (
                        <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                          {assignment.grade}/{assignment.totalMarks}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 line-clamp-2">{assignment.description}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <span className={clsx('flex items-center gap-1', overdue && 'text-red-500 dark:text-red-400 font-medium')}>
                        <Calendar className="w-3.5 h-3.5" />
                        {overdue ? 'Overdue: ' : 'Due: '}{assignment.dueDate}
                      </span>
                      <span>{assignment.totalMarks} marks</span>
                      {assignment.submittedAt && (
                        <span>Submitted {new Date(assignment.submittedAt).toLocaleDateString()}</span>
                      )}
                    </div>
                    <Link
                      to={`/assignments/${assignment.id}`}
                      className="flex items-center gap-1 text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline"
                    >
                      {assignment.status === 'graded' ? 'View Grade' : assignment.status === 'submitted' ? 'View Submission' : 'Submit'} <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="card p-8 text-center">
            <p className="text-slate-500 dark:text-slate-400">No {filter !== 'all' ? filter : ''} assignments found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssignmentsPage;
