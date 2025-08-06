import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

interface PersonalCenterProps {
  user: any;
}

// 添加类型定义
type TimeRange = 'week' | 'month';

interface LearningTrendData {
  labels: string[];
  studyHours: number[];
  completedTasks: number[];
}

interface LearningTrend {
  week: LearningTrendData;
  month: LearningTrendData;
}

const PersonalCenter: React.FC<PersonalCenterProps> = ({ user }) => {
  const navigate = useNavigate();
  const [isFirstLogin, setIsFirstLogin] = useState(true);
  const [showWelcome, setShowWelcome] = useState(true);
  const [selectedTimeRange, setSelectedTimeRange] = useState<TimeRange>('week'); // 添加类型注解

  // 扩展用户数据
  const userStats = {
    resumeScore: 75,
    projectsCompleted: 3,
    testsCompleted: 1,
    studyDays: 15,
    totalStudyHours: 48,
    skillsLearned: 12,
    certificatesEarned: 2,
    weeklyGoalProgress: 80,
    monthlyGoalProgress: 65,
    currentStreak: 7,
    longestStreak: 15,
    averageSessionTime: 2.5,
    completionRate: 85,
    rankingPosition: 156,
    experiencePoints: 2450
  };

  // 添加类型注解
  const learningTrend: LearningTrend = {
    week: {
      labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
      studyHours: [2, 3, 1.5, 4, 2.5, 3.5, 2],
      completedTasks: [3, 5, 2, 6, 4, 5, 3]
    },
    month: {
      labels: ['第1周', '第2周', '第3周', '第4周'],
      studyHours: [18, 22, 15, 20],
      completedTasks: [28, 35, 22, 30]
    }
  };

  // 技能进度数据类型定义
  interface SkillProgress {
    name: string;
    level: number;
    category: string;
    recentImprovement: number;
  }

  const skillProgress: SkillProgress[] = [
    { name: 'React', level: 85, category: '前端开发', recentImprovement: 15 },
    { name: 'TypeScript', level: 70, category: '编程语言', recentImprovement: 25 },
    { name: 'Node.js', level: 60, category: '后端开发', recentImprovement: 10 },
    { name: '数据结构', level: 75, category: '计算机基础', recentImprovement: 20 },
    { name: '算法', level: 65, category: '计算机基础', recentImprovement: 18 }
  ];

  // 成就系统类型定义
  interface Achievement {
    id: number;
    name: string;
    description: string;
    icon: string;
    earned: boolean;
    date?: string;
    progress?: number;
  }

  const achievements: Achievement[] = [
    { id: 1, name: '初学者', description: '完成第一个项目', icon: '🌱', earned: true, date: '2024-01-15' },
    { id: 2, name: '坚持者', description: '连续学习7天', icon: '🔥', earned: true, date: '2024-01-20' },
    { id: 3, name: '技能大师', description: '掌握5项技能', icon: '🎯', earned: true, date: '2024-01-25' },
    { id: 4, name: '项目达人', description: '完成10个项目', icon: '🚀', earned: false, progress: 30 },
    { id: 5, name: '学习狂人', description: '累计学习100小时', icon: '📚', earned: false, progress: 48 }
  ];

  // 学习目标类型定义
  interface LearningGoal {
    id: number;
    title: string;
    progress: number;
    deadline: string;
    priority: 'high' | 'medium' | 'low';
  }

  const learningGoals: LearningGoal[] = [
    { id: 1, title: '本周完成React进阶课程', progress: 75, deadline: '2024-02-02', priority: 'high' },
    { id: 2, title: '提升简历评分到85分', progress: 60, deadline: '2024-02-10', priority: 'medium' },
    { id: 3, title: '完成3个实战项目', progress: 33, deadline: '2024-02-15', priority: 'high' }
  ];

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
          {/* 个人进度 - 增强版 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center">
                  <span className="mr-2">📊</span>
                  个人进度
                </h2>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setSelectedTimeRange('week')}
                    className={`px-3 py-1 rounded-lg text-sm ${
                      selectedTimeRange === 'week' 
                        ? 'bg-blue-500 text-white' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    本周
                  </button>
                  <button
                    onClick={() => setSelectedTimeRange('month')}
                    className={`px-3 py-1 rounded-lg text-sm ${
                      selectedTimeRange === 'month' 
                        ? 'bg-blue-500 text-white' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    本月
                  </button>
                </div>
              </div>
              
              {/* 核心统计数据 */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="text-center p-4 bg-blue-50 rounded-lg relative">
                  <div className="text-2xl font-bold text-blue-600">{userStats.resumeScore}</div>
                  <div className="text-sm text-gray-600">简历评分</div>
                  <div className="absolute top-2 right-2 text-xs text-green-600">+5</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{userStats.projectsCompleted}</div>
                  <div className="text-sm text-gray-600">完成项目</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{userStats.totalStudyHours}h</div>
                  <div className="text-sm text-gray-600">学习时长</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">{userStats.currentStreak}</div>
                  <div className="text-sm text-gray-600">连续天数</div>
                </div>
              </div>

              {/* 学习趋势图表 - 现在类型安全 */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-800 mb-4">📈 学习趋势</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-gray-600">学习时长 (小时)</span>
                    <span className="text-sm text-blue-600">平均: {userStats.averageSessionTime}h/天</span>
                  </div>
                  <div className="flex items-end space-x-2 h-32">
                    {learningTrend[selectedTimeRange].studyHours.map((hours: number, index: number) => (
                      <div key={index} className="flex-1 flex flex-col items-center">
                        <div 
                          className="bg-blue-500 rounded-t w-full transition-all duration-300 hover:bg-blue-600"
                          style={{ height: `${(hours / Math.max(...learningTrend[selectedTimeRange].studyHours)) * 100}%` }}
                        ></div>
                        <span className="text-xs text-gray-500 mt-2">
                          {learningTrend[selectedTimeRange].labels[index]}
                        </span>
                        <span className="text-xs font-medium text-gray-700">{hours}h</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 技能进度 */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-800 mb-4">🎯 技能进度</h3>
                <div className="space-y-4">
                  {skillProgress.map((skill, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center space-x-3">
                          <span className="font-medium">{skill.name}</span>
                          <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                            {skill.category}
                          </span>
                          {skill.recentImprovement > 0 && (
                            <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">
                              +{skill.recentImprovement}%
                            </span>
                          )}
                        </div>
                        <span className="text-sm font-medium text-gray-700">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 学习目标 */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-800 mb-4">🎯 学习目标</h3>
                <div className="space-y-3">
                  {learningGoals.map((goal) => (
                    <div key={goal.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-800">{goal.title}</h4>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-xs text-gray-500">截止: {goal.deadline}</span>
                            <span className={`text-xs px-2 py-1 rounded ${
                              goal.priority === 'high' 
                                ? 'bg-red-100 text-red-600' 
                                : 'bg-yellow-100 text-yellow-600'
                            }`}>
                              {goal.priority === 'high' ? '高优先级' : '中优先级'}
                            </span>
                          </div>
                        </div>
                        <span className="text-sm font-medium text-gray-700">{goal.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${
                            goal.priority === 'high' 
                              ? 'bg-gradient-to-r from-red-400 to-pink-500' 
                              : 'bg-gradient-to-r from-yellow-400 to-orange-500'
                          }`}
                          style={{ width: `${goal.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 成就系统 */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-800 mb-4">🏆 成就徽章</h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {achievements.map((achievement) => (
                    <div 
                      key={achievement.id} 
                      className={`text-center p-3 rounded-lg border-2 transition-all duration-200 ${
                        achievement.earned 
                          ? 'border-yellow-300 bg-yellow-50 hover:shadow-md' 
                          : 'border-gray-200 bg-gray-50 opacity-60'
                      }`}
                    >
                      <div className="text-2xl mb-1">{achievement.icon}</div>
                      <div className="text-xs font-medium text-gray-800">{achievement.name}</div>
                      <div className="text-xs text-gray-600 mt-1">{achievement.description}</div>
                      {!achievement.earned && achievement.progress && (
                        <div className="mt-2">
                          <div className="w-full bg-gray-200 rounded-full h-1">
                            <div 
                              className="bg-blue-500 h-1 rounded-full"
                              style={{ width: `${achievement.progress}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-500">{achievement.progress}%</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* 详细统计 */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                  <div className="text-lg font-bold text-blue-600">{userStats.experiencePoints}</div>
                  <div className="text-xs text-gray-600">经验值</div>
                </div>
                <div className="text-center p-3 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                  <div className="text-lg font-bold text-green-600">#{userStats.rankingPosition}</div>
                  <div className="text-xs text-gray-600">全站排名</div>
                </div>
                <div className="text-center p-3 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                  <div className="text-lg font-bold text-purple-600">{userStats.completionRate}%</div>
                  <div className="text-xs text-gray-600">完成率</div>
                </div>
                <div className="text-center p-3 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
                  <div className="text-lg font-bold text-orange-600">{userStats.certificatesEarned}</div>
                  <div className="text-xs text-gray-600">获得证书</div>
                </div>
              </div>

              {/* 学习轨迹 */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-gray-800">📝 最近学习轨迹</h3>
                  <button className="text-sm text-blue-600 hover:text-blue-700">查看全部</button>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="w-3 h-3 bg-green-500 rounded-full flex-shrink-0"></div>
                    <div className="flex-1">
                      <span className="text-sm font-medium">完成了 React电商项目 第3章</span>
                      <div className="text-xs text-gray-500">获得 +50 经验值</div>
                    </div>
                    <span className="text-xs text-gray-500">2小时前</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0"></div>
                    <div className="flex-1">
                      <span className="text-sm font-medium">优化了个人简历</span>
                      <div className="text-xs text-gray-500">简历评分提升 +5分</div>
                    </div>
                    <span className="text-xs text-gray-500">1天前</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="w-3 h-3 bg-purple-500 rounded-full flex-shrink-0"></div>
                    <div className="flex-1">
                      <span className="text-sm font-medium">完成求职反套路测试</span>
                      <div className="text-xs text-gray-500">解锁成就: 坚持者 🔥</div>
                    </div>
                    <span className="text-xs text-gray-500">3天前</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full flex-shrink-0"></div>
                    <div className="flex-1">
                      <span className="text-sm font-medium">学习了 TypeScript 高级特性</span>
                      <div className="text-xs text-gray-500">TypeScript 技能 +15%</div>
                    </div>
                    <span className="text-xs text-gray-500">5天前</span>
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