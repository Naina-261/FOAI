import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-12">
      <div className="max-w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">About</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Real-time ISS tracking with integrated news and AI-powered insights.
            </p>
          </div>

          {/* Data Sources */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Data Sources</h3>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>• ISS Position: Open Notify API</li>
              <li>• Location: OpenStreetMap Nominatim</li>
              <li>• News: NewsData.io</li>
              <li>• AI: Hugging Face</li>
            </ul>
          </div>

          {/* Status */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Status</h3>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-gray-600 dark:text-gray-400">All systems operational</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 pt-6">
          <p className="text-center text-sm text-gray-600 dark:text-gray-400">
            © 2026 ISS & News AI Dashboard. Built with React & Vite.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
