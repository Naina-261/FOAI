import React, { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import Footer from '../components/layout/Footer.jsx';
import ISSTracker from '../components/iss/ISSTracker';
import NewsDashboard from '../components/news/NewsDashboard';
import ChatBot from '../components/chatbot/ChatBot';
import { useTheme } from '../hooks/useTheme';
import { useISSData } from '../hooks/useISSData';
import { useNewsData } from '../hooks/useNewsData';
import { Menu } from 'lucide-react';

const Dashboard = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('iss');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const issData = useISSData();
  const newsData = useNewsData();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar theme={theme} onThemeToggle={toggleTheme} />

      <div className="flex">
        {/* Sidebar */}
        <div className="hidden md:block">
          <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden fixed top-16 left-4 z-30">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6 text-gray-900 dark:text-white" />
          </button>
        </div>

        {/* Mobile Sidebar */}
        {sidebarOpen && (
          <Sidebar
            isMobile
            activeSection={activeSection}
            onSectionChange={setActiveSection}
            onClose={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* ISS Section */}
            {activeSection === 'iss' && (
              <ISSTracker issData={issData} />
            )}

            {/* News Section */}
            {activeSection === 'news' && (
              <NewsDashboard newsData={newsData} />
            )}

            {/* Charts/Analytics Section */}
            {activeSection === 'charts' && (
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Analytics</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">ISS Speed Chart</h3>
                    <p className="text-gray-600 dark:text-gray-400">Speed analytics available in ISS Tracker section</p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">News Distribution</h3>
                    <p className="text-gray-600 dark:text-gray-400">News distribution chart available in News section</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Footer />
        </main>
      </div>

      {/* Chatbot Widget */}
      <ChatBot
        issData={issData}
        astronauts={issData.astronauts}
        news={newsData.news}
      />
    </div>
  );
};

export default Dashboard;
