import { Link } from 'react-router-dom';
import { Star, Users, Clock, BookOpen, Lock } from 'lucide-react';
import { DifficultyBadge } from '../common/Badge';
import ProgressBar from '../common/ProgressBar';
import clsx from 'clsx';

const CourseCard = ({ course, variant = 'default', showProgress = false }) => {
  const {
    id, title, instructorName, category, difficulty, rating, totalStudents, duration,
    totalLessons, isFree, price, isPublished, bgColor, color, enrollmentProgress,
    shortDescription,
  } = course;

  return (
    <Link
      to={`/courses/${id}`}
      className={clsx(
        'card-hover flex flex-col group overflow-hidden',
        variant === 'compact' && 'flex-row'
      )}
      aria-label={`View course: ${title}`}
    >
      {/* Thumbnail */}
      <div className={clsx(
        'relative overflow-hidden shrink-0',
        variant === 'compact' ? 'w-24 h-20 rounded-xl' : 'h-40 rounded-t-2xl rounded-b-none',
        bgColor || 'bg-gradient-to-br from-primary-600 to-primary-800'
      )}>
        <div className="absolute inset-0 flex items-center justify-center">
          <BookOpen className="w-10 h-10 text-white/30" />
        </div>
        {/* Category pill */}
        {variant !== 'compact' && (
          <div className="absolute top-3 left-3">
            <span className="px-2 py-1 rounded-lg bg-black/30 backdrop-blur text-white text-xs font-medium">
              {category}
            </span>
          </div>
        )}
        {/* Free badge */}
        {isFree && (
          <div className="absolute top-3 right-3">
            <span className="px-2 py-1 rounded-lg bg-emerald-500 text-white text-xs font-bold">FREE</span>
          </div>
        )}
        {!isPublished && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <Lock className="w-6 h-6 text-white" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className={clsx('flex flex-col flex-1', variant === 'compact' ? 'p-3' : 'p-4')}>
        {variant !== 'compact' && (
          <div className="flex items-center gap-2 mb-2">
            <DifficultyBadge level={difficulty} />
          </div>
        )}

        <h3 className={clsx(
          'font-semibold text-slate-800 dark:text-slate-100 leading-snug',
          'group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors',
          variant === 'compact' ? 'text-sm line-clamp-2' : 'text-base line-clamp-2 mb-1'
        )}>
          {title}
        </h3>

        {shortDescription && variant !== 'compact' && (
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-2">{shortDescription}</p>
        )}

        <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
          by <span className="font-medium text-slate-600 dark:text-slate-300">{instructorName}</span>
        </p>

        {variant !== 'compact' && (
          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mb-3">
            <span className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="font-semibold text-slate-700 dark:text-slate-200">{rating}</span>
              <span>({totalStudents?.toLocaleString()})</span>
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {duration}
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" /> {totalLessons} lessons
            </span>
          </div>
        )}

        {/* Progress bar */}
        {showProgress && enrollmentProgress !== undefined && (
          <div className="mb-3">
            <ProgressBar value={enrollmentProgress} showLabel label="Progress" size="sm" />
          </div>
        )}

        {/* Price / action */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-slate-100 dark:border-slate-700">
          <div>
            {isFree ? (
              <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">Free</span>
            ) : (
              <span className="text-sm font-bold text-slate-800 dark:text-slate-100">${price}</span>
            )}
          </div>
          <span className="text-xs font-medium text-primary-600 dark:text-primary-400 group-hover:underline">
            {showProgress && enrollmentProgress > 0 ? 'Continue →' : 'View Course →'}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
