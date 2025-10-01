/**
 * PooPro - Main App with Routing
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { usePoopStore } from './stores/poopStore';

// Pages
import { HomePage } from './pages/HomePage.tsx';
import { LineupPage } from './pages/LineupPage.tsx';
import { TechSpecsPage } from './pages/TechSpecsPage.tsx';
import { AnalyticsPage } from './pages/AnalyticsPage.tsx';
import { LogPoopPage } from './pages/LogPoopPage.tsx';
import { HistoryPage } from './pages/HistoryPage.tsx';
import { AccessoriesPage } from './pages/AccessoriesPage.tsx';

function App() {
  const { theme, entries, importData } = usePoopStore();

  // Load sample data on first launch
  useEffect(() => {
    if (entries.length === 0) {
      // Import sample data
      import('./utils/sampleData').then(({ generateSampleData }) => {
        const { matthewEntries, ozzieEntries } = generateSampleData();
        importData([], [...matthewEntries, ...ozzieEntries]);
      });
    }
  }, []);

  useEffect(() => {
    // Apply theme to document
    const root = document.documentElement;
    
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'light') {
      root.classList.remove('dark');
    } else {
      // Auto mode - use system preference
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (isDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, [theme]);

  return (
    <Router>
      <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-gray-100">
        <Navbar />
        <main className="pt-16">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/lineup" element={<LineupPage />} />
            <Route path="/tech-specs" element={<TechSpecsPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/log" element={<LogPoopPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/accessories" element={<AccessoriesPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
