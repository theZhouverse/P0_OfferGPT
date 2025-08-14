import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import LandingPage from './components/landing/LandingPage';
import QRLoginPage from './components/login/QRLoginPage';
import VerificationPage from './components/login/VerificationPage';
import UserHomePage from './components/home/UserHomePage';
import TemplateSelection from './components/resume/TemplateSelection';
import ResumeWorkshop from './components/resume/ResumeWorkshop';
import HomePage from './components/home/HomePage';
import ResumeUpload from './components/resume/ResumeUpload';
import ResumeEditor from './components/resume/ResumeEditor';
import ResumeAnalysis from './components/resume/ResumeAnalysis';
import AnalysisReport from './components/analysis/AnalysisReport';
import DynamicPracticeRoutes from './components/practice/DynamicPracticeRoutes';
import ThesisInspiration from './components/thesis/ThesisInspiration';
import ThesisDetail from './components/thesis/ThesisDetail';
import JobNavigation from './components/career/JobNavigation';
import UploadTest from './components/test/UploadTest';
import Navbar from './components/layout/Navbar';
import { User } from './types';
import PersonalCenter from './components/profile/PersonalCenter';
import CareerTest from './components/test/CareerTest';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<'landing' | 'qr-login' | 'verification' | 'main-app'>('landing');
  const [resumeScore, setResumeScore] = useState(0);
  const [unlockedFeatures, setUnlockedFeatures] = useState<string[]>([]);
  const [initialRoute, setInitialRoute] = useState('/profile'); // 添加初始路由状态

  // 检查是否是从长首页跳转过来的，或者直接访问特定路由
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const fromLanding = urlParams.get('from') === 'landing';
    const currentPath = window.location.pathname;
    
    if (fromLanding) {
      // 如果是从长首页跳转过来的，设置标记并显示二维码页面
      sessionStorage.setItem('fromLanding', 'true');
      setCurrentView('qr-login');
      // 清除URL参数，避免刷新时重复处理
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (currentPath !== '/' && currentPath !== '/login') {
      // 如果用户直接访问特定路由（不是首页或登录页），直接进入主应用
      setCurrentView('main-app');
      // 清除初始路由，避免重定向
      setInitialRoute('');
      // 模拟一个默认用户，避免需要登录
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
    setInitialRoute('/profile'); // 设置登录成功后跳转到个人中心
    setCurrentView('main-app');
  };

  const handleAnalysisComplete = (score: number) => {
    setResumeScore(score);
    // 可以在这里添加分析完成后的逻辑
  };

  const handleUnlockFeatures = () => {
    // 解锁所有功能
    setUnlockedFeatures(['practice-space', 'job-navigation', 'thesis-inspiration']);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('landing');
    setResumeScore(0);
    // 清除标记，下次访问时会重定向到长首页
    sessionStorage.removeItem('fromLanding');
  };

  // 主应用组件，包含导航功能
  const MainApp = () => {
    const navigate = useNavigate();
    
    // 在组件加载时导航到指定的初始路由
    useEffect(() => {
      if (initialRoute) {
        navigate(initialRoute);
        setInitialRoute(''); // 清除初始路由，避免重复导航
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
        <Navbar user={user} onLogout={handleLogout} />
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
          <Route path="/job-navigation" element={<JobNavigation user={user} />} />
          <Route path="/upload-test" element={<UploadTest />} />
          <Route path="/profile" element={<PersonalCenter user={user} />} />
          <Route path="/career-test" element={<CareerTest />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    );
  };

  // 处理landing页面的功能导航
  const handleNavigateToFeatureFromLanding = (feature: string) => {
    console.log('handleNavigateToFeatureFromLanding called with feature:', feature);
    // 对于求职导航等功能，直接跳转到登录页面
    if (feature === 'job-navigation' || feature === 'practice' || feature === 'thesis') {
      console.log('Navigating to qr-login for feature:', feature);
      setCurrentView('qr-login');
    }
  };

  // 根据当前步骤渲染不同的页面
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
        return <QRLoginPage onLogin={handleLogin} setUser={setUser} />;
      case 'verification':
        return <VerificationPage onComplete={handleVerificationComplete} />;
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