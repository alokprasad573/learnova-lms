import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, LogIn, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/common/Button';
import clsx from 'clsx';

const Login = () => {
  const { login } = useAuth();
  const { success, error: toastError } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname;

  const [form, setForm] = useState({ email: '', password: '', rememberMe: false });
  const [showPw, setShowPw] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const roleRedirects = {
    student: '/dashboard',
    instructor: '/instructor',
    admin: '/admin',
  };

  const demoAccounts = [
    { label: 'Student', email: 'student@learnova.com', color: 'text-primary-600' },
    { label: 'Instructor', email: 'instructor@learnova.com', color: 'text-violet-600' },
    { label: 'Admin', email: 'admin@learnova.com', color: 'text-orange-600' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.email.trim()) { setError('Please enter your email.'); return; }
    if (!form.password) { setError('Please enter your password.'); return; }
    setIsLoading(true);
    try {
      const user = await login(form.email, form.password, form.rememberMe);
      success(`Welcome back, ${user.name.split(' ')[0]}! 👋`);
      const redirect = from || roleRedirects[user.role] || '/dashboard';
      navigate(redirect, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemo = (email) => {
    setForm((p) => ({ ...p, email, password: 'password' }));
    setError('');
  };

  return (
    <div className="min-h-screen flex bg-surface dark:bg-dark-bg">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col flex-1 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white p-12 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5" />
        <div className="absolute bottom-20 -left-20 w-64 h-64 rounded-full bg-white/5" />
        <div className="absolute top-1/2 right-10 w-40 h-40 rounded-full bg-white/5" />

        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-2.5 mb-16">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
              <span className="font-bold text-xl">L</span>
            </div>
            <span className="font-bold text-2xl">Learnova</span>
          </Link>

          <h1 className="text-4xl font-bold leading-tight mb-4">
            Transform your<br />
            learning journey<br />
            <span className="text-primary-300">today.</span>
          </h1>
          <p className="text-primary-200 text-lg mb-10 max-w-sm leading-relaxed">
            Join thousands of learners and instructors on Learnova's modern learning platform.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6">
            {[
              { value: '50K+', label: 'Students' },
              { value: '200+', label: 'Courses' },
              { value: '98%', label: 'Satisfaction' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-bold">{s.value}</p>
                <p className="text-sm text-primary-300">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className="relative z-10 mt-auto">
          <div className="bg-white/10 backdrop-blur rounded-2xl p-5 border border-white/10">
            <p className="text-sm text-primary-100 italic leading-relaxed mb-3">
              "Learnova helped me land my first developer job in just 6 months. The courses are incredibly practical and the platform is a joy to use."
            </p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold">AJ</div>
              <div>
                <p className="text-sm font-semibold">Alex Johnson</p>
                <p className="text-xs text-primary-300">Junior Developer at TechCorp</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 lg:max-w-xl">
        {/* Mobile logo */}
        <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center">
            <span className="text-white font-bold text-lg">L</span>
          </div>
          <span className="font-bold text-2xl text-slate-900 dark:text-white">
            Learn<span className="text-primary-600">ova</span>
          </span>
        </Link>

        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome back</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">Sign in to continue learning</p>
          </div>

          {/* Demo account pills */}
          <div className="mb-6">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">Quick demo login:</p>
            <div className="flex gap-2 flex-wrap">
              {demoAccounts.map((acc) => (
                <button
                  key={acc.email}
                  onClick={() => fillDemo(acc.email)}
                  className={clsx(
                    'px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors',
                    'border-slate-200 dark:border-slate-700 hover:border-primary-400',
                    'bg-white dark:bg-slate-800 hover:bg-primary-50 dark:hover:bg-primary-900/20',
                    acc.color
                  )}
                  type="button"
                >
                  {acc.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Error */}
            {error && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
              </div>
            )}

            {/* Email */}
            <div>
              <label htmlFor="login-email" className="label">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="you@example.com"
                  className={clsx('input pl-10', error && 'input-error')}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="login-password" className="label mb-0">Password</label>
                <Link
                  to="/forgot-password"
                  className="text-xs text-primary-600 dark:text-primary-400 hover:underline font-medium"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  id="login-password"
                  type={showPw ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={form.password}
                  onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                  placeholder="••••••••"
                  className={clsx('input pl-10 pr-10', error && 'input-error')}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((p) => !p)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-2.5">
              <input
                id="remember-me"
                type="checkbox"
                checked={form.rememberMe}
                onChange={(e) => setForm((p) => ({ ...p, rememberMe: e.target.checked }))}
                className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
              />
              <label htmlFor="remember-me" className="text-sm text-slate-600 dark:text-slate-400">
                Remember me for 30 days
              </label>
            </div>

            <Button
              type="submit"
              size="lg"
              fullWidth
              isLoading={isLoading}
              leftIcon={!isLoading ? LogIn : undefined}
              id="login-submit"
            >
              Sign in
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
            New to Learnova?{' '}
            <Link to="/register" className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
