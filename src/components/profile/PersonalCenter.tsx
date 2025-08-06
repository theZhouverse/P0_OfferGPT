import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

interface PersonalCenterProps {
  user: any;
}

const PersonalCenter: React.FC<PersonalCenterProps> = ({ user }) => {
  const navigate = useNavigate();
  const [isFirstLogin, setIsFirstLogin] = useState(true); // 模拟首次登录状态
  const [showWelcome, setShowWelcome] = useState(true);

  // 模拟用户数据
  const userStats = {
    resumeScore: 75,
    projectsCompleted: 3,
    testsCompleted: 1,
    studyDays: 15
  };

  const recommendedProjects = [
    {
      id: '1',
      title: 'React电商项目实战',
      difficulty: '中级',
      duration: '2-3周',
      tags: ['React', 'TypeScript', 'Redux'],
      progress: 60
    },
    {
      id: '2', 
      title: 'Vue3后台管理系统',
      difficulty: '高级',
      duration: '3-4周',
      tags: ['Vue3', 'Element-Plus', 'Vite'],
      progress: 0
    },
    {
      id: '3',
      title: 'Node.js API开发',
      difficulty: '中级',
      duration: '2周',
      tags: ['Node.js', 'Express', 'MongoDB'],
      progress: 30
    }
  ];

  const handleStartTest = () => {
    navigate('/career-test');
  };

  const handleProjectClick = (projectId: string) => {
    navigate(`/practice/${projectId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* 小O的欢迎区域 */}
        <AnimatePresence>
          {showWelcome && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 mb-8 text-white relative overflow-hidden"
            >
              <button
                onClick={() => setShowWelcome(false)}
                className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
              >
                ✕
              </button>
              
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl">
                  🤖
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">👋 嗨，{user?.name || '同学'}！我是小O</h2>
                  {isFirstLogin ? (
                    <div className="space-y-3">
                      <p className="text-lg opacity-90">
                        欢迎来到OfferGPT！为了给你提供更精准的求职指导，建议先完成我们的
                        <span className="font-bold text-yellow-300">「求职反套路测试」</span>
                      </p>
                      <button
                        onClick={handleStartTest}
                        className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-6 py-3 rounded-lg font-bold transition-colors flex items-center space-x-2"
                      >
                        <span>🎯</span>
                        <span>开始测试 (约2分钟)</span>
                      </button>
                    </div>
                  ) : (
                    <p className="text-lg opacity-90">
                      今天继续加油！记得查看你的学习进度和新推荐的项目哦～
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 导航指引 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-xl p-6 shadow-lg cursor-pointer"
            onClick={() => navigate('/resume')}
          >
            <div className="text-3xl mb-3">📝</div>
            <h3 className="font-bold text-lg mb-2">简历优化</h3>
            <p className="text-gray-600 text-sm mb-3">AI智能分析，提升简历竞争力</p>
            <div className="text-blue-500 font-medium">立即优化 →</div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-xl p-6 shadow-lg cursor-pointer"
            onClick={() => navigate('/practice')}
          >
            <div className="text-3xl mb-3">🛠️</div>
            <h3 className="font-bold text-lg mb-2">项目实战</h3>
            <p className="text-gray-600 text-sm mb-3">真实项目经验，提升技术能力</p>
            <div className="text-green-500 font-medium">开始实战 →</div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-xl p-6 shadow-lg cursor-pointer"
            onClick={() => navigate('/thesis')}
          >
            <div className="text-3xl mb-3">🎓</div>
            <h3 className="font-bold text-lg mb-2">毕设指导</h3>
            <p className="text-gray-600 text-sm mb-3">选题到完成，全程AI指导</p>
            <div className="text-purple-500 font-medium">获取灵感 →</div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-xl p-6 shadow-lg cursor-pointer"
            onClick={() => navigate('/job-navigation')}
          >
            <div className="text-3xl mb-3">🧭</div>
            <h3 className="font-bold text-lg mb-2">求职导航</h3>
            <p className="text-gray-600 text-sm mb-3">反套路求职，直击核心要点</p>
            <div className="text-orange-500 font-medium">开始导航 →</div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 个人进度 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold mb-6 flex items-center">
                <span className="mr-2">📊</span>
                个人进度
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{userStats.resumeScore}</div>
                  <div className="text-sm text-gray-600">简历评分</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{userStats.projectsCompleted}</div>
                  <div className="text-sm text-gray-600">完成项目</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{userStats.testsCompleted}</div>
                  <div className="text-sm text-gray-600">测试完成</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">{userStats.studyDays}</div>
                  <div className="text-sm text-gray-600">学习天数</div>
                </div>
              </div>

              {/* 学习轨迹 */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-800">最近学习轨迹</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">完成了 React电商项目 第3章</span>
                    <span className="text-xs text-gray-500 ml-auto">2小时前</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">优化了个人简历</span>
                    <span className="text-xs text-gray-500 ml-auto">1天前</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">完成求职反套路测试</span>
                    <span className="text-xs text-gray-500 ml-auto">3天前</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 推荐项目 */}
          <div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold mb-6 flex items-center">
                <span className="mr-2">🎯</span>
                推荐项目
              </h2>
              
              <div className="space-y-4">
                {recommendedProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    whileHover={{ scale: 1.02 }}
                    className="border border-gray-200 rounded-lg p-4 cursor-pointer hover:border-blue-300 transition-colors"
                    onClick={() => handleProjectClick(project.id)}
                  >
                    <h3 className="font-semibold text-sm mb-2">{project.title}</h3>
                    <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                      <span>{project.difficulty}</span>
                      <span>{project.duration}</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {project.tags.map((tag) => (
                        <span key={tag} className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.progress > 0 && (
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalCenter;