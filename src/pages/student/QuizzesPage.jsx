import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, CheckCircle, XCircle, ChevronRight, BookOpen, ClipboardList } from 'lucide-react';
import { mockQuizzes } from '../../data/quizzes';
import { StatusBadge } from '../../components/common/Badge';
import { LoadingState } from '../../components/common/EmptyState';
import clsx from 'clsx';

const QuizzesPage = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => { setQuizzes(mockQuizzes); setIsLoading(false); }, 400);
  }, []);

  if (isLoading) return <LoadingState message="Loading quizzes..." />;

  const statusIcon = {
    pending: <Clock className="w-5 h-5 text-amber-500" />,
    completed: <CheckCircle className="w-5 h-5 text-emerald-500" />,
    failed: <XCircle className="w-5 h-5 text-red-500" />,
  };

  const statusColor = {
    pending: 'bg-amber-50 dark:bg-amber-900/20',
    completed: 'bg-emerald-50 dark:bg-emerald-900/20',
    failed: 'bg-red-50 dark:bg-red-900/20',
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Quizzes</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">Test your knowledge and track your progress</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total Quizzes', value: quizzes.length, color: 'text-primary-600 dark:text-primary-400' },
          { label: 'Completed', value: quizzes.filter(q => q.status === 'completed').length, color: 'text-emerald-600 dark:text-emerald-400' },
          { label: 'Pending', value: quizzes.filter(q => q.status === 'pending').length, color: 'text-amber-600 dark:text-amber-400' },
        ].map(s => (
          <div key={s.label} className="card p-4 text-center">
            <p className={clsx('text-2xl font-bold', s.color)}>{s.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {quizzes.map((quiz) => (
          <div key={quiz.id} className="card p-5 flex items-start gap-4">
            <div className={clsx('p-3 rounded-xl shrink-0', statusColor[quiz.status] || 'bg-slate-50 dark:bg-slate-800/50')}>
              {statusIcon[quiz.status] || <ClipboardList className="w-5 h-5 text-slate-400" />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-slate-100">{quiz.title}</h3>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <BookOpen className="w-3.5 h-3.5" /> {quiz.courseName}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <Clock className="w-3.5 h-3.5" /> {quiz.timeLimit} min
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{quiz.totalQuestions} questions</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <StatusBadge status={quiz.status} />
                  {quiz.highScore && (
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Best: {quiz.highScore}%</span>
                  )}
                </div>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 line-clamp-2">{quiz.description}</p>
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <span>Pass: {quiz.passingScore}%</span>
                  <span>Due: {quiz.dueDate}</span>
                  <span>{quiz.attempts} attempts allowed</span>
                </div>
                <Link
                  to={`/quizzes/${quiz.id}`}
                  className="flex items-center gap-1 text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline"
                >
                  {quiz.status === 'completed' ? 'Review' : 'Start'} <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuizzesPage;
