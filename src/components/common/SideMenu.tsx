import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
  user: any;
  onLogout: () => void;
}

interface MenuItem {
  icon: string;
  label: string;
  action: () => void;
}

const SideMenu: React.FC<SideMenuProps> = ({ isOpen, onClose, user, onLogout }) => {
  const menuItems: MenuItem[] = useMemo(() => [
    { icon: '📊', label: '学习报告', action: () => {} },
    { icon: '🎯', label: '目标设置', action: () => {} },
    { icon: '📚', label: '学习资源', action: () => {} },
    { icon: '💬', label: '意见反馈', action: () => {} },
    { icon: '⚙️', label: '设置', action: () => {} },
    { icon: '🚪', label: '退出登录', action: onLogout }
  ], [onLogout]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label="侧边菜单"
          />
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            className="fixed left-0 top-0 h-full w-80 bg-white z-50 shadow-xl"
            role="navigation"
            aria-label="主菜单"
          >
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl" aria-hidden="true">
                  👤
                </div>
                <div className="ml-3">
                  <div className="font-semibold text-gray-800">{user?.name || '用户'}</div>
                  <div className="text-sm text-gray-600">{user?.email || ''}</div>
                </div>
              </div>
            </div>
            
            <div className="py-4">
              {menuItems.map((item, index) => (
                <motion.button
                  key={index}
                  whileHover={{ backgroundColor: '#f3f4f6' }}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  className="w-full flex items-center px-6 py-3 text-left hover:bg-gray-100 transition-colors"
                  role="menuitem"
                >
                  <span className="text-xl mr-3" aria-hidden="true">{item.icon}</span>
                  <span className="text-gray-700">{item.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SideMenu;