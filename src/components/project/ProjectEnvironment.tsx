import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import TerraformWorkspace from './TerraformWorkspace';
import ProjectCodeViewer from './ProjectCodeViewer';

interface Task {
  id: string;
  title: string;
  completed: boolean;
  current?: boolean;
}

const ProjectEnvironment: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { projectId } = location.state || {};
  
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: '项目初始化', completed: true },
    { id: '2', title: '组件结构设计', completed: true },
    { id: '3', title: '购物车功能', completed: true },
    { id: '4', title: '支付模块', completed: false, current: true },
    { id: '5', title: '用户认证', completed: false },
    { id: '6', title: '订单管理', completed: false },
    { id: '7', title: '数据持久化', completed: false },
    { id: '8', title: '项目部署', completed: false }
  ]);
  
  const [timeSpent, setTimeSpent] = useState({ days: 2, hours: 3 });
  const [showChat, setShowChat] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [showTerraformWorkspace, setShowTerraformWorkspace] = useState(false);
  const [showProjectCode, setShowProjectCode] = useState(false);

  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;
  const progress = Math.round((completedTasks / totalTasks) * 100);

  const handleCompleteTask = () => {
    setTasks(prev => {
      const newTasks = [...prev];
      const currentIndex = newTasks.findIndex(task => task.current);
      if (currentIndex !== -1) {
        newTasks[currentIndex] = { ...newTasks[currentIndex], completed: true, current: false };
        if (currentIndex + 1 < newTasks.length) {
          newTasks[currentIndex + 1] = { ...newTasks[currentIndex + 1], current: true };
        }
      }
      return newTasks;
    });
  };

  const handleOpenTerraform = () => {
    setShowTerraformWorkspace(true);
  };

  const handleOpenProjectCode = () => {
    setShowProjectCode(true);
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      alert(`AI助手收到您的问题：${chatMessage}`);
      setChatMessage('');
      setShowChat(false);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      {/* 头部 */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <button 
            onClick={() => navigate('/project/recommend')}
            className="mr-3 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            ←
          </button>
          <div>
            <h1 className="text-lg font-semibold">React电商项目</h1>
          </div>
        </div>
        <div className="text-sm text-gray-600">
          ⏱️ {timeSpent.days}天{timeSpent.hours}小时
        </div>
      </div>

      {/* 任务进度 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl p-4 shadow-md mb-6"
      >
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-gray-800">📋 任务进度</h2>
          <span className="text-sm text-gray-600">({completedTasks}/{totalTasks})</span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="bg-blue-500 h-2 rounded-full transition-all duration-500"
          />
        </div>

        <div className="space-y-2">
          {tasks.slice(0, 4).map((task) => (
            <div key={task.id} className="flex items-center">
              <span className="mr-2">
                {task.completed ? '✅' : task.current ? '🔄' : '⏳'}
              </span>
              <span className={`text-sm ${
                task.completed ? 'text-gray-600 line-through' : 
                task.current ? 'text-blue-600 font-medium' : 'text-gray-700'
              }`}>
                {task.title}
                {task.current && ' (进行中)'}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 云开发环境 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl p-4 shadow-md mb-6"
      >
        <h2 className="font-semibold text-gray-800 mb-3">☁️ 云开发环境</h2>
        <div className="flex space-x-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleOpenTerraform}
            className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm"
          >
            🚀 云Terraform
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors text-sm"
          >
            📖 教程
          </motion.button>
        </div>
      </motion.div>

      {/* 智能助手 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl p-4 shadow-md mb-6"
      >
        <h2 className="font-semibold text-gray-800 mb-3">🤖 智能助手</h2>
        <div className="flex space-x-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowChat(true)}
            className="flex-1 bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition-colors text-sm"
          >
            💬 AI问答
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleOpenProjectCode}
            className="flex-1 bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition-colors text-sm"
          >
            🔍 代码编辑
          </motion.button>
        </div>
      </motion.div>

      {/* 操作按钮 */}
      <div className="flex space-x-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600 transition-colors"
        >
          ⏸️ 暂停项目
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleCompleteTask}
          className="flex-1 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors"
        >
          ✅ 完成当前任务
        </motion.button>
      </div>

      {/* AI问答聊天模态框 */}
      {showChat && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setShowChat(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-xl p-6 w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-semibold mb-4">💬 向AI助手提问</h3>
            <textarea
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg mb-4 h-24 resize-none"
              placeholder="请输入您的问题..."
            />
            <div className="flex space-x-3">
              <button
                onClick={() => setShowChat(false)}
                className="flex-1 bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleSendMessage}
                className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                发送
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* 项目代码查看器 */}
      <ProjectCodeViewer
        isOpen={showProjectCode}
        onClose={() => setShowProjectCode(false)}
      />

      {/* Terraform工作台 */}
      <TerraformWorkspace
        isOpen={showTerraformWorkspace}
        onClose={() => setShowTerraformWorkspace(false)}
      />
    </div>
  );
};

export default ProjectEnvironment;