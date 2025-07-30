import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './components/login/LoginPage';
import HomePage from './components/home/HomePage';
import ResumeUpload from './components/resume/ResumeUpload';
import ResumeAnalysis from './components/resume/ResumeAnalysis';
import AIAssistant from './components/common/AIAssistant';

interface User {
  name?: string;
  avatar?: string;
  university?: string;
  email?: string;
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [showAIAssistant, setShowAIAssistant] = useState(false);

  const handleLogin = (status: boolean, userData?: any) => {
    setIsLoggedIn(status);
    if (userData) {
      setUser(userData);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setShowAIAssistant(false);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} setUser={setUser} />;
  }

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        {/* 顶部导航栏 */}
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Logo和标题 */}
              <div className="flex items-center">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg mr-3">
                  <i className="fas fa-graduation-cap text-white text-xl"></i>
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    OfferGPT
                  </h1>
                  <p className="text-xs text-gray-500">AI求职助手</p>
                </div>
              </div>

              {/* 导航菜单 */}
              <nav className="hidden md:flex space-x-8">
                <a href="/" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  首页
                </a>
                <a href="/resume/upload" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  简历优化
                </a>
                <a href="#" className="text-gray-400 px-3 py-2 rounded-md text-sm font-medium cursor-not-allowed">
                  项目实践
                  <span className="ml-1 text-xs bg-gray-100 text-gray-500 px-1 rounded">即将开放</span>
                </a>
              </nav>

              {/* 右侧操作区 */}
              <div className="flex items-center space-x-4">
                {/* AI助手按钮 */}
                <button
                  onClick={() => setShowAIAssistant(!showAIAssistant)}
                  className={`p-2 rounded-full transition-all duration-300 ${
                    showAIAssistant 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                  title="AI助手"
                >
                  <i className="fas fa-robot text-lg"></i>
                </button>

                {/* 用户信息 */}
                <div className="flex items-center space-x-3">
                  <img 
                    src={user?.avatar || 'https://design.gemcoder.com/staticResource/echoAiSystemImages/8fdbad2fe57648d17e58ca1f582ac4f5.png'} 
                    alt="用户头像" 
                    className="w-8 h-8 rounded-full border-2 border-gray-200"
                  />
                  <div className="hidden sm:block">
                    <p className="text-sm font-medium text-gray-700">{user?.name}</p>
                    <p className="text-xs text-gray-500">{user?.university || '学生用户'}</p>
                  </div>
                </div>

                {/* 退出按钮 */}
                <button
                  onClick={handleLogout}
                  className="text-gray-500 hover:text-gray-700 p-2 rounded-md transition-colors"
                  title="退出登录"
                >
                  <i className="fas fa-sign-out-alt"></i>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* 主要内容区域 */}
        <main className="relative">
          <Routes>
            <Route path="/" element={<HomePage user={user} />} />
            <Route path="/resume/upload" element={<ResumeUpload />} />
            <Route path="/resume/analysis" element={<ResumeAnalysis />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* AI助手侧边栏 */}
        {showAIAssistant && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* 背景遮罩 */}
            <div 
              className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"
              onClick={() => setShowAIAssistant(false)}
            ></div>
            
            {/* AI助手面板 */}
            <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl transform transition-transform">
              <div className="flex flex-col h-full">
                {/* AI助手头部 */}
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 text-white">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="bg-white bg-opacity-20 p-2 rounded-full mr-3">
                        <i className="fas fa-robot text-lg"></i>
                      </div>
                      <div>
                        <h3 className="font-semibold">AI助手小O</h3>
                        <p className="text-sm opacity-90">随时为你提供帮助</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowAIAssistant(false)}
                      className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-full transition-colors"
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                </div>

                {/* AI助手内容 */}
                <div className="flex-1 overflow-hidden">
                  <AIAssistant user={user} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;