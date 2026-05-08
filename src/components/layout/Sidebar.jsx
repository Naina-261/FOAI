import React from 'react';
import { Satellite, Radio, Newspaper, MessageCircle } from 'lucide-react';

const Sidebar = ({ activeSection, onSectionChange, isMobile, onClose }) => {
  const sections = [
    { id: 'iss', label: 'ISS Tracker', icon: Satellite },
    { id: 'news', label: 'News', icon: Newspaper },
    { id: 'charts', label: 'Analytics', icon: Radio },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isMobile && onClose && (
        <div
          className="fixed inset-0 bg-black/50 z-30"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`${
          isMobile
            ? 'fixed left-0 top-16 z-40 w-64 h-[calc(100vh-4rem)] bg-white dark:bg-gray-900 shadow-lg'
            : 'w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800'
        } transition-transform duration-300`}
      >
        <nav className="p-4">
          <div className="space-y-2">
            {sections.map(section => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => {
                    onSectionChange(section.id);
                    if (isMobile && onClose) onClose();
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeSection === section.id
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{section.label}</span>
                </button>
              );
            })}
          </div>

          {/* Footer info */}
          <div className="mt-8 pt-4 border-t border-gray-200 dark:border-gray-800">
            <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
              ISS & News AI Dashboard
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-1">
              Real-time tracking
            </p>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
