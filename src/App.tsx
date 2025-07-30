import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './components/login/LoginPage';
import HomePage from './components/home/HomePage';
import ResumeUpload from './components/resume/ResumeUpload';
import ResumeAnalysis from './components/resume/ResumeAnalysis';
import SkillAssessment from './components/project/SkillAssessment';
import ProjectRecommend from './components/project/ProjectRecommend';
import ProjectEnvironment from './components/project/ProjectEnvironment';
import ResearchDirection from './components/thesis/ResearchDirection';
import ThesisRecommend from './components/thesis/ThesisRecommend';
import JobPreference from './components/job/JobPreference';
import JobList from './components/job/JobList';
import InterviewPrep from './components/job/InterviewPrep';
import ProfilePage from './components/profile/ProfilePage';
import Header from './components/common/Header';
import Sidebar from './components/common/Sidebar';
import AIAssistant from './components/common/AIAssistant';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    const saved = localStorage.getItem('sidebarCollapsed');
    return saved ? JSON.parse(saved) : false;
  });

  // 检查本地存储中的登录状态
  useEffect(() => {
    const savedLoginStatus = localStorage.getItem('isLoggedIn');
    const savedUser = localStorage.getItem('user');
    
    if (savedLoginStatus === 'true' && savedUser) {
      setIsLoggedIn(true);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // 侧边栏切换函数
  const handleToggleSidebar = () => {
    const newCollapsed = !sidebarCollapsed;
    setSidebarCollapsed(newCollapsed);
    localStorage.setItem('sidebarCollapsed', JSON.stringify(newCollapsed));
  };

  // 登录处理函数
  const handleLogin = (status: boolean, userData: any = null) => {
    setIsLoggedIn(status);
    if (status && userData) {
      setUser(userData);
      // 保存登录状态到本地存储
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('user', JSON.stringify(userData));
    }
  };

  // 登出处理函数
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    // 清除本地存储的登录状态
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {isLoggedIn ? (
          <div className="flex h-screen">
            {/* 左侧面板：侧边栏 + AI助手 */}
            <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
              {/* 侧边导航 */}
              <Sidebar 
                user={user} 
                onLogout={handleLogout}
                collapsed={false}
                onToggle={handleToggleSidebar}
              />
              
              {/* AI助手 */}
              <div className="flex-1 border-t border-gray-200">
                <AIAssistant user={user} />
              </div>
            </div>
            
            {/* 右侧主要内容区域 */}
            <div className="flex-1 flex flex-col">
              {/* 顶部导航 */}
              <Header 
                user={user}
                onToggleSidebar={handleToggleSidebar}
                sidebarCollapsed={sidebarCollapsed}
              />
              
              {/* 主要内容 */}
              <main className="flex-1 overflow-auto p-6">
                <div className="max-w-7xl mx-auto">
                  <Routes>
                    <Route path="/" element={<HomePage user={user} />} />
                    <Route path="/resume" element={<Navigate to="/resume/upload" replace />} />
                    <Route path="/resume/upload" element={<ResumeUpload />} />
                    <Route path="/resume/analysis" element={<ResumeAnalysis />} />
                    <Route path="/project" element={<Navigate to="/project/assessment" replace />} />
                    <Route path="/project/assessment" element={<SkillAssessment />} />
                    <Route path="/project/recommend" element={<ProjectRecommend />} />
                    <Route path="/project/environment" element={<ProjectEnvironment />} />
                    <Route path="/thesis" element={<Navigate to="/thesis/direction" replace />} />
                    <Route path="/thesis/direction" element={<ResearchDirection />} />
                    <Route path="/thesis/recommend" element={<ThesisRecommend />} />
                    <Route path="/job" element={<Navigate to="/job/preference" replace />} />
                    <Route path="/job/preference" element={<JobPreference />} />
                    <Route path="/job/list" element={<JobList />} />
                    <Route path="/job/interview" element={<InterviewPrep />} />
                    <Route path="/profile" element={<ProfilePage user={user} />} />
                  </Routes>
                </div>
              </main>
            </div>
          </div>
        ) : (
          <LoginPage onLogin={handleLogin} setUser={setUser} />
        )}
      </div>
    </Router>
  );
}

export default App;