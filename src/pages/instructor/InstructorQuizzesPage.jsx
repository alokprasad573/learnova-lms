import { useState } from 'react';
import { Plus, Edit, Trash2, Eye, ToggleRight, ToggleLeft, Clock, Users, CheckCircle } from 'lucide-react';
import { mockQuizzes } from '../../data/quizzes';
import { useToast } from '../../context/ToastContext';
import { StatusBadge } from '../../components/common/Badge';
import { ConfirmModal } from '../../components/common/Modal';
import Button from '../../components/common/Button';

const InstructorQuizzesPage = () => {
  const { success } = useToast();
  const [quizzes, setQuizzes] = useState(mockQuizzes);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleDelete = async () => {
    await new Promise(r => setTimeout(r, 500));
    setQuizzes(prev => prev.filter(q => q.id !== deleteTarget));
    success('Quiz deleted.');
    setDeleteTarget(null);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Quiz Management</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">{quizzes.length} quizzes</p>
        </div>
        <Button leftIcon={Plus} onClick={() => success('Quiz creation form coming soon!')}>Create Quiz</Button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total Quizzes', value: quizzes.length },
          { label: 'Avg. Pass Rate', value: '74%' },
          { label: 'Total Attempts', value: '2,847' },
        ].map(s => (
          <div key={s.label} className="card p-4 text-center">
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{s.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {quizzes.map(quiz => (
          <div key={quiz.id} className="card p-5">
            <div className="flex items-start gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-slate-100">{quiz.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{quiz.courseName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 mt-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1"><CheckCircle className="w-3.5 h-3.5" /> {quiz.totalQuestions} questions</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {quiz.timeLimit} min</span>
                  <span>Pass: {quiz.passingScore}%</span>
                  <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> 0 attempts</span>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button variant="ghost" size="sm" leftIcon={Eye} onClick={() => success('Quiz preview available from student view!')}>Preview</Button>
                <Button variant="outline" size="sm" leftIcon={Edit} onClick={() => success('Quiz editor coming soon!')}>Edit</Button>
                <button onClick={() => setDeleteTarget(quiz.id)} className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Quiz?"
        message="This will permanently delete the quiz and all associated results."
        confirmText="Delete Quiz"
      />
    </div>
  );
};

export default InstructorQuizzesPage;
