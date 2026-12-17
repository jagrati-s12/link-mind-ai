import React, { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { CaptureModal } from './components/CaptureModal';
import { useAuth } from './context/AuthContext';

// Pages
import { Dashboard } from './pages/Dashboard';
import { Inbox } from './pages/Inbox';
import { Resources } from './pages/Resources';
import { Courses } from './pages/Courses';
import { CourseTracker } from './pages/CourseTracker';
import { Internships } from './pages/Internships';
import { Jobs } from './pages/Jobs';
import { Hackathons } from './pages/Hackathons';
import { Collections } from './pages/Collections';
import { CollectionDetail } from './pages/CollectionDetail';
import { ResourceDetail } from './pages/ResourceDetail';
import { Skills } from './pages/Skills';
import { Roadmaps } from './pages/Roadmaps';
import { Applications } from './pages/Applications';
import { Assistant } from './pages/Assistant';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { Login } from './pages/Login';

export const App: React.FC = () => {
  const [isCaptureOpen, setIsCaptureOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const location = useLocation();
  const queryClient = useQueryClient();
  const { isAuthenticated, isLoading } = useAuth();

  const handleCaptureSuccess = () => {
    queryClient.invalidateQueries();
  };

  // Dedicated full-screen route for Authentication
  if (location.pathname === '/login') {
    return <Login />;
  }

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300">
        Loading...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans overflow-hidden">
      {/* Sidebar navigation */}
      <Sidebar
        onOpenCapture={() => setIsCaptureOpen(true)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      {/* Main content pane */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header
          onOpenCapture={() => setIsCaptureOpen(true)}
          isSidebarCollapsed={isSidebarCollapsed}
          onToggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />

        <main className="flex-1 overflow-y-auto px-6 py-8 custom-scrollbar">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard onOpenCapture={() => setIsCaptureOpen(true)} />} />
            <Route path="/inbox" element={<Inbox onOpenCapture={() => setIsCaptureOpen(true)} />} />
            <Route path="/resources" element={<Resources onOpenCapture={() => setIsCaptureOpen(true)} />} />
            <Route path="/courses" element={<Courses onOpenCapture={() => setIsCaptureOpen(true)} />} />
            <Route path="/course-tracker" element={<CourseTracker onOpenCapture={() => setIsCaptureOpen(true)} />} />
            <Route path="/internships" element={<Internships onOpenCapture={() => setIsCaptureOpen(true)} />} />
            <Route path="/jobs" element={<Jobs onOpenCapture={() => setIsCaptureOpen(true)} />} />
            <Route path="/hackathons" element={<Hackathons onOpenCapture={() => setIsCaptureOpen(true)} />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/collections/:id" element={<CollectionDetail />} />
            <Route path="/resources/:id" element={<ResourceDetail />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/roadmaps" element={<Roadmaps />} />
            <Route path="/applications" element={<Applications />} />
            <Route path="/assistant" element={<Assistant />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>

      {/* Global Quick Capture Modal */}
      <CaptureModal
        isOpen={isCaptureOpen}
        onClose={() => setIsCaptureOpen(false)}
        onSuccess={handleCaptureSuccess}
      />
    </div>
  );
};
export default App;
