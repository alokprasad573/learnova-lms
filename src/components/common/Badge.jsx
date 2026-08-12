import clsx from 'clsx';

const variants = {
  blue: 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300',
  green: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  yellow: 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
  red: 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300',
  slate: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
  purple: 'bg-violet-50 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300',
  orange: 'bg-orange-50 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
  teal: 'bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300',
};

const Badge = ({ children, variant = 'blue', className = '', dot = false, icon: Icon }) => {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium',
        variants[variant],
        className
      )}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
      {Icon && <Icon className="w-3.5 h-3.5" />}
      {children}
    </span>
  );
};

// Difficulty badge helper
export const DifficultyBadge = ({ level }) => {
  const map = {
    Beginner: 'green',
    Intermediate: 'yellow',
    Advanced: 'red',
  };
  return <Badge variant={map[level] || 'slate'}>{level}</Badge>;
};

// Status badge helper
export const StatusBadge = ({ status }) => {
  const map = {
    active: { variant: 'green', label: 'Active' },
    inactive: { variant: 'slate', label: 'Inactive' },
    suspended: { variant: 'red', label: 'Suspended' },
    pending: { variant: 'yellow', label: 'Pending' },
    submitted: { variant: 'blue', label: 'Submitted' },
    graded: { variant: 'green', label: 'Graded' },
    late: { variant: 'red', label: 'Late' },
    published: { variant: 'green', label: 'Published' },
    draft: { variant: 'slate', label: 'Draft' },
    completed: { variant: 'green', label: 'Completed' },
    failed: { variant: 'red', label: 'Failed' },
    student: { variant: 'blue', label: 'Student' },
    instructor: { variant: 'purple', label: 'Instructor' },
    admin: { variant: 'orange', label: 'Admin' },
  };
  const config = map[status] || { variant: 'slate', label: status };
  return <Badge variant={config.variant} dot>{config.label}</Badge>;
};

export default Badge;
