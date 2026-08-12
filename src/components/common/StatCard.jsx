import clsx from 'clsx';

const StatCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  iconColor = 'text-primary-600',
  iconBg = 'bg-primary-50 dark:bg-primary-900/20',
  trend,
  trendLabel,
  className = '',
}) => {
  const isPositive = trend > 0;
  const isNegative = trend < 0;

  return (
    <div className={clsx('card p-5', className)}>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 truncate">{title}</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white tracking-tight">{value}</p>
          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
          )}
          {trend !== undefined && (
            <div className="mt-2 flex items-center gap-1">
              <span
                className={clsx(
                  'text-xs font-semibold',
                  isPositive && 'text-emerald-600 dark:text-emerald-400',
                  isNegative && 'text-red-500 dark:text-red-400',
                  !isPositive && !isNegative && 'text-slate-500'
                )}
              >
                {isPositive ? '↑' : isNegative ? '↓' : '→'} {Math.abs(trend)}%
              </span>
              {trendLabel && (
                <span className="text-xs text-slate-400 dark:text-slate-500">{trendLabel}</span>
              )}
            </div>
          )}
        </div>
        {Icon && (
          <div className={clsx('p-2.5 rounded-xl shrink-0 ml-3', iconBg)}>
            <Icon className={clsx('w-5 h-5', iconColor)} />
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
