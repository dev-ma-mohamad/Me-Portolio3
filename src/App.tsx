import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { PreferencesProvider } from './context/PreferencesContext';
import Home from './pages/Home';

const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));

export function App() {
  return (
    <PreferencesProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col bg-[#F8F8F8] text-[#0B1221] dark:bg-[#080808] dark:text-[#F4F7FC]">
          <LoadingScreen />
          <Navbar />
          <div className="flex-1">
            <Suspense
              fallback={
                <div className="flex min-h-[60vh] items-center justify-center">
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">Loading...</p>
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects/:slug" element={<ProjectDetails />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </PreferencesProvider>
  );
}

export default App;
