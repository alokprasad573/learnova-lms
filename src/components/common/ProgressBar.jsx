import clsx from 'clsx';

const ProgressBar = ({
  value = 0,
  max = 100,
  size = 'sm',
  variant = 'primary',
  showLabel = false,
  label,
  className = '',
  animate = true,
}) => {
  const pct = Math.min(Math.max((value / max) * 100, 0), 100);

  const sizes = {
    xs: 'h-1',
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
    xl: 'h-4',
  };

  const variants = {
    primary: 'bg-primary-500',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-red-500',
  };

  return (
    <div className={className}>
      {(showLabel || label) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{label}</span>}
          {showLabel && (
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{Math.round(pct)}%</span>
          )}
        </div>
      )}
      <div
        className={clsx(
          'w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden',
          sizes[size]
        )}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label || `${Math.round(pct)}% complete`}
      >
        <div
          className={clsx(
            'h-full rounded-full',
            variants[variant],
            animate && 'transition-all duration-700 ease-out'
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
