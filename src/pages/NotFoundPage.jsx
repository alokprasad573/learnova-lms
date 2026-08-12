import { Link, useNavigate } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import Button from '../components/common/Button';

const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface dark:bg-dark-bg px-6">
      <div className="text-center max-w-md">
        <div className="text-8xl font-black text-slate-200 dark:text-slate-800 mb-4 select-none">404</div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Page not found</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-8">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Button variant="secondary" leftIcon={ArrowLeft} onClick={() => navigate(-1)}>Go Back</Button>
          <Link to="/" className="btn-primary btn">
            <Home className="w-4 h-4" /> Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
