import { Link } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';

export const Header = () => {
  return (
    <header className="bg-white dark:bg-neutral-800 shadow-sm border-b border-neutral-200 dark:border-neutral-700 sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-primary-600 dark:text-primary-400">
            <MessageSquare size={24} />
            <span className="text-xl font-bold">Feedback Hub</span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              to="/"
              className="text-neutral-700 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              Accueil
            </Link>
            <Link
              to="/feedback"
              className="text-neutral-700 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              Partager mon feedback
            </Link>
            <Link
              to="/faq"
              className="text-neutral-700 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              FAQ
            </Link>
            <Link
              to="/admin/login"
              className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
            >
              Admin
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

