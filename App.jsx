import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';

const Landing = lazy(() => import('./pages/Landing.jsx'));
const Login = lazy(() => import('./pages/Login.jsx'));
const Signup = lazy(() => import('./pages/Signup.jsx'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword.jsx'));
const DashboardLayout = lazy(() => import('./pages/DashboardLayout.jsx'));
const DashboardHome = lazy(() => import('./pages/DashboardHome.jsx'));
const ResumeAnalyzer = lazy(() => import('./pages/ResumeAnalyzer.jsx'));
const JobMatching = lazy(() => import('./pages/JobMatching.jsx'));
const BusinessNews = lazy(() => import('./pages/BusinessNews.jsx'));
const NewsDetail = lazy(() => import('./pages/NewsDetail.jsx'));
const AdminPanel = lazy(() => import('./pages/AdminPanel.jsx'));
const ProfileSettings = lazy(() => import('./pages/ProfileSettings.jsx'));
const CareerAIChat = lazy(() => import('./pages/CareerAIChat.jsx'));

function ProtectedRoute({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const { darkMode } = useAuth();
  return (
    <div className={darkMode ? 'dark' : ''}>
      <Suspense fallback={<div className="min-h-screen bg-slate-50 p-8 text-slate-600">Loading CareerAI Hub...</div>}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route
            path="/app"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardHome />} />
            <Route path="resume" element={<ResumeAnalyzer />} />
            <Route path="jobs" element={<JobMatching />} />
            <Route path="news" element={<BusinessNews />} />
            <Route path="news/:id" element={<NewsDetail />} />
            <Route path="chat" element={<CareerAIChat />} />
            <Route path="profile" element={<ProfileSettings />} />
            <Route path="settings" element={<ProfileSettings />} />
            <Route path="admin" element={<AdminPanel />} />
          </Route>
        </Routes>
      </Suspense>
    </div>
  );
}
