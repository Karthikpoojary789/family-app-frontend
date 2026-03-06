import React from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Notices from './pages/Notices';
import NoticeDetails from './pages/NoticeDetails';
import SubmitObjection from './pages/SubmitObjection';
import About from './pages/About';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotFound from './pages/NotFound';
import AdminLayout from './layouts/AdminLayout';
import AdminLogin from './pages/admin/Login';
import DashboardHome from './pages/admin/DashboardHome';
import ManageNotices from './pages/admin/ManageNotices';
import ObjectionsList from './pages/admin/ObjectionsList';
import LoadingScreen from './components/LoadingScreen';
import FamilyAwarenessPage from './pages/FamilyAwarenessPage';
import InformationPage from './pages/InformationPage';
import { useState, useEffect } from 'react';

function App() {
  const [stage, setStage] = useState('loading'); // loading, awareness, login, register, active
  const navigate = useNavigate();

  useEffect(() => {
    if (stage === 'loading') {
      const timer = setTimeout(() => {
        setStage('awareness');
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  if (stage === 'loading') {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen flex flex-col font-inter selection:bg-indigo-100 selection:text-indigo-900">
      {stage === 'active' && <Navbar />}
      <main className="flex-1">
        <Routes>
          {/* Public / Gateway Switch */}
          <Route
            path="/"
            element={
              stage === 'active' ? (
                <Home />
              ) : (
                <FamilyAwarenessPage
                  onLogin={() => navigate('/login')}
                  onRegister={() => navigate('/register')}
                />
              )
            }
          />

          {/* Auth Routes */}
          <Route
            path="/login"
            element={
              <LoginPage
                onBack={() => navigate('/')}
                onAuthSuccess={() => navigate('/initiative')}
              />
            }
          />
          <Route
            path="/register"
            element={
              <RegisterPage
                onBack={() => navigate('/')}
                onAuthSuccess={() => navigate('/login')}
              />
            }
          />
          <Route
            path="/initiative"
            element={
              <InformationPage
                onContinue={() => {
                  setStage('active');
                  navigate('/');
                }}
              />
            }
          />

          {/* Platform Routes - Protected by stage check if necessary */}
          <Route path="/notices" element={stage === 'active' ? <Notices /> : <Navigate to="/" replace />} />
          <Route path="/notices/:id" element={stage === 'active' ? <NoticeDetails /> : <Navigate to="/" replace />} />
          <Route path="/notices/:id/objection" element={stage === 'active' ? <SubmitObjection /> : <Navigate to="/" replace />} />
          <Route path="/about" element={stage === 'active' ? <About /> : <Navigate to="/" replace />} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardHome />} />
            <Route path="notices" element={<ManageNotices />} />
            <Route path="objections" element={<ObjectionsList />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {stage === 'active' && <Footer />}
    </div>
  );
}

export default App;

