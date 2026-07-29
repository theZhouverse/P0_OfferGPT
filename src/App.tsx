import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import LandingPage from './components/landing/LandingPage';
import Navbar from './components/layout/Navbar';
import ScrollToTop from './components/common/ScrollToTop';
import { User } from './types';

// 懒加载路由组件 — 按需加载，大幅提升首屏速度
const QRLoginPage = lazy(() => import('./components/login/QRLoginPage'));
const VerificationPage = lazy(() => import('./components/login/VerificationPage'));
const ResumeWorkshop = lazy(() => import('./components/resume/ResumeWorkshop'));
const ResumeAnalysis = lazy(() => import('./components/resume/ResumeAnalysis'));
const DynamicPracticeRoutes = lazy(() => import('./components/practice/DynamicPracticeRoutes'));
const ThesisInspiration = lazy(() => import('./components/thesis/ThesisInspiration'));
const ThesisDetail = lazy(() => import('./components/thesis/ThesisDetail'));
const JobNavigation = lazy(() => import('./components/career/JobNavigation'));
const ArticleDetail = lazy(() => import('./components/career/ArticleDetail'));
const PersonalCenter = lazy(() => import('./components/profile/PersonalCenter'));
const CareerTest = lazy(() => import('./components/career/CareerTest'));

// 路由切换时的加载占位
const RouteLoading = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      <span className="text-gray-500 text-sm">加载中...</span>
    </div>
  </div>
);

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<'landing' | 'qr-login' | 'verification' | 'main-app'>('landing');
  const [resumeScore, setResumeScore] = useState(0);
  const [unlockedFeatures, setUnlockedFeatures] = useState<string[]>([]);
  const [initialRoute, setInitialRoute] = useState('/profile');

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const fromLanding = urlParams.get('from') === 'landing';
    const currentPath = window.location.pathname;
    
    if (fromLanding) {
      sessionStorage.setItem('fromLanding', 'true');
      setCurrentView('qr-login');
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (currentPath !== '/' && currentPath !== '/login') {
      setCurrentView('main-app');
      setInitialRoute('');
      setUser({
        name: '访客用户',
        email: 'guest@example.com',
        avatar: '',
        university: '访客大学'
      });
    }
  }, []);

  const handleEnterResumeWorkshop = () => {
    setCurrentView('qr-login');
  };

  const handleLogin = (status: boolean, userData?: User) => {
    if (userData) {
      setUser(userData);
      setCurrentView('verification');
    }
  };

  const handleVerificationComplete = () => {
    setInitialRoute('/profile');
    setCurrentView('main-app');
  };

  const handleAnalysisComplete = (score: number) => {
    setResumeScore(score);
  };

  const handleUnlockFeatures = () => {
    setUnlockedFeatures(['practice-space', 'job-navigation', 'thesis-inspiration']);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('landing');
    setResumeScore(0);
    sessionStorage.removeItem('fromLanding');
  };

  const MainApp = () => {
    const navigate = useNavigate();
    
    useEffect(() => {
      if (initialRoute) {
        navigate(initialRoute);
        setInitialRoute('');
      }
    }, [navigate, initialRoute]);
    
    const handleEnterResumeWorkshopFromHome = () => {
      navigate('/resume');
    };

    const handleNavigateToFeature = (feature: string) => {
      switch (feature) {
        case 'resume':
          navigate('/resume');
          break;
        case 'practice':
          navigate('/practice');
          break;
        case 'thesis':
          navigate('/thesis');
          break;
        case 'job-navigation':
          navigate('/job-navigation');
          break;
        default:
          break;
      }
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <ScrollToTop />
        <Navbar user={user} onLogout={handleLogout} />
        <Suspense fallback={<RouteLoading />}>
          <Routes>
            <Route path="/" element={
              <LandingPage 
                user={user}
                isLoggedIn={true}
                onEnterResumeWorkshop={handleEnterResumeWorkshopFromHome}
                onNavigateToFeature={handleNavigateToFeature}
                onLogout={handleLogout}
                unlockedFeatures={unlockedFeatures}
                hideNavbar={true}
              />
            } />
            <Route path="/resume" element={<ResumeWorkshop user={user} onAnalysisComplete={handleAnalysisComplete} onUnlockFeatures={handleUnlockFeatures} />} />
            <Route path="/analysis" element={<ResumeAnalysis />} />
            <Route path="/practice/*" element={<DynamicPracticeRoutes />} />
            <Route path="/thesis" element={<ThesisInspiration />} />
            <Route path="/thesis/detail/:projectId" element={<ThesisDetail />} />
            <Route path="/job-navigation" element={<JobNavigation />} />
            <Route path="/article/:articleId" element={<ArticleDetail />} />
            <Route path="/profile" element={<PersonalCenter user={user} />} />
            <Route path="/career-test" element={<CareerTest />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </div>
    );
  };

  const handleNavigateToFeatureFromLanding = (feature: string) => {
    if (feature === 'job-navigation' || feature === 'practice' || feature === 'thesis') {
      setCurrentView('qr-login');
    }
  };

  const renderCurrentStep = () => {
    switch (currentView) {
      case 'landing':
        return (
          <LandingPage 
            user={null}
            isLoggedIn={false}
            onEnterResumeWorkshop={handleEnterResumeWorkshop}
            onNavigateToFeature={handleNavigateToFeatureFromLanding}
            onLogout={() => {}}
            unlockedFeatures={[]}
          />
        );
      case 'qr-login':
        return (
          <Suspense fallback={<RouteLoading />}>
            <QRLoginPage onLogin={handleLogin} setUser={setUser} />
          </Suspense>
        );
      case 'verification':
        return (
          <Suspense fallback={<RouteLoading />}>
            <VerificationPage onComplete={handleVerificationComplete} />
          </Suspense>
        );
      case 'main-app':
        return <MainApp />;
      default:
        return (
          <LandingPage 
            user={null}
            isLoggedIn={false}
            onEnterResumeWorkshop={handleEnterResumeWorkshop}
            onNavigateToFeature={() => {}}
            onLogout={() => {}}
            unlockedFeatures={[]}
          />
        );
    }
  };

  return (
    <Router>
      <div className="App">
        {renderCurrentStep()}
      </div>
    </Router>
  );
}

export default App;
