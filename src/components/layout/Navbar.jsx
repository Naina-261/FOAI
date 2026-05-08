import { Satellite } from 'lucide-react';
import ThemeToggle from '../common/ThemeToggle';

const Navbar = ({ theme, onThemeToggle }) => {
  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-40 shadow-sm">
      <div className="max-w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Satellite className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">ISS & News AI Dashboard</h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">Live orbit, news, and assistant</p>
            </div>
          </div>

          {/* Theme Toggle */}
          <ThemeToggle theme={theme} onToggle={onThemeToggle} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
