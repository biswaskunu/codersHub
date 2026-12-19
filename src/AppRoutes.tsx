import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import NotFoundPage from "./pages/NotFoundPage";
import PageSkeleton from "./components/layout/PageSkeleton";
import ThemeToggle from "./components/layout/ThemeToggle";

const RoadmapsPage = lazy(() => import("./pages/LearningPathsPage"));
const PlaygroundPage = lazy(() => import("./pages/PlaygroundPage"));

export default function AppRoutes() {
  return (
    <>
      <Suspense fallback={<PageSkeleton />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/roadmaps" element={<RoadmapsPage />} />
          <Route path="/playground" element={<PlaygroundPage />} />
          {/* Keep old roadmap URLs working while the navigation uses /roadmaps. */}
          <Route
            path="/learning-paths"
            element={<Navigate to="/roadmaps" replace />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
      <ThemeToggle />
    </>
  );
}
