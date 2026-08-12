import clsx from 'clsx';

const sizeMap = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-xl',
  '2xl': 'w-20 h-20 text-2xl',
};

const colorMap = [
  'bg-blue-500',
  'bg-violet-500',
  'bg-emerald-500',
  'bg-amber-500',
  'bg-rose-500',
  'bg-teal-500',
  'bg-indigo-500',
  'bg-orange-500',
];

const getColor = (name = '') => {
  const code = name.charCodeAt(0) || 0;
  return colorMap[code % colorMap.length];
};

const UserAvatar = ({ user, size = 'md', className = '', showName = false, showEmail = false }) => {
  const sizeClass = sizeMap[size] || sizeMap.md;
  const bgColor = getColor(user?.name || user?.initials);
  const initials = user?.initials || (user?.name ? user.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase() : '?');

  const avatar = (
    <div
      className={clsx(
        'rounded-full flex items-center justify-center font-semibold text-white shrink-0',
        sizeClass,
        bgColor,
        className
      )}
      aria-label={`Avatar for ${user?.name || 'User'}`}
    >
      {user?.avatar ? (
        <img
          src={user.avatar}
          alt={user.name}
          className="w-full h-full rounded-full object-cover"
          onError={(e) => { e.target.style.display = 'none'; }}
        />
      ) : (
        initials
      )}
    </div>
  );

  if (!showName && !showEmail) return avatar;

  return (
    <div className="flex items-center gap-3">
      {avatar}
      <div>
        {showName && (
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-none">
            {user?.name}
          </p>
        )}
        {showEmail && (
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{user?.email}</p>
        )}
      </div>
    </div>
  );
};

export default UserAvatar;
