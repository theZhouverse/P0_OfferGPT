import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import LandingPage from './components/landing/LandingPage';
import QRLoginPage from './components/login/QRLoginPage';
import UserHomePage from './components/home/UserHomePage';
import TemplateSelection from './components/resume/TemplateSelection';
import ResumeWorkshop from './components/resume/ResumeWorkshop';
import HomePage from './components/home/HomePage';
import ResumeUpload from './components/resume/ResumeUpload';
import ResumeEditor from './components/resume/ResumeEditor';
import ResumeAnalysis from './components/resume/ResumeAnalysis';
import AnalysisReport from './components/analysis/AnalysisReport';
import PracticeSpace from './components/practice/PracticeSpace';
import PracticeDetail from './components/practice/PracticeDetail';
import ThesisInspiration from './components/thesis/ThesisInspiration';
import ThesisDetail from './components/thesis/ThesisDetail';
import JobNavigation from './components/career/JobNavigation';
import UploadTest from './components/test/UploadTest';
import Navbar from './components/layout/Navbar';
import { User } from './types';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentStep, setCurrentStep] = useState<'landing' | 'qr-login' | 'main-app'>('landing');
  const [resumeScore, setResumeScore] = useState(0);
  const [unlockedFeatures, setUnlockedFeatures] = useState<string[]>([]);

  const handleEnterResumeWorkshop = () => {
    setCurrentStep('qr-login');
  };

  const handleLogin = (status: boolean, userData?: User) => {
    if (userData) {
      setUser(userData);
      setCurrentStep('main-app');
    }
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
    setCurrentStep('landing');
    setResumeScore(0);
  };

  // 主应用组件，包含导航功能
  const MainApp = () => {
    const navigate = useNavigate();
    
    const handleEnterResumeWorkshopFromHome = () => {
      navigate('/resume');
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar user={user} onLogout={handleLogout} />
        <Routes>
          <Route path="/" element={user ? <UserHomePage user={user} onEnterResumeWorkshop={handleEnterResumeWorkshopFromHome} onLogout={handleLogout} unlockedFeatures={unlockedFeatures} /> : <div>Loading...</div>} />
          <Route path="/resume" element={<ResumeWorkshop user={user} onAnalysisComplete={handleAnalysisComplete} onUnlockFeatures={handleUnlockFeatures} />} />
          <Route path="/analysis" element={<ResumeAnalysis />} />
          <Route path="/practice" element={<PracticeSpace />} />
          <Route path="/practice/:projectId" element={<PracticeDetail />} />
          <Route path="/thesis" element={<ThesisInspiration />} />
          <Route path="/thesis/detail/:projectId" element={<ThesisDetail />} />
          <Route path="/job-navigation" element={<JobNavigation user={user} />} />
          <Route path="/upload-test" element={<UploadTest />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    );
  };

  // 根据当前步骤渲染不同的页面
  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'landing':
        return <LandingPage onEnterResumeWorkshop={handleEnterResumeWorkshop} />;
      case 'qr-login':
        return <QRLoginPage onLogin={handleLogin} setUser={setUser} />;
      case 'main-app':
        return <MainApp />;
      default:
        return <LandingPage onEnterResumeWorkshop={handleEnterResumeWorkshop} />;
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