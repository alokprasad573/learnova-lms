import { useToast } from '../../context/ToastContext';
import { CheckCircle, AlertCircle, Info, XCircle, X } from 'lucide-react';
import clsx from 'clsx';

const icons = {
  success: CheckCircle,
  error: XCircle,
  warning: AlertCircle,
  info: Info,
};

const toastStyles = {
  success: 'bg-white dark:bg-slate-800 border-l-4 border-emerald-500',
  error: 'bg-white dark:bg-slate-800 border-l-4 border-red-500',
  warning: 'bg-white dark:bg-slate-800 border-l-4 border-amber-500',
  info: 'bg-white dark:bg-slate-800 border-l-4 border-primary-500',
};

const iconStyles = {
  success: 'text-emerald-500',
  error: 'text-red-500',
  warning: 'text-amber-500',
  info: 'text-primary-500',
};

const Toast = ({ toast, onRemove }) => {
  const Icon = icons[toast.type] || Info;
  return (
    <div className={clsx(
      'flex items-start gap-3 px-4 py-3.5 rounded-xl shadow-xl',
      'w-80 max-w-full animate-slide-in',
      toastStyles[toast.type]
    )}>
      <Icon className={clsx('w-5 h-5 shrink-0 mt-0.5', iconStyles[toast.type])} />
      <div className="flex-1 min-w-0">
        {toast.title && (
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{toast.title}</p>
        )}
        <p className={clsx('text-sm text-slate-600 dark:text-slate-300', toast.title && 'mt-0.5')}>
          {toast.message}
        </p>
      </div>
      <button
        onClick={() => onRemove(toast.id)}
        className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors shrink-0 mt-0.5"
        aria-label="Dismiss notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

const ToastContainer = () => {
  const { toasts, remove } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-[9999] flex flex-col gap-2"
      aria-live="polite"
      aria-label="Notifications"
    >
      {toasts.map(toast => (
        <Toast key={toast.id} toast={toast} onRemove={remove} />
      ))}
    </div>
  );
};

export default ToastContainer;
