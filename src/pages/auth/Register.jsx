import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, UserCheck, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/common/Button';
import clsx from 'clsx';

const roles = [
  { value: 'student', label: 'Student', desc: 'I want to learn new skills', icon: '🎓' },
  { value: 'instructor', label: 'Instructor', desc: 'I want to teach and create courses', icon: '👨‍🏫' },
];

const Register = () => {
  const { register } = useAuth();
  const { success } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '', role: 'student', terms: false,
  });
  const [showPw, setShowPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Full name is required';
    else if (form.name.trim().length < 2) errs.name = 'Name must be at least 2 characters';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Please enter a valid email';
    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 8) errs.password = 'Password must be at least 8 characters';
    if (!form.confirmPassword) errs.confirmPassword = 'Please confirm your password';
    else if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    if (!form.terms) errs.terms = 'You must accept the Terms of Service';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setIsLoading(true);
    try {
      await register({ name: form.name, email: form.email, password: form.password, role: form.role });
      success('Account created! Welcome to Learnova 🎉');
      navigate(form.role === 'instructor' ? '/instructor' : '/dashboard', { replace: true });
    } catch (err) {
      setErrors({ general: err.message });
    } finally {
      setIsLoading(false);
    }
  };

  const Field = ({ id, label, error, children }) => (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );

  return (
    <div className="min-h-screen flex bg-surface dark:bg-dark-bg">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-center flex-1 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white p-12 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5" />
        <div className="absolute bottom-20 -left-20 w-64 h-64 rounded-full bg-white/5" />

        <div className="relative z-10 max-w-sm">
          <Link to="/" className="flex items-center gap-2.5 mb-14">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
              <span className="font-bold text-xl">L</span>
            </div>
            <span className="font-bold text-2xl">Learnova</span>
          </Link>

          <h1 className="text-4xl font-bold leading-tight mb-4">
            Start learning<br />
            for free.<br />
            <span className="text-primary-300">Today.</span>
          </h1>
          <p className="text-primary-200 text-lg mb-10 leading-relaxed">
            Access world-class courses, track your progress, and earn certificates — all in one platform.
          </p>

          {/* Feature list */}
          <div className="space-y-3">
            {[
              '200+ expert-led courses',
              'Learn at your own pace',
              'Certificates upon completion',
              'Community of 50K+ learners',
            ].map((f) => (
              <div key={f} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-400 flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-primary-100 text-sm">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-10 overflow-y-auto">
        <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center">
            <span className="text-white font-bold text-lg">L</span>
          </div>
          <span className="font-bold text-2xl text-slate-900 dark:text-white">
            Learn<span className="text-primary-600">ova</span>
          </span>
        </Link>

        <div className="w-full max-w-sm">
          <div className="mb-7">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Create your account</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">Join Learnova and start learning</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {errors.general && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <p className="text-sm text-red-700 dark:text-red-400">{errors.general}</p>
              </div>
            )}

            {/* Role selection */}
            <div>
              <label className="label">I want to</label>
              <div className="grid grid-cols-2 gap-2">
                {roles.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, role: r.value }))}
                    className={clsx(
                      'flex flex-col items-start p-3 rounded-xl border text-left transition-all',
                      form.role === r.value
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 bg-white dark:bg-slate-800'
                    )}
                  >
                    <span className="text-xl mb-1">{r.icon}</span>
                    <span className={clsx('text-sm font-semibold', form.role === r.value ? 'text-primary-700 dark:text-primary-400' : 'text-slate-700 dark:text-slate-200')}>
                      {r.label}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{r.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Name */}
            <Field id="reg-name" label="Full name" error={errors.name}>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  id="reg-name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Alex Johnson"
                  className={clsx('input pl-10', errors.name && 'input-error')}
                />
              </div>
            </Field>

            {/* Email */}
            <Field id="reg-email" label="Email address" error={errors.email}>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  id="reg-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="you@example.com"
                  className={clsx('input pl-10', errors.email && 'input-error')}
                />
              </div>
            </Field>

            {/* Password */}
            <Field id="reg-password" label="Password" error={errors.password}>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  id="reg-password"
                  type={showPw ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={form.password}
                  onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                  placeholder="Min. 8 characters"
                  className={clsx('input pl-10 pr-10', errors.password && 'input-error')}
                />
                <button type="button" onClick={() => setShowPw((p) => !p)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  aria-label={showPw ? 'Hide password' : 'Show password'}>
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </Field>

            {/* Confirm password */}
            <Field id="reg-confirm" label="Confirm password" error={errors.confirmPassword}>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  id="reg-confirm"
                  type={showConfirmPw ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={form.confirmPassword}
                  onChange={(e) => setForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                  placeholder="Repeat your password"
                  className={clsx('input pl-10 pr-10', errors.confirmPassword && 'input-error')}
                />
                <button type="button" onClick={() => setShowConfirmPw((p) => !p)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  aria-label={showConfirmPw ? 'Hide confirm password' : 'Show confirm password'}>
                  {showConfirmPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </Field>

            {/* Terms */}
            <div>
              <div className="flex items-start gap-2.5">
                <input
                  id="reg-terms"
                  type="checkbox"
                  checked={form.terms}
                  onChange={(e) => setForm((p) => ({ ...p, terms: e.target.checked }))}
                  className="w-4 h-4 mt-0.5 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                />
                <label htmlFor="reg-terms" className="text-sm text-slate-600 dark:text-slate-400">
                  I agree to the{' '}
                  <a href="#" className="text-primary-600 dark:text-primary-400 hover:underline font-medium">Terms of Service</a>
                  {' '}and{' '}
                  <a href="#" className="text-primary-600 dark:text-primary-400 hover:underline font-medium">Privacy Policy</a>
                </label>
              </div>
              {errors.terms && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.terms}</p>}
            </div>

            <Button type="submit" size="lg" fullWidth isLoading={isLoading} leftIcon={!isLoading ? UserCheck : undefined} id="register-submit">
              Create account
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
