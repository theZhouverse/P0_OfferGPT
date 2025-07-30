import React from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

interface HeaderProps {
  user: any;
  onToggleSidebar: () => void;
  sidebarCollapsed: boolean;
}

const Header: React.FC<HeaderProps> = ({ user, onToggleSidebar, sidebarCollapsed }) => {
  const location = useLocation();
  
  const getPageTitle = () => {
    const pathMap: { [key: string]: string } = {
      '/': '首页',
      '/resume/upload': '简历上传',
      '/resume/analysis': '简历分析',
      '/project/assessment': '技能评估',
      '/project/recommend': '项目推荐',
      '/project/environment': '环境配置',
      '/thesis/direction': '研究方向',
      '/thesis/recommend': '论文推荐',
      '/job/preference': '职位偏好',
      '/job/list': '职位列表',
      '/job/interview': '面试准备',
      '/profile': '个人中心'
    };
    return pathMap[location.pathname] || '职业发展助手';
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          {/* 侧边栏切换按钮 */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onToggleSidebar}
            className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title={sidebarCollapsed ? '展开侧边栏' : '折叠侧边栏'}
          >
            <motion.span 
              animate={{ rotate: sidebarCollapsed ? 0 : 180 }}
              transition={{ duration: 0.3 }}
              className="text-lg"
            >
              ☰
            </motion.span>
          </motion.button>
          
          <h1 className="text-xl font-semibold text-gray-800">
            {getPageTitle()}
          </h1>
          <div className="ml-4 text-sm text-gray-500">
            {new Date().toLocaleDateString('zh-CN', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric',
              weekday: 'long'
            })}
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* 搜索框 */}
          <div className="relative">
            <input
              type="text"
              placeholder="搜索功能或内容..."
              className="w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="absolute right-3 top-2.5 text-gray-400">
              🔍
            </div>
          </div>
          
          {/* 通知 */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="通知"
          >
            🔔
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </motion.button>
          
          {/* 帮助 */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="帮助"
          >
            ❓
          </motion.button>
          
          {/* 用户头像 */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm">
              👤
            </div>
            <span className="text-sm font-medium text-gray-700">{user?.name}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;