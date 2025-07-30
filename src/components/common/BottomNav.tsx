import React, { useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

interface NavItem {
  id: string;
  icon: string;
  label: string;
  path: string;
}

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems: NavItem[] = useMemo(() => [
    { id: 'home', icon: '🏠', label: '首页', path: '/' },
    { id: 'resume', icon: '📝', label: '简历', path: '/resume/upload' },
    { id: 'project', icon: '🛠️', label: '项目', path: '/project/assessment' },
    { id: 'job', icon: '💼', label: '求职', path: '/job/preference' },
    { id: 'profile', icon: '👤', label: '我的', path: '/profile' }
  ], []);

  const isActive = useMemo(() => (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  }, [location.pathname]);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-40">
      <div className="flex justify-around max-w-md mx-auto">
        {navItems.map((item) => (
          <motion.button
            key={item.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
              isActive(item.path) 
                ? 'text-blue-500 bg-blue-50' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
            aria-label={item.label}
            role="tab"
            aria-selected={isActive(item.path)}
          >
            <span className="text-xl mb-1" aria-hidden="true">{item.icon}</span>
            <span className="text-xs font-medium">{item.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default BottomNav;