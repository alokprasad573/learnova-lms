import { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Clock, AlertCircle, CheckCircle, XCircle, ChevronLeft, ChevronRight,
  Flag, RotateCcw, ArrowLeft, BookOpen,
} from 'lucide-react';
import { getQuizById } from '../../data/quizzes';
import { quizService } from '../../services/api';
import { LoadingState } from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import { useToast } from '../../context/ToastContext';
import Modal, { ConfirmModal } from '../../components/common/Modal';
import clsx from 'clsx';

const QuizDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { success, error: toastError } = useToast();
  const [quiz, setQuiz] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [phase, setPhase] = useState('intro'); // intro | active | result
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState(new Set());
  const [timeLeft, setTimeLeft] = useState(0);
  const [timeTaken, setTimeTaken] = useState(0);
  const [results, setResults] = useState(null);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const timerRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    setTimeout(() => {
      const q = getQuizById(id);
      setQuiz(q);
      if (q) setTimeLeft(q.timeLimit * 60);
      setIsLoading(false);
    }, 400);
  }, [id]);

  // Timer
  useEffect(() => {
    if (phase !== 'active') return;
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleSubmit(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [phase]);

  const startQuiz = () => {
    setPhase('active');
    startTimeRef.current = Date.now();
  };

  const handleSubmit = async (autoSubmit = false) => {
    if (!autoSubmit) setShowSubmitConfirm(false);
    clearInterval(timerRef.current);
    const taken = Math.round((Date.now() - (startTimeRef.current || Date.now())) / 1000);
    setTimeTaken(taken);
    setIsSubmitting(true);
    try {
      const answersArray = quiz.questions.map((_, i) => answers[i] ?? -1);
      const res = await quizService.submit(id, answersArray);
      setResults(res);
      setPhase('result');
      if (res.passed) success(`🎉 You passed with ${res.score}%!`);
      else toastError(`Quiz failed. Score: ${res.score}%. Passing: ${quiz.passingScore}%`);
    } catch (err) {
      toastError('Failed to submit quiz. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const answeredCount = Object.keys(answers).length;

  if (isLoading) return <LoadingState message="Loading quiz..." />;
  if (!quiz) return (
    <div className="p-6 text-center">
      <p className="text-slate-500">Quiz not found.</p>
      <Link to="/quizzes" className="mt-3 btn-primary btn inline-flex">Back to Quizzes</Link>
    </div>
  );

  // ── Intro ──
  if (phase === 'intro') return (
    <div className="p-6 max-w-2xl mx-auto">
      <Link to="/quizzes" className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> All Quizzes
      </Link>
      <div className="card p-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-xl bg-primary-50 dark:bg-primary-900/20">
            <BookOpen className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          </div>
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{quiz.courseName}</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{quiz.title}</h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">{quiz.instructions}</p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Questions', value: quiz.totalQuestions },
            { label: 'Time Limit', value: `${quiz.timeLimit} min` },
            { label: 'Passing Score', value: `${quiz.passingScore}%` },
            { label: 'Attempts Left', value: quiz.attempts },
          ].map(({ label, value }) => (
            <div key={label} className="text-center p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <p className="text-xl font-bold text-slate-900 dark:text-white">{value}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
            </div>
          ))}
        </div>

        <div className="flex items-start gap-2.5 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800 mb-6">
          <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <p className="text-sm text-amber-700 dark:text-amber-400">
            Once started, the timer cannot be paused. Make sure you're in a quiet environment before beginning.
          </p>
        </div>

        <Button size="lg" fullWidth onClick={startQuiz} id={`start-quiz-${id}`}>
          Start Quiz
        </Button>
      </div>
    </div>
  );

  // ── Result ──
  if (phase === 'result' && results) return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <div className="card p-8 text-center">
        <div className={clsx(
          'w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4',
          results.passed ? 'bg-emerald-100 dark:bg-emerald-900/30' : 'bg-red-100 dark:bg-red-900/30'
        )}>
          {results.passed
            ? <CheckCircle className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
            : <XCircle className="w-10 h-10 text-red-500 dark:text-red-400" />}
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
          {results.passed ? 'Quiz Passed! 🎉' : 'Quiz Failed'}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
          {results.passed
            ? 'Congratulations! You\'ve passed this quiz.'
            : `You need ${quiz.passingScore}% to pass. Keep practicing and try again!`}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Score', value: `${results.score}%`, color: results.passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400' },
            { label: 'Correct', value: results.correct, color: 'text-emerald-600 dark:text-emerald-400' },
            { label: 'Incorrect', value: results.incorrect, color: 'text-red-500 dark:text-red-400' },
            { label: 'Time Taken', value: formatTime(timeTaken), color: 'text-slate-700 dark:text-slate-200' },
          ].map(({ label, value, color }) => (
            <div key={label} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <p className={clsx('text-2xl font-bold', color)}>{value}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-3 justify-center">
          <Button variant="secondary" onClick={() => { setPhase('intro'); setAnswers({}); setFlagged(new Set()); setCurrentQ(0); }}>
            <RotateCcw className="w-4 h-4" /> Retry Quiz
          </Button>
          <Link to="/quizzes" className="btn-primary btn">Back to Quizzes</Link>
        </div>
      </div>

      {/* Question review */}
      <div className="card p-6">
        <h3 className="section-title mb-4">Question Review</h3>
        <div className="space-y-4">
          {quiz.questions.map((q, i) => {
            const result = results.results?.[i];
            const isCorrect = result?.correct;
            return (
              <div key={q.id} className={clsx(
                'p-4 rounded-xl border',
                isCorrect ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-800 dark:bg-emerald-900/10' : 'border-red-200 bg-red-50/50 dark:border-red-800 dark:bg-red-900/10'
              )}>
                <div className="flex items-start gap-2.5 mb-3">
                  {isCorrect ? <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />}
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">Q{i+1}: {q.question}</p>
                </div>
                <div className="pl-6 space-y-1 mb-3">
                  {q.options.map((opt, oi) => (
                    <div key={oi} className={clsx(
                      'text-xs px-3 py-1.5 rounded-lg',
                      oi === q.correctAnswer ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 font-medium' :
                      oi === result?.selected && !isCorrect ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' :
                      'text-slate-600 dark:text-slate-400'
                    )}>
                      {opt}
                      {oi === q.correctAnswer && ' ✓'}
                      {oi === result?.selected && !isCorrect && ' ✗ (Your answer)'}
                    </div>
                  ))}
                </div>
                {q.explanation && (
                  <div className="pl-6">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-slate-600 dark:text-slate-300">Explanation:</span> {q.explanation}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  // ── Active ──
  const question = quiz.questions[currentQ];
  const unanswered = quiz.questions.length - answeredCount;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Quiz header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">{quiz.title}</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Question {currentQ + 1} of {quiz.questions.length}</p>
        </div>
        <div className={clsx(
          'flex items-center gap-2 px-4 py-2 rounded-xl font-mono font-bold text-sm',
          timeLeft < 300 ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
        )}>
          <Clock className="w-4 h-4" />
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex gap-1.5 flex-wrap mb-2">
          {quiz.questions.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentQ(i)}
              className={clsx(
                'w-8 h-8 rounded-lg text-xs font-semibold transition-all',
                i === currentQ ? 'bg-primary-600 text-white' :
                answers[i] !== undefined ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                flagged.has(i) ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              )}
              aria-label={`Go to question ${i + 1}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-emerald-200 dark:bg-emerald-900/50" /> Answered ({answeredCount})</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-amber-200 dark:bg-amber-900/50" /> Flagged ({flagged.size})</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-slate-200 dark:bg-slate-700" /> Unanswered ({unanswered})</span>
        </div>
      </div>

      {/* Question card */}
      <div className="card p-6 mb-4">
        <div className="flex items-start justify-between gap-3 mb-5">
          <p className="text-base font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
            {currentQ + 1}. {question.question}
          </p>
          <button
            onClick={() => setFlagged((prev) => {
              const n = new Set(prev);
              if (n.has(currentQ)) n.delete(currentQ); else n.add(currentQ);
              return n;
            })}
            className={clsx(
              'p-1.5 rounded-lg transition-colors shrink-0',
              flagged.has(currentQ) ? 'text-amber-500 bg-amber-50 dark:bg-amber-900/20' : 'text-slate-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/20'
            )}
            aria-label="Flag for review"
            title="Mark for review"
          >
            <Flag className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2.5">
          {question.options.map((opt, oi) => (
            <button
              key={oi}
              onClick={() => setAnswers((prev) => ({ ...prev, [currentQ]: oi }))}
              className={clsx(
                'w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border text-left transition-all text-sm',
                answers[currentQ] === oi
                  ? 'border-primary-500 bg-primary-50 text-primary-800 dark:bg-primary-900/20 dark:border-primary-600 dark:text-primary-200'
                  : 'border-slate-200 dark:border-slate-700 hover:border-primary-300 hover:bg-primary-50/50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300 bg-white dark:bg-transparent'
              )}
              aria-pressed={answers[currentQ] === oi}
            >
              <span className={clsx(
                'w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 text-xs font-bold',
                answers[currentQ] === oi
                  ? 'border-primary-600 bg-primary-600 text-white'
                  : 'border-slate-300 dark:border-slate-600'
              )}>
                {answers[currentQ] === oi && '✓'}
              </span>
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button variant="secondary" leftIcon={ChevronLeft} onClick={() => setCurrentQ((p) => Math.max(0, p - 1))} disabled={currentQ === 0}>
          Previous
        </Button>
        <Button
          variant="danger"
          onClick={() => setShowSubmitConfirm(true)}
          id="submit-quiz-btn"
        >
          Submit Quiz
        </Button>
        <Button rightIcon={ChevronRight} onClick={() => setCurrentQ((p) => Math.min(quiz.questions.length - 1, p + 1))} disabled={currentQ === quiz.questions.length - 1}>
          Next
        </Button>
      </div>

      {/* Confirm submit */}
      <ConfirmModal
        isOpen={showSubmitConfirm}
        onClose={() => setShowSubmitConfirm(false)}
        onConfirm={() => handleSubmit(false)}
        title="Submit Quiz?"
        message={unanswered > 0
          ? `You have ${unanswered} unanswered question${unanswered > 1 ? 's' : ''}. Are you sure you want to submit?`
          : 'Are you ready to submit your answers?'}
        confirmText="Submit"
        cancelText="Continue Quiz"
        isLoading={isSubmitting}
      />
    </div>
  );
};

export default QuizDetailPage;
