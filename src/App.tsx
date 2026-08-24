import React, { useState, useEffect } from 'react';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { ComparisonProvider } from './context/ComparisonContext';
import { ThemeProvider } from './context/ThemeContext';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { ComparisonFloatingBar } from './components/ComparisonFloatingBar';

import { HomePage } from './pages/HomePage';
import { LocomotivesPage } from './pages/LocomotivesPage';
import { LocomotiveDetailPage } from './pages/LocomotiveDetailPage';
import { CoachesPage } from './pages/CoachesPage';
import { CoachDetailPage } from './pages/CoachDetailPage';
import { WagonsPage } from './pages/WagonsPage';
import { WagonDetailPage } from './pages/WagonDetailPage';
import { TrainTypesPage } from './pages/TrainTypesPage';
import { TrainTypeDetailPage } from './pages/TrainTypeDetailPage';
import { ComparePage } from './pages/ComparePage';
import { LearnDecoderQuizPage } from './pages/LearnDecoderQuizPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

export function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [favoritesDrawerOpen, setFavoritesDrawerOpen] = useState(false);

  // Synchronize history state with URL
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Keyboard shortcut Ctrl+K / Cmd+K for Global Search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Simple clean Router matcher
  const renderRoute = () => {
    const url = currentPath;

    // Detail pages
    if (url.startsWith('/engines/')) {
      const id = url.replace('/engines/', '').split('?')[0];
      return <LocomotiveDetailPage id={id} navigate={navigate} />;
    }
    if (url.startsWith('/coaches/')) {
      const id = url.replace('/coaches/', '').split('?')[0];
      return <CoachDetailPage id={id} navigate={navigate} />;
    }
    if (url.startsWith('/wagons/')) {
      const id = url.replace('/wagons/', '').split('?')[0];
      return <WagonDetailPage id={id} navigate={navigate} />;
    }
    if (url.startsWith('/trains/')) {
      const id = url.replace('/trains/', '').split('?')[0];
      return <TrainTypeDetailPage id={id} navigate={navigate} />;
    }

    // List & Core pages
    if (url.startsWith('/engines')) {
      const params = new URLSearchParams(window.location.search);
      return <LocomotivesPage navigate={navigate} initialCategory={params.get('category') || undefined} />;
    }
    if (url.startsWith('/coaches')) {
      const params = new URLSearchParams(window.location.search);
      return <CoachesPage navigate={navigate} initialFamily={params.get('family') || undefined} />;
    }
    if (url.startsWith('/wagons')) {
      const params = new URLSearchParams(window.location.search);
      return <WagonsPage navigate={navigate} initialCategory={params.get('category') || undefined} />;
    }
    if (url.startsWith('/trains')) {
      return <TrainTypesPage navigate={navigate} />;
    }
    if (url.startsWith('/compare')) {
      return <ComparePage navigate={navigate} />;
    }
    if (url.startsWith('/learn')) {
      return <LearnDecoderQuizPage navigate={navigate} />;
    }
    if (url.startsWith('/admin/login')) {
      return <AdminLoginPage navigate={navigate} />;
    }
    if (url.startsWith('/admin')) {
      return <AdminDashboardPage navigate={navigate} />;
    }

    // Default Home Page
    return <HomePage navigate={navigate} openSearch={() => setSearchModalOpen(true)} />;
  };

  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <FavoritesProvider>
            <ComparisonProvider>
              <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 selection:bg-blue-600 selection:text-white font-sans antialiased transition-colors duration-200">
                {/* Sticky Navbar */}
                <Navbar
                  currentPath={currentPath}
                  navigate={navigate}
                  openSearch={() => setSearchModalOpen(true)}
                  openFavorites={() => setFavoritesDrawerOpen(true)}
                />

                {/* Main Content Area */}
                <main className="flex-1">
                  {renderRoute()}
                </main>

                {/* Footer */}
                <Footer navigate={navigate} />

                {/* Global Modals & Floating Tools */}
                <GlobalSearchModal
                  isOpen={searchModalOpen}
                  onClose={() => setSearchModalOpen(false)}
                  navigate={navigate}
                />

                <FavoritesDrawer
                  isOpen={favoritesDrawerOpen}
                  onClose={() => setFavoritesDrawerOpen(false)}
                  navigate={navigate}
                />

                <ComparisonFloatingBar
                  navigate={navigate}
                  currentPath={currentPath}
                />
              </div>
            </ComparisonProvider>
          </FavoritesProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
