import { BookOpen, Search, AlertCircle } from 'lucide-react';
import clsx from 'clsx';

const EmptyState = ({
  title = 'Nothing here yet',
  description,
  icon: Icon = BookOpen,
  action,
  className = '',
}) => (
  <div className={clsx('flex flex-col items-center justify-center py-16 px-6 text-center', className)}>
    <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-700/50 flex items-center justify-center mb-4">
      <Icon className="w-8 h-8 text-slate-400 dark:text-slate-500" />
    </div>
    <h3 className="text-base font-semibold text-slate-700 dark:text-slate-200 mb-1">{title}</h3>
    {description && (
      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">{description}</p>
    )}
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export const LoadingState = ({ message = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center py-16 gap-4">
    <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
    <p className="text-sm text-slate-500 dark:text-slate-400">{message}</p>
  </div>
);

export const ErrorState = ({ title = 'Something went wrong', message, onRetry }) => (
  <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
    <div className="w-16 h-16 rounded-2xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center mb-4">
      <AlertCircle className="w-8 h-8 text-red-500" />
    </div>
    <h3 className="text-base font-semibold text-slate-700 dark:text-slate-200 mb-1">{title}</h3>
    {message && <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">{message}</p>}
    {onRetry && (
      <button
        onClick={onRetry}
        className="mt-5 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-xl hover:bg-primary-700 transition-colors"
      >
        Try Again
      </button>
    )}
  </div>
);

export const SearchEmptyState = ({ query }) => (
  <EmptyState
    icon={Search}
    title="No results found"
    description={`No results matched "${query}". Try adjusting your search or filters.`}
  />
);

// Skeleton loaders
export const CardSkeleton = () => (
  <div className="card p-4 animate-pulse">
    <div className="skeleton h-40 w-full mb-4 rounded-xl" />
    <div className="skeleton h-4 w-3/4 mb-2" />
    <div className="skeleton h-3 w-1/2 mb-4" />
    <div className="skeleton h-2 w-full mb-1" />
    <div className="skeleton h-8 w-full mt-4 rounded-xl" />
  </div>
);

export const TableRowSkeleton = ({ cols = 5 }) => (
  <tr className="animate-pulse">
    {Array.from({ length: cols }).map((_, i) => (
      <td key={i} className="px-4 py-4">
        <div className="skeleton h-4 w-full rounded" />
      </td>
    ))}
  </tr>
);

export default EmptyState;
