import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ChevronLeft, ChevronRight, CheckCircle, Lock, Play, BookOpen,
  FileText, ChevronDown, ChevronUp, Menu, X, ExternalLink, Download,
  StickyNote,
} from 'lucide-react';
import { getCourseById } from '../../data/courses';
import { useToast } from '../../context/ToastContext';
import ProgressBar from '../../components/common/ProgressBar';
import { LoadingState } from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import clsx from 'clsx';

const LessonIcon = ({ lesson }) => {
  if (lesson.isLocked) return <Lock className="w-3.5 h-3.5 text-slate-400" />;
  if (lesson.isCompleted) return <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />;
  return <Play className="w-3.5 h-3.5 text-primary-500" />;
};

const LearnPage = () => {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const { success } = useToast();
  const [course, setCourse] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [openModules, setOpenModules] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [completedLessons, setCompletedLessons] = useState(new Set());
  const [activeTab, setActiveTab] = useState('overview');
  const [notes, setNotes] = useState('');
  const [isMarking, setIsMarking] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      const c = getCourseById(courseId);
      if (c) {
        setCourse(c);
        // Find current lesson across all modules
        let found = null;
        for (const mod of c.modules) {
          for (const lesson of mod.lessons) {
            if (lesson.id === lessonId) {
              found = { ...lesson, moduleId: mod.id, moduleTitle: mod.title };
              break;
            }
          }
          if (found) break;
        }
        if (!found && c.modules?.[0]?.lessons?.[0]) {
          const firstLesson = c.modules[0].lessons[0];
          found = { ...firstLesson, moduleId: c.modules[0].id, moduleTitle: c.modules[0].title };
          navigate(`/learn/${courseId}/${firstLesson.id}`, { replace: true });
        }
        setCurrentLesson(found);

        // Open the module containing current lesson
        if (found) setOpenModules({ [found.moduleId]: true });

        // Pre-populate completed lessons
        const completed = new Set();
        for (const mod of c.modules) {
          for (const lesson of mod.lessons) {
            if (lesson.isCompleted) completed.add(lesson.id);
          }
        }
        setCompletedLessons(completed);
      }
      setIsLoading(false);
    }, 400);
  }, [courseId, lessonId, navigate]);

  const getAllLessons = () => {
    if (!course) return [];
    return course.modules.flatMap((m) => m.lessons.map((l) => ({ ...l, moduleTitle: m.title })));
  };

  const currentIdx = getAllLessons().findIndex((l) => l.id === lessonId);
  const allLessons = getAllLessons();
  const prevLesson = currentIdx > 0 ? allLessons[currentIdx - 1] : null;
  const nextLesson = currentIdx < allLessons.length - 1 ? allLessons[currentIdx + 1] : null;

  const totalLessons = allLessons.length;
  const completedCount = completedLessons.size;

  const handleMarkComplete = async () => {
    if (completedLessons.has(lessonId)) return;
    setIsMarking(true);
    await new Promise((r) => setTimeout(r, 500));
    setCompletedLessons((prev) => new Set([...prev, lessonId]));
    success('Lesson marked as complete! ✅');
    setIsMarking(false);
    // Auto-navigate to next
    if (nextLesson && !nextLesson.isLocked) {
      setTimeout(() => navigate(`/learn/${courseId}/${nextLesson.id}`), 800);
    }
  };

  const handleLessonClick = (lesson) => {
    if (lesson.isLocked) return;
    navigate(`/learn/${courseId}/${lesson.id}`);
    setSidebarOpen(false);
  };

  const toggleModule = (moduleId) => {
    setOpenModules((p) => ({ ...p, [moduleId]: !p[moduleId] }));
  };

  if (isLoading) return <LoadingState message="Loading lesson..." />;
  if (!course || !currentLesson) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <p className="text-slate-500 dark:text-slate-400 mb-4">Lesson not found</p>
          <Link to="/courses" className="btn-primary btn">Back to Courses</Link>
        </div>
      </div>
    );
  }

  const isCompleted = completedLessons.has(lessonId);

  return (
    <div className="flex h-full bg-slate-950 dark:bg-slate-950" style={{ height: 'calc(100vh - 64px)' }}>
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Course sidebar */}
      <aside className={clsx(
        'w-72 bg-slate-900 border-r border-slate-800 flex flex-col z-40',
        'fixed lg:static inset-y-0 right-0 transition-transform duration-300',
        sidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
      )}>
        {/* Sidebar header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex-1 min-w-0 mr-2">
            <Link to={`/courses/${courseId}`} className="text-xs text-slate-400 hover:text-slate-200 transition-colors line-clamp-1">
              {course.title}
            </Link>
            <ProgressBar value={completedCount} max={totalLessons || 1} size="xs" className="mt-1.5" />
            <p className="text-xs text-slate-400 mt-0.5">{completedCount}/{totalLessons} completed</p>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Module/Lesson list */}
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {course.modules.map((module) => (
            <div key={module.id} className="border-b border-slate-800/50">
              <button
                onClick={() => toggleModule(module.id)}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-slate-800/50 transition-colors text-left"
              >
                <div className="flex-1 min-w-0 mr-2">
                  <p className="text-xs font-semibold text-slate-300 line-clamp-1">{module.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{module.lessons?.length} lessons</p>
                </div>
                {openModules[module.id]
                  ? <ChevronUp className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  : <ChevronDown className="w-3.5 h-3.5 text-slate-500 shrink-0" />}
              </button>
              {openModules[module.id] && (
                <div>
                  {module.lessons?.map((lesson) => {
                    const isCurrent = lesson.id === lessonId;
                    const isDone = completedLessons.has(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        onClick={() => handleLessonClick(lesson)}
                        disabled={lesson.isLocked}
                        className={clsx(
                          'w-full flex items-center gap-2.5 px-4 py-2.5 text-left transition-colors',
                          isCurrent ? 'bg-primary-600/20 border-l-2 border-primary-500' : 'hover:bg-slate-800/50',
                          lesson.isLocked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                        )}
                      >
                        <div className="shrink-0">
                          {lesson.isLocked ? (
                            <Lock className="w-3.5 h-3.5 text-slate-500" />
                          ) : isDone ? (
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Play className={clsx('w-3.5 h-3.5', isCurrent ? 'text-primary-400' : 'text-slate-500')} />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={clsx(
                            'text-xs font-medium line-clamp-2 leading-snug',
                            isCurrent ? 'text-primary-300' : isDone ? 'text-slate-400' : 'text-slate-300'
                          )}>
                            {lesson.title}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">{lesson.duration}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-950 overflow-hidden">
        {/* Video */}
        <div className="bg-black flex-shrink-0" style={{ aspectRatio: '16/9', maxHeight: '60%' }}>
          <div className="w-full h-full flex items-center justify-center relative">
            {/* Mock video player */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
              <div className="w-20 h-20 rounded-full bg-primary-600/80 flex items-center justify-center cursor-pointer hover:bg-primary-500 transition-colors group">
                <Play className="w-9 h-9 text-white group-hover:scale-110 transition-transform" />
              </div>
              <p className="mt-4 text-slate-400 text-sm">{currentLesson.title}</p>
              <p className="text-slate-500 text-xs mt-1">{currentLesson.duration} · {currentLesson.moduleTitle}</p>
            </div>
          </div>
        </div>

        {/* Lesson info area */}
        <div className="flex-1 overflow-y-auto bg-white dark:bg-slate-900">
          {/* Lesson header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex-1 min-w-0 mr-4">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">{currentLesson.moduleTitle}</p>
              <h1 className="text-lg font-bold text-slate-900 dark:text-white leading-tight truncate">
                {currentLesson.title}
              </h1>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                variant={isCompleted ? 'success' : 'primary'}
                size="sm"
                onClick={handleMarkComplete}
                isLoading={isMarking}
                disabled={isCompleted}
                leftIcon={isCompleted ? CheckCircle : undefined}
              >
                {isCompleted ? 'Completed' : 'Mark Complete'}
              </Button>
              {/* Mobile sidebar toggle */}
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-slate-100 dark:border-slate-800 px-6">
            {['overview', 'resources', 'notes'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={clsx(
                  'px-4 py-3 text-sm font-medium capitalize transition-colors border-b-2 -mb-px',
                  activeTab === tab
                    ? 'border-primary-600 text-primary-600 dark:text-primary-400 dark:border-primary-400'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="max-w-2xl">
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  In this lesson, we explore <strong className="text-slate-800 dark:text-slate-200">{currentLesson.title}</strong>. 
                  You'll learn the fundamental concepts and practical applications that are essential for mastering this topic.
                  Follow along with the video and practice with the exercises provided.
                </p>
                <div className="mt-4 p-4 rounded-xl bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-800">
                  <p className="text-sm font-semibold text-primary-700 dark:text-primary-400 mb-1">💡 Tip</p>
                  <p className="text-sm text-primary-600 dark:text-primary-300">
                    Pause the video whenever you need to practice. The best way to learn is by doing!
                  </p>
                </div>
              </div>
            )}
            {activeTab === 'resources' && (
              <div className="space-y-3 max-w-2xl">
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Downloadable resources for this lesson:</p>
                {[
                  { name: 'Lesson Slides', type: 'PDF', size: '2.4 MB' },
                  { name: 'Exercise Files', type: 'ZIP', size: '1.8 MB' },
                  { name: 'Cheat Sheet', type: 'PDF', size: '0.5 MB' },
                ].map((res) => (
                  <div key={res.name} className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                    <div className="w-10 h-10 rounded-lg bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{res.name}</p>
                      <p className="text-xs text-slate-400 dark:text-slate-500">{res.type} · {res.size}</p>
                    </div>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/30 text-primary-600 dark:text-primary-400">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <div className="flex items-center gap-2 pt-2">
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                  <a href="#" className="text-sm text-primary-600 dark:text-primary-400 hover:underline">
                    View additional resources →
                  </a>
                </div>
              </div>
            )}
            {activeTab === 'notes' && (
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 mb-3">
                  <StickyNote className="w-4 h-4 text-amber-500" />
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Your private notes for this lesson</p>
                </div>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Write your notes here... (auto-saved)"
                  rows={8}
                  className="input resize-none text-sm"
                />
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">Notes are saved locally to your browser.</p>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between px-6 pb-6">
            {prevLesson ? (
              <Button
                variant="secondary"
                size="sm"
                leftIcon={ChevronLeft}
                onClick={() => navigate(`/learn/${courseId}/${prevLesson.id}`)}
              >
                <span className="hidden sm:block">Previous</span>
              </Button>
            ) : <div />}
            {nextLesson ? (
              <Button
                size="sm"
                rightIcon={ChevronRight}
                onClick={() => navigate(`/learn/${courseId}/${nextLesson.id}`)}
                disabled={nextLesson.isLocked}
              >
                <span className="hidden sm:block">Next Lesson</span>
              </Button>
            ) : (
              <Button size="sm" variant="success" leftIcon={CheckCircle}>
                Course Complete!
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearnPage;
