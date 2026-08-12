import { Search, X } from 'lucide-react';
import clsx from 'clsx';

const SearchBar = ({
  value,
  onChange,
  placeholder = 'Search...',
  className = '',
  size = 'md',
  onClear,
}) => {
  const sizes = {
    sm: 'py-1.5 text-sm',
    md: 'py-2.5 text-sm',
    lg: 'py-3 text-base',
  };

  return (
    <div className={clsx('relative', className)}>
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={clsx(
          'w-full pl-10 pr-10 rounded-xl border border-slate-200 bg-white text-slate-800',
          'placeholder:text-slate-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500',
          'transition-all duration-200',
          'dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100 dark:placeholder:text-slate-500',
          sizes[size]
        )}
        aria-label={placeholder}
      />
      {value && (
        <button
          onClick={() => { onChange(''); onClear?.(); }}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-md text-slate-400 hover:text-slate-600 transition-colors"
          aria-label="Clear search"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
