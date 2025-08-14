import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { personalCenterAPI } from '../../services/api';

interface PersonalCenterProps {
  user: any;
}

// 添加类型定义
type TimeRange = 'week' | 'month';
type RankingTab = 'overall' | 'weekly' | 'monthly';

interface LearningTrendData {
  labels: string[];
  studyHours: number[];
  completedTasks: number[];
}

interface LearningTrend {
  week: LearningTrendData;
  month: LearningTrendData;
}

// 任务进度类型定义
interface TaskProgress {
  id: string;
  name: string;
  description: string;
  completed: boolean;
  order: number;
  icon: string;
}

// 排行榜用户类型定义
interface RankingUser {
  id: string;
  name: string;
  avatar: string;
  score: number;
  level: number;
  badge?: string;
}

const PersonalCenter: React.FC<PersonalCenterProps> = ({ user }) => {
  const navigate = useNavigate();
  const [isFirstLogin, setIsFirstLogin] = useState(true);
  const [showWelcome, setShowWelcome] = useState(true);
  const [selectedTimeRange, setSelectedTimeRange] = useState<TimeRange>('week');
  const [selectedRankingTab, setSelectedRankingTab] = useState<RankingTab>('overall');
  const [taskProgress, setTaskProgress] = useState<TaskProgress[]>([]);
  const [rankingData, setRankingData] = useState<Record<RankingTab, RankingUser[]>>({ overall: [], weekly: [], monthly: [] });
  const [userStats, setUserStats] = useState<any>({});
  const [loading, setLoading] = useState(true);

  // 从API获取数据
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [tasksData, statsData, rankingDataResponse] = await Promise.all([
          personalCenterAPI.getTasks(),
          personalCenterAPI.getStats(),
          personalCenterAPI.getRanking()
        ]);
        setTaskProgress(tasksData.task_progress || []);
        setUserStats(statsData.user_stats || {});
        setRankingData({
          overall: rankingDataResponse.ranking_data || [],
          weekly: rankingDataResponse.ranking_data || [],
          monthly: rankingDataResponse.ranking_data || []
        });
      } catch (error) {
        console.error('Failed to fetch personal center data:', error);
        // 使用默认数据作为fallback
        setTaskProgress(defaultTaskProgress);
        setUserStats(defaultUserStats);
        setRankingData(defaultRankingData);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // 默认任务进度数据
  const defaultTaskProgress: TaskProgress[] = [
    {
      id: 'career-test',
      name: '求职反套路测试',
      description: '完成职业测评，了解自己的求职优势',
      completed: true,
      order: 1,
      icon: '🎯'
    },
    {
      id: 'resume-upload',
      name: '简历上传',
      description: '上传个人简历进行AI分析',
      completed: true,
      order: 2,
      icon: '📄'
    },
    {
      id: 'resume-optimize',
      name: '简历优化',
      description: '使用AI助手优化简历内容',
      completed: false,
      order: 3,
      icon: '✨'
    },
    {
      id: 'first-project',
      name: '实战一个项目',
      description: '完成第一个实战项目',
      completed: false,
      order: 4,
      icon: '🚀'
    },
    {
      id: 'three-projects',
      name: '实战3个项目',
      description: '完成三个不同类型的实战项目',
      completed: false,
      order: 5,
      icon: '🏆'
    }
  ];

  // 默认排行榜数据
  const defaultRankingData: Record<RankingTab, RankingUser[]> = {
    overall: [
      { id: '1', name: '张同学', avatar: '👨‍💻', score: 2850, level: 15, badge: '🥇' },
      { id: '2', name: '李同学', avatar: '👩‍💻', score: 2720, level: 14, badge: '🥈' },
      { id: '3', name: '王同学', avatar: '👨‍🎓', score: 2650, level: 13, badge: '🥉' },
      { id: '4', name: '你', avatar: '😊', score: 2450, level: 12 },
      { id: '5', name: '陈同学', avatar: '👩‍🎓', score: 2380, level: 11 },
      { id: '6', name: '刘同学', avatar: '👨‍💼', score: 2320, level: 11 },
      { id: '7', name: '赵同学', avatar: '👩‍💼', score: 2280, level: 10 }
    ],
    weekly: [
      { id: '1', name: '王同学', avatar: '👨‍🎓', score: 480, level: 13, badge: '🥇' },
      { id: '2', name: '你', avatar: '😊', score: 420, level: 12, badge: '🥈' },
      { id: '3', name: '李同学', avatar: '👩‍💻', score: 380, level: 14, badge: '🥉' },
      { id: '4', name: '张同学', avatar: '👨‍💻', score: 350, level: 15 },
      { id: '5', name: '陈同学', avatar: '👩‍🎓', score: 320, level: 11 }
    ],
    monthly: [
      { id: '1', name: '张同学', avatar: '👨‍💻', score: 1850, level: 15, badge: '🥇' },
      { id: '2', name: '你', avatar: '😊', score: 1650, level: 12, badge: '🥈' },
      { id: '3', name: '李同学', avatar: '👩‍💻', score: 1580, level: 14, badge: '🥉' },
      { id: '4', name: '王同学', avatar: '👨‍🎓', score: 1520, level: 13 },
      { id: '5', name: '陈同学', avatar: '👩‍🎓', score: 1480, level: 11 }
    ]
  };

  // 默认用户数据
  const defaultUserStats = {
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
    { name: 'Node.js', level: 60, category: '后端开发', recentImprovement: 10 }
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

  const recommendedProjects = [
    {
      id: '1',
      title: 'React电商项目实战',
      difficulty: '中级',
      duration: '2-3周',
      tags: ['React', 'TypeScript', 'Redux'],
      progress: 60,
      description: '构建完整的电商平台，包含商品展示、购物车、订单管理等功能',
      features: ['响应式设计', '状态管理', '路由配置', 'API集成'],
      estimatedHours: 40
    },
    {
      id: '2', 
      title: 'Vue3后台管理系统',
      difficulty: '高级',
      duration: '3-4周',
      tags: ['Vue3', 'Element-Plus', 'Vite'],
      progress: 0,
      description: '企业级后台管理系统，包含权限管理、数据可视化、表单处理',
      features: ['权限控制', '数据图表', '表格操作', '文件上传'],
      estimatedHours: 60
    },
    {
      id: '3',
      title: 'Node.js API开发',
      difficulty: '中级',
      duration: '2周',
      tags: ['Node.js', 'Express', 'MongoDB'],
      progress: 30,
      description: '构建RESTful API服务，包含用户认证、数据库操作、接口文档',
      features: ['JWT认证', '数据库设计', 'API文档', '单元测试'],
      estimatedHours: 35
    },
    {
      id: '4',
      title: '微信小程序开发',
      difficulty: '中级',
      duration: '2-3周',
      tags: ['小程序', '云开发', 'WeUI'],
      progress: 0,
      description: '开发功能完整的微信小程序，包含用户系统、数据存储、支付功能',
      features: ['用户登录', '云数据库', '支付接入', '消息推送'],
      estimatedHours: 45
    },
    {
      id: '5',
      title: 'React Native移动应用',
      difficulty: '高级',
      duration: '4-5周',
      tags: ['React Native', 'Redux', 'Navigation'],
      progress: 0,
      description: '跨平台移动应用开发，包含原生功能调用、性能优化',
      features: ['跨平台', '原生模块', '性能优化', '热更新'],
      estimatedHours: 70
    },
    {
      id: '6',
      title: 'Python数据分析项目',
      difficulty: '中级',
      duration: '2-3周',
      tags: ['Python', 'Pandas', 'Matplotlib'],
      progress: 0,
      description: '使用Python进行数据分析和可视化，包含数据清洗、统计分析',
      features: ['数据清洗', '统计分析', '数据可视化', '报告生成'],
      estimatedHours: 38
    }
  ];

  const handleStartTest = () => {
    navigate('/career-test');
  };

  const handleProjectClick = (projectId: string) => {
    navigate(`/practice/detail/${projectId}`);
  };

  const handleTaskClick = (taskId: string) => {
    switch(taskId) {
      case 'career-test':
        navigate('/career-test');
        break;
      case 'resume-upload':
        navigate('/resume/upload');
        break;
      case 'resume-optimize':
        navigate('/resume/editor');
        break;
      case 'first-project':
      case 'three-projects':
        navigate('/practice');
        break;
      default:
        break;
    }
  };

  const getCompletedTasksCount = () => {
    return taskProgress.filter(task => task.completed).length;
  };

  const getProgressPercentage = () => {
    return (getCompletedTasksCount() / taskProgress.length) * 100;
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

        {/* 任务进度条 */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold flex items-center">
              <span className="mr-2">🎓</span>
              毕业旅途
            </h2>
            <div className="text-sm text-gray-600">
              {getCompletedTasksCount()}/{taskProgress.length} 已完成
            </div>
          </div>

          {/* 任务节点 */}
          <div className="relative">
            {/* 连接线 */}
            <div className="absolute top-6 left-6 right-6 h-0.5">
              <div className="bg-gray-200 h-full w-full rounded-full"></div>
              <div
                className="bg-green-500 h-full absolute top-0 rounded-full transition-all duration-500"
                style={{ width: `${(Math.max(0, getCompletedTasksCount() - 1) / (taskProgress.length - 1)) * 100}%` }}
              ></div>
            </div>

            <div className="flex justify-between items-center relative">
              {taskProgress.map(task => (
                <div key={task.id} className="flex flex-col items-center">
                  {/* 任务节点 */}
                  <div
                    onClick={() => handleTaskClick(task.id)}
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-xl cursor-pointer transition-all duration-300 relative z-10 ${
                      task.completed
                        ? 'bg-green-500 text-white shadow-lg hover:shadow-xl'
                        : 'bg-gray-200 text-gray-500 hover:bg-gray-300'
                    }`}
                  >
                    {task.completed ? '✓' : task.icon}
                  </div>

                  {/* 任务信息 */}
                  <div className="mt-3 text-center max-w-24">
                    <div
                      className={`text-sm font-medium ${
                        task.completed ? 'text-green-600' : 'text-gray-600'
                      }`}
                    >
                      {task.name}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{task.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 个人进度 - 缩小版 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center">
                  <span className="mr-2">📊</span>
                  个人进度
                </h2>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setSelectedTimeRange('week')}
                    className={`px-2 py-1 rounded text-xs ${
                      selectedTimeRange === 'week' 
                        ? 'bg-blue-500 text-white' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    本周
                  </button>
                  <button
                    onClick={() => setSelectedTimeRange('month')}
                    className={`px-2 py-1 rounded text-xs ${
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
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-xl font-bold text-blue-600">{userStats.resumeScore}</div>
                  <div className="text-xs text-gray-600">简历评分</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-xl font-bold text-green-600">{userStats.projectsCompleted}</div>
                  <div className="text-xs text-gray-600">完成项目</div>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <div className="text-xl font-bold text-purple-600">{userStats.totalStudyHours}h</div>
                  <div className="text-xs text-gray-600">学习时长</div>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded-lg">
                  <div className="text-xl font-bold text-orange-600">{userStats.currentStreak}</div>
                  <div className="text-xs text-gray-600">连续天数</div>
                </div>
              </div>

              {/* 技能进度 */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-3 text-sm">🎯 技能进度</h3>
                <div className="space-y-3">
                  {skillProgress.map((skill, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-3">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-xs font-medium text-gray-700">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-1.5 rounded-full transition-all duration-500"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 成就徽章 */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-3 text-sm">🏆 成就徽章</h3>
                <div className="grid grid-cols-3 gap-2">
                  {achievements.slice(0, 6).map((achievement) => (
                    <div 
                      key={achievement.id} 
                      className={`text-center p-2 rounded-lg border transition-all duration-200 ${
                        achievement.earned 
                          ? 'border-yellow-300 bg-yellow-50' 
                          : 'border-gray-200 bg-gray-50 opacity-60'
                      }`}
                    >
                      <div className="text-lg mb-1">{achievement.icon}</div>
                      <div className="text-xs font-medium text-gray-800">{achievement.name}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 排行榜 */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-800 text-sm">🏅 排行榜</h3>
                  <div className="flex space-x-1">
                    <button
                      onClick={() => setSelectedRankingTab('overall')}
                      className={`px-2 py-1 rounded text-xs ${
                        selectedRankingTab === 'overall' 
                          ? 'bg-blue-500 text-white' 
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      总榜
                    </button>
                    <button
                      onClick={() => setSelectedRankingTab('weekly')}
                      className={`px-2 py-1 rounded text-xs ${
                        selectedRankingTab === 'weekly' 
                          ? 'bg-blue-500 text-white' 
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      周榜
                    </button>
                    <button
                      onClick={() => setSelectedRankingTab('monthly')}
                      className={`px-2 py-1 rounded text-xs ${
                        selectedRankingTab === 'monthly' 
                          ? 'bg-blue-500 text-white' 
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      月榜
                    </button>
                  </div>
                </div>
                
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {rankingData[selectedRankingTab].map((rankUser, index) => (
                    <div 
                      key={rankUser.id} 
                      className={`flex items-center space-x-3 p-2 rounded-lg ${
                        rankUser.name === '你' 
                          ? 'bg-blue-50 border border-blue-200' 
                          : 'bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-600 w-4">#{index + 1}</span>
                        {rankUser.badge && <span className="text-sm">{rankUser.badge}</span>}
                      </div>
                      <div className="text-lg">{rankUser.avatar}</div>
                      <div className="flex-1">
                        <div className={`text-sm font-medium ${
                          rankUser.name === '你' ? 'text-blue-600' : 'text-gray-800'
                        }`}>
                          {rankUser.name}
                        </div>
                        <div className="text-xs text-gray-500">Lv.{rankUser.level}</div>
                      </div>
                      <div className="text-sm font-bold text-gray-700">{rankUser.score}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 推荐项目 - 扩大版 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center">
                  <span className="mr-2">🚀</span>
                  推荐项目
                </h2>
                <button 
                  onClick={() => navigate('/practice')}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  查看全部 →
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {recommendedProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    whileHover={{ scale: 1.02 }}
                    className="border border-gray-200 rounded-xl p-5 cursor-pointer hover:shadow-lg transition-all duration-200"
                    onClick={() => handleProjectClick(project.id)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-bold text-lg text-gray-800 flex-1">{project.title}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        project.difficulty === '高级' 
                          ? 'bg-red-100 text-red-600' 
                          : project.difficulty === '中级'
                          ? 'bg-yellow-100 text-yellow-600'
                          : 'bg-green-100 text-green-600'
                      }`}>
                        {project.difficulty}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>
                    
                    <div className="space-y-3">
                      {/* 项目特性 */}
                      <div>
                        <h4 className="text-xs font-semibold text-gray-700 mb-2">核心功能:</h4>
                        <div className="flex flex-wrap gap-1">
                          {project.features.slice(0, 4).map((feature, index) => (
                            <span key={index} className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      {/* 技术栈 */}
                      <div>
                        <h4 className="text-xs font-semibold text-gray-700 mb-2">技术栈:</h4>
                        <div className="flex flex-wrap gap-1">
                          {project.tags && project.tags.map((tag, index) => (
                            <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      {/* 项目信息 */}
                      <div className="flex justify-between items-center text-xs text-gray-500">
                        <span>⏱️ {project.duration}</span>
                        <span>📚 约{project.estimatedHours}小时</span>
                      </div>
                      
                      {/* 进度条 */}
                      {project.progress > 0 && (
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs text-gray-600">进度</span>
                            <span className="text-xs text-blue-600">{project.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      )}
                      
                      {/* 操作按钮 */}
                      <button className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
                        project.progress > 0 
                          ? 'bg-blue-500 text-white hover:bg-blue-600' 
                          : 'bg-green-500 text-white hover:bg-green-600'
                      }`}>
                        {project.progress > 0 ? '继续学习' : '开始学习'}
                      </button>
                    </div>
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