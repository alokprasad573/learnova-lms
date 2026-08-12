import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star, Users, Clock, BookOpen, ChevronDown, ChevronUp, Play, Lock,
  CheckCircle, Award, ArrowLeft, Globe, BarChart, Share2,
} from 'lucide-react';
import { getCourseById } from '../../data/courses';
import { DifficultyBadge } from '../../components/common/Badge';
import ProgressBar from '../../components/common/ProgressBar';
import { LoadingState, ErrorState } from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import UserAvatar from '../../components/common/UserAvatar';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import clsx from 'clsx';

const CourseDetailPage = () => {
  const { id } = useParams();
  const { user, updateUser } = useAuth();
  const { success, info } = useToast();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openModules, setOpenModules] = useState({});
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      const c = getCourseById(id);
      if (!c) setError('Course not found');
      else {
        setCourse(c);
        // Open first module by default
        if (c.modules?.length > 0) setOpenModules({ [c.modules[0].id]: true });
      }
      setIsLoading(false);
    }, 500);
  }, [id]);

  const isEnrolled = user?.enrolledCourses?.includes(id);

  const handleEnroll = async () => {
    if (isEnrolled) {
      // Navigate to first lesson
      const firstLesson = course.modules?.[0]?.lessons?.[0];
      if (firstLesson) navigate(`/learn/${id}/${firstLesson.id}`);
      return;
    }
    setEnrolling(true);
    await new Promise((r) => setTimeout(r, 800));
    updateUser({ enrolledCourses: [...(user?.enrolledCourses || []), id] });
    success(`You've enrolled in "${course.title}"! 🎉`);
    setEnrolling(false);
  };

  const toggleModule = (moduleId) => {
    setOpenModules((p) => ({ ...p, [moduleId]: !p[moduleId] }));
  };

  if (isLoading) return <LoadingState message="Loading course..." />;
  if (error || !course) return <ErrorState title="Course not found" message="This course doesn't exist or has been removed." />;

  const completedLessons = course.modules.reduce((acc, m) => acc + m.lessons.filter((l) => l.isCompleted).length, 0);
  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const firstLesson = course.modules?.[0]?.lessons?.[0];

  const ratingBars = [
    { stars: 5, pct: 72 },
    { stars: 4, pct: 18 },
    { stars: 3, pct: 7 },
    { stars: 2, pct: 2 },
    { stars: 1, pct: 1 },
  ];

  return (
    <div className="min-h-screen bg-surface dark:bg-dark-bg">
      {/* Banner */}
      <div className={clsx('relative overflow-hidden py-12 px-6', course.bgColor)}>
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-5xl mx-auto">
          <Link to="/courses" className="inline-flex items-center gap-1.5 text-white/80 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to courses
          </Link>
          <div className="flex items-start gap-4 flex-wrap">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <span className="px-2.5 py-1 rounded-lg bg-white/20 text-white text-xs font-medium">{course.category}</span>
                <DifficultyBadge level={course.difficulty} />
                {course.isFree && <span className="px-2.5 py-1 rounded-lg bg-emerald-500 text-white text-xs font-bold">FREE</span>}
              </div>
              <h1 className="text-3xl font-bold text-white mb-3 leading-tight">{course.title}</h1>
              <p className="text-white/80 text-base mb-4 max-w-2xl">{course.shortDescription}</p>
              <div className="flex items-center gap-4 text-white/80 text-sm flex-wrap">
                <span className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="font-bold text-white">{course.rating}</span>
                  <span>({course.totalRatings?.toLocaleString()} ratings)</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4" /> {course.totalStudents?.toLocaleString()} students
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" /> {course.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" /> {course.totalLessons} lessons
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe className="w-4 h-4" /> {course.language}
                </span>
              </div>
              <p className="mt-3 text-white/60 text-xs">Last updated {course.lastUpdated}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left column */}
          <div className="flex-1 min-w-0 space-y-8">
            {/* Progress (if enrolled) */}
            {isEnrolled && (
              <div className="card p-5">
                <h2 className="font-semibold text-slate-800 dark:text-slate-100 mb-3">Your Progress</h2>
                <ProgressBar value={completedLessons} max={totalLessons || 1} showLabel label={`${completedLessons} of ${totalLessons} lessons completed`} size="md" />
                <Link
                  to={`/learn/${id}/${firstLesson?.id}`}
                  className="btn-primary btn w-full mt-4"
                >
                  <Play className="w-4 h-4" />
                  {completedLessons > 0 ? 'Continue Learning' : 'Start Learning'}
                </Link>
              </div>
            )}

            {/* What you'll learn */}
            <div className="card p-6">
              <h2 className="section-title mb-4">What You'll Learn</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {course.objectives?.map((obj, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-600 dark:text-slate-300">{obj}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Prerequisites */}
            {course.prerequisites?.length > 0 && (
              <div className="card p-6">
                <h2 className="section-title mb-3">Prerequisites</h2>
                <ul className="space-y-2">
                  {course.prerequisites.map((p, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Curriculum */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="section-title">Course Curriculum</h2>
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  {course.totalModules} modules · {course.totalLessons} lessons · {course.duration}
                </span>
              </div>
              <div className="space-y-2">
                {course.modules.map((module) => (
                  <div key={module.id} className="border border-slate-100 dark:border-dark-border rounded-xl overflow-hidden">
                    <button
                      onClick={() => toggleModule(module.id)}
                      className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-left"
                    >
                      <div className="flex-1 min-w-0 mr-3">
                        <p className="font-semibold text-slate-800 dark:text-slate-100 text-sm">{module.title}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {module.lessons?.length} lessons · {module.duration}
                        </p>
                      </div>
                      {openModules[module.id]
                        ? <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                        : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                    </button>
                    {openModules[module.id] && (
                      <div className="border-t border-slate-100 dark:border-dark-border divide-y divide-slate-50 dark:divide-dark-border">
                        {module.lessons?.map((lesson) => (
                          <div
                            key={lesson.id}
                            className={clsx(
                              'flex items-center gap-3 px-4 py-2.5',
                              lesson.isLocked ? 'opacity-60' : ''
                            )}
                          >
                            <div className="shrink-0">
                              {lesson.isLocked ? (
                                <Lock className="w-4 h-4 text-slate-400" />
                              ) : lesson.isCompleted ? (
                                <CheckCircle className="w-4 h-4 text-emerald-500" />
                              ) : (
                                <Play className="w-4 h-4 text-primary-500" />
                              )}
                            </div>
                            {lesson.isLocked || !isEnrolled ? (
                              <span className="text-sm text-slate-600 dark:text-slate-400 flex-1">{lesson.title}</span>
                            ) : (
                              <Link
                                to={`/learn/${id}/${lesson.id}`}
                                className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex-1"
                              >
                                {lesson.title}
                              </Link>
                            )}
                            <div className="flex items-center gap-2 shrink-0">
                              <span className={clsx(
                                'text-xs px-2 py-0.5 rounded-lg',
                                lesson.type === 'quiz' ? 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400' :
                                lesson.type === 'assignment' ? 'bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400' :
                                'bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400'
                              )}>
                                {lesson.type}
                              </span>
                              <span className="text-xs text-slate-400 dark:text-slate-500">{lesson.duration}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Instructor */}
            <div className="card p-6">
              <h2 className="section-title mb-4">Your Instructor</h2>
              <div className="flex items-start gap-4">
                <UserAvatar
                  user={{ name: course.instructorName, initials: course.instructorName.split(' ').map((n) => n[0]).join('') }}
                  size="xl"
                />
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-slate-100">{course.instructorName}</h3>
                  <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400 mt-1">
                    <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> {course.instructorRating} rating</span>
                    <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> Multiple courses</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-lg">{course.instructorBio}</p>
                </div>
              </div>
            </div>

            {/* Reviews */}
            {course.reviews?.length > 0 && (
              <div className="card p-6">
                <h2 className="section-title mb-4">Student Reviews</h2>
                {/* Rating summary */}
                <div className="flex items-start gap-8 mb-6">
                  <div className="text-center shrink-0">
                    <p className="text-5xl font-bold text-slate-900 dark:text-white">{course.rating}</p>
                    <div className="flex items-center gap-0.5 my-1">
                      {[1,2,3,4,5].map((s) => (
                        <Star key={s} className={clsx('w-4 h-4', s <= Math.round(course.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-300 dark:text-slate-600')} />
                      ))}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Course rating</p>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {ratingBars.map((r) => (
                      <div key={r.stars} className="flex items-center gap-2">
                        <ProgressBar value={r.pct} className="flex-1" size="sm" />
                        <div className="flex items-center gap-0.5 shrink-0 w-12">
                          {[...Array(r.stars)].map((_, i) => <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />)}
                        </div>
                        <span className="text-xs text-slate-500 dark:text-slate-400 w-8 text-right">{r.pct}%</span>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Review list */}
                <div className="space-y-5">
                  {course.reviews.map((review) => (
                    <div key={review.id} className="flex gap-4">
                      <UserAvatar user={{ name: review.userName }} size="md" className="shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-semibold text-sm text-slate-800 dark:text-slate-100">{review.userName}</p>
                          <div className="flex items-center gap-0.5">
                            {[1,2,3,4,5].map((s) => (
                              <Star key={s} className={clsx('w-3.5 h-3.5', s <= review.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-300')} />
                            ))}
                          </div>
                          <span className="text-xs text-slate-400 dark:text-slate-500">{review.date}</span>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">{review.comment}</p>
                        <button className="mt-1.5 text-xs text-slate-400 dark:text-slate-500 hover:text-slate-600 transition-colors">
                          👍 Helpful ({review.helpful})
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right sticky card */}
          <div className="lg:w-72 shrink-0">
            <div className="card p-5 lg:sticky lg:top-20">
              {/* Price */}
              <div className="text-center mb-4">
                {course.isFree ? (
                  <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">Free</p>
                ) : (
                  <p className="text-3xl font-bold text-slate-900 dark:text-white">${course.price}</p>
                )}
              </div>

              {/* Enroll button */}
              <Button
                fullWidth
                size="lg"
                onClick={handleEnroll}
                isLoading={enrolling}
                variant={isEnrolled ? 'outline' : 'primary'}
                id={`enroll-btn-${id}`}
              >
                {isEnrolled ? (
                  <><Play className="w-4 h-4" /> Continue Learning</>
                ) : (
                  <><Award className="w-4 h-4" /> {course.isFree ? 'Enroll for Free' : 'Enroll Now'}</>
                )}
              </Button>

              {/* Course info */}
              <div className="mt-5 space-y-2.5 text-sm">
                <h3 className="font-semibold text-slate-700 dark:text-slate-300">This course includes:</h3>
                {[
                  { icon: Clock, text: `${course.duration} on-demand video` },
                  { icon: BookOpen, text: `${course.totalLessons} lessons across ${course.totalModules} modules` },
                  { icon: BarChart, text: `${course.difficulty} level` },
                  { icon: Globe, text: `${course.language} language` },
                  { icon: Award, text: 'Certificate of completion' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2.5 text-slate-600 dark:text-slate-400">
                    <Icon className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>

              <button className="mt-4 w-full flex items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors">
                <Share2 className="w-4 h-4" /> Share course
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;
