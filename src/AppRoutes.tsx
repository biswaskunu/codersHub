import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import NotFoundPage from './pages/NotFoundPage';
import PageSkeleton from './components/layout/PageSkeleton';
import ThemeToggle from './components/layout/ThemeToggle';

// Everything except the landing page is code-split and loaded on demand.
const MenuPage = lazy(() => import('./pages/MenuPage'));
const LearningPathsPage = lazy(() => import('./pages/LearningPathsPage'));
const SnippetsPage = lazy(() => import('./pages/SnippetsPage'));
const AuthPage = lazy(() => import('./pages/AuthPage'));

export default function AppRoutes() {
  return (
    <>
      <Suspense fallback={<PageSkeleton />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/learning-paths" element={<LearningPathsPage />} />
          <Route path="/snippets" element={<SnippetsPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
      <ThemeToggle />
    </>
  );
}
