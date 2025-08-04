import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  user: any;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const location = useLocation();
  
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
              onClick={onLogout}
              className="text-gray-500 hover:text-gray-700 p-2 rounded-md transition-colors"
              title="退出登录"
            >
              <i className="fas fa-sign-out-alt"></i>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;