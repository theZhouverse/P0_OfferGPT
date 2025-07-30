import React, { useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

interface SidebarProps {
  user: any;
  onLogout: () => void;
  collapsed: boolean;
  onToggle: () => void;
}

interface NavItem {
  id: string;
  icon: string;
  label: string;
  path: string;
  children?: NavItem[];
}

const Sidebar: React.FC<SidebarProps> = ({ user, onLogout, collapsed, onToggle }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems: NavItem[] = useMemo(() => [
    { id: 'home', icon: '🏠', label: '首页', path: '/' },
    {
      id: 'resume',
      icon: '📝',
      label: '简历管理',
      path: '/resume',
      children: [
        { id: 'resume-upload', icon: '📤', label: '简历上传', path: '/resume/upload' },
        { id: 'resume-analysis', icon: '📊', label: '简历分析', path: '/resume/analysis' }
      ]
    },
    {
      id: 'project',
      icon: '🛠️',
      label: '项目实战',
      path: '/project',
      children: [
        { id: 'project-assessment', icon: '📋', label: '技能评估', path: '/project/assessment' },
        { id: 'project-recommend', icon: '💡', label: '项目推荐', path: '/project/recommend' },
        { id: 'project-environment', icon: '⚙️', label: '环境配置', path: '/project/environment' }
      ]
    },
    {
      id: 'thesis',
      icon: '🎓',
      label: '论文指导',
      path: '/thesis',
      children: [
        { id: 'thesis-direction', icon: '🎯', label: '研究方向', path: '/thesis/direction' },
        { id: 'thesis-recommend', icon: '📚', label: '论文推荐', path: '/thesis/recommend' }
      ]
    },
    {
      id: 'job',
      icon: '💼',
      label: '求职助手',
      path: '/job',
      children: [
        { id: 'job-preference', icon: '❤️', label: '职位偏好', path: '/job/preference' },
        { id: 'job-list', icon: '📋', label: '职位列表', path: '/job/list' },
        { id: 'job-interview', icon: '🎤', label: '面试准备', path: '/job/interview' }
      ]
    },
    { id: 'profile', icon: '👤', label: '个人中心', path: '/profile' }
  ], []);

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const isParentActive = (item: NavItem) => {
    if (item.children) {
      return item.children.some(child => isActive(child.path));
    }
    return isActive(item.path);
  };

  return (
    <motion.div 
      initial={false}
      animate={{ width: collapsed ? 64 : 256 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="bg-white border-r border-gray-200 flex flex-col h-full overflow-hidden"
    >
      {/* Logo区域 */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white text-xl flex-shrink-0">
            🎯
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="ml-3"
              >
                <h1 className="text-lg font-semibold text-gray-800 whitespace-nowrap">OfferGPT</h1>
                <p className="text-sm text-gray-600 whitespace-nowrap">Career Assistant</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      

      {/* 导航菜单 */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <div key={item.id}>
            <motion.button
              whileHover={{ backgroundColor: '#f3f4f6' }}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-colors ${
                isParentActive(item)
                  ? 'bg-blue-50 text-blue-600 border border-blue-200'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
              title={collapsed ? item.label : undefined}
            >
              <span className="text-lg flex-shrink-0">{item.icon}</span>
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="ml-3 font-medium whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
            
            {/* 子菜单 */}
            <AnimatePresence>
              {item.children && isParentActive(item) && !collapsed && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="ml-6 mt-2 space-y-1 overflow-hidden"
                >
                  {item.children.map((child) => (
                    <motion.button
                      key={child.id}
                      whileHover={{ backgroundColor: '#f3f4f6' }}
                      onClick={() => navigate(child.path)}
                      className={`w-full flex items-center px-3 py-2 rounded-lg text-left text-sm transition-colors ${
                        isActive(child.path)
                          ? 'bg-blue-100 text-blue-600'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <span className="text-sm mr-2">{child.icon}</span>
                      <span className="whitespace-nowrap">{child.label}</span>
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </nav>

      {/* 底部操作 */}
      <div className="p-4 border-t border-gray-200 space-y-2">
        <motion.button
          whileHover={{ backgroundColor: '#f3f4f6' }}
          className="w-full flex items-center px-3 py-2 rounded-lg text-left text-gray-700 hover:bg-gray-100 transition-colors"
          title={collapsed ? '设置' : undefined}
        >
          <span className="text-lg flex-shrink-0">⚙️</span>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="ml-3 whitespace-nowrap"
              >
                设置
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
        
        <motion.button
          whileHover={{ backgroundColor: '#fef2f2' }}
          onClick={onLogout}
          className="w-full flex items-center px-3 py-2 rounded-lg text-left text-red-600 hover:bg-red-50 transition-colors"
          title={collapsed ? '退出登录' : undefined}
        >
          <span className="text-lg flex-shrink-0">🚪</span>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="ml-3 whitespace-nowrap"
              >
                退出登录
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Sidebar;