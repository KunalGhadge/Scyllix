import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navigation, MobileNav } from './components/Navigation';
import { Dashboard } from './pages/Dashboard';
import { Scanner } from './pages/Scanner';
import { History } from './pages/History';
import { Education } from './pages/Education';
import { Settings } from './pages/Settings';
import { HistoryItem, UserSettings } from './types';

const App: React.FC = () => {
  // Persist history in localStorage
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    const saved = localStorage.getItem('blink_history');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist settings
  const [settings, setSettings] = useState<UserSettings>(() => {
    const saved = localStorage.getItem('blink_settings');
    return saved ? JSON.parse(saved) : {
      theme: 'dark', // Default to dark for Scyllix
      sensitivity: 'standard',
      notifications: true,
      autoClearHistory: false
    };
  });

  useEffect(() => {
    localStorage.setItem('blink_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('blink_settings', JSON.stringify(settings));
    // Enforce dark mode class
    document.documentElement.classList.add('dark');
  }, [settings]);

  const addHistoryItem = (item: HistoryItem) => {
    setHistory(prev => [item, ...prev]);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const updateSettings = (newSettings: Partial<UserSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  return (
    <HashRouter>
      <div className="flex min-h-screen font-sans bg-bg-main text-text-main selection:bg-accent-cyan selection:text-bg-main">
        {/* Sidebar for Desktop */}
        <Navigation />

        {/* Main Content Area */}
        <main className="flex-1 md:ml-64 pb-24 md:pb-0">
          <Routes>
            <Route path="/" element={<Dashboard history={history} />} />
            <Route path="/scan" element={<Scanner onScanComplete={addHistoryItem} />} />
            <Route path="/history" element={<History history={history} onClear={clearHistory} />} />
            <Route path="/learn" element={<Education history={history} />} />
            <Route path="/settings" element={
              <Settings 
                settings={settings} 
                updateSettings={updateSettings} 
                onClearHistory={clearHistory}
              />
            } />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Mobile Navigation */}
        <MobileNav />
      </div>
    </HashRouter>
  );
};

export default App;