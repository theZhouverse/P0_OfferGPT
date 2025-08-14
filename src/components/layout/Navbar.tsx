import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation, useNavigate } from 'react-router-dom';

interface NavbarProps {
  user: any;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  
  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  const handleConfirmLogout = () => {
    setShowLogoutModal(false);
    onLogout();
  };

  const handleCancelLogout = () => {
    setShowLogoutModal(false);
  };

  const handleAvatarClick = () => {
    navigate('/profile');
  };
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const getLinkClassName = (path: string) => {
    const baseClasses = "px-3 py-2 rounded-md text-sm font-medium transition-colors";
    if (isActive(path)) {
      return `${baseClasses} text-blue-600 bg-blue-50`;
    }
    return `${baseClasses} text-gray-700 hover:text-blue-600`;
  };

  return (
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
            <Link to="/" className={getLinkClassName('/')}>
              首页
            </Link>
            <Link to="/resume" className={getLinkClassName('/resume')}>
              简历工坊
            </Link>
            <Link to="/practice" className={getLinkClassName('/practice')}>
              实践空间
              <span className="ml-1 text-xs bg-green-100 text-green-600 px-1 rounded">新功能</span>
            </Link>
            <Link to="/thesis" className={getLinkClassName('/thesis')}>
              毕设灵感
              <span className="ml-1 text-xs bg-purple-100 text-purple-600 px-1 rounded">精选</span>
            </Link>
            <Link to="/job-navigation" className={getLinkClassName('/job-navigation')}>
              求职导航
              <span className="ml-1 text-xs bg-orange-100 text-orange-600 px-1 rounded">反套路</span>
            </Link>
          </nav>

          {/* 右侧操作区 */}
          <div className="flex items-center space-x-4">
            {/* 用户信息 */}
            <div 
              className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 rounded-lg p-2 transition-colors"
              onClick={handleAvatarClick}
              title="点击进入个人中心"
            >
              <img 
                src={user?.avatar || 'https://design.gemcoder.com/staticResource/echoAiSystemImages/8fdbad2fe57648d17e58ca1f582ac4f5.png'} 
                alt="用户头像" 
                className="w-8 h-8 rounded-full border-2 border-gray-200 hover:border-blue-300 transition-colors"
              />
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-gray-700">{user?.name}</p>
                <p className="text-xs text-gray-500">{user?.university || '学生用户'}</p>
                <p className="text-xs text-green-500 font-semibold">学生认证（已认证）</p>
              </div>
            </div>

            {/* 退出按钮 */}
            <button
              onClick={handleLogoutClick}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-1.5 min-w-[100px]"
              title="退出登录"
            >
              <i className="fas fa-sign-out-alt text-sm"></i>
              <span className="whitespace-nowrap">退出登录</span>
            </button>
          </div>
        </div>
      </div>

      {/* 退出登录确认弹窗 - 使用Portal渲染到body */}
      {showLogoutModal && createPortal(
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4 shadow-xl">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3">
                <i className="fas fa-exclamation-triangle text-red-600"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">确认退出</h3>
            </div>
            <p className="text-gray-600 mb-6">
              您确定要退出登录吗？退出后需要重新登录才能使用相关功能。
            </p>
            <div className="flex space-x-3">
              <button
                onClick={handleCancelLogout}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleConfirmLogout}
                className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
              >
                确定退出
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </header>
  );
};

export default Navbar;