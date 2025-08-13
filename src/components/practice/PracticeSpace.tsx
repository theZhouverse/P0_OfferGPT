import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

// 增强的项目接口
interface PracticeProject {
  id: string;
  title: string;
  type: 'course' | 'project' | 'environment' | 'challenge';
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  provider: string;
  description: string;
  tags: string[];
  features: string[];
  icon: string;
  participants: number;
  rating: number;
  hotness: number;
  isNew?: boolean;
  isHot?: boolean;
  isFree?: boolean;
  originalPrice?: number;
  currentPrice?: number;
  // 新增字段
  environmentType: 'browser' | 'external' | 'hybrid';
  learningMode: 'self-paced' | 'guided' | 'collaborative';
  certification?: {
    available: boolean;
    provider: string;
    type: string;
  };
  prerequisites: string[];
  outcomes: string[];
  majorRelevance: {
    [major: string]: number; // 0-100 匹配度
  };
  projectStatus: 'planning' | 'development' | 'testing' | 'completed';
  estimatedHours: number;
  skillLevel: {
    technical: number;
    creative: number;
    analytical: number;
  };
}

// 环境配置接口
interface EnvironmentConfig {
  id: string;
  name: string;
  type: 'browser' | 'external';
  url?: string;
  embedUrl?: string;
  authRequired: boolean;
  features: string[];
}

// 进度跟踪接口
interface UserProgress {
  projectId: string;
  status: 'not-started' | 'in-progress' | 'completed';
  completionPercentage: number;
  timeSpent: number; // 分钟
  lastAccessed: Date;
  achievements: string[];
}

const PracticeSpace: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'projects' | 'environments' | 'personalized' | 'progress'>('projects');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string[]>([]);
  const [selectedEnvironment, setSelectedEnvironment] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'hotness' | 'rating' | 'duration' | 'relevance'>('relevance');
  
  const [userProfile] = useState({
    major: '中文系',
    interests: ['写作', '文学创作', '新媒体', 'AI应用'],
    level: 'beginner' as const,
    careerGoals: ['内容创作', '新媒体运营', 'AI产品经理'],
    timeAvailable: 'part-time' // full-time, part-time, weekend
  });

  // 增强的项目数据
  const practiceProjects: PracticeProject[] = [
    {
      id: 'ai-writing-1',
      title: '金庸武侠风格AI写作工作室',
      type: 'environment',
      category: 'AI应用',
      difficulty: 'beginner',
      duration: '30分钟',
      provider: 'OfferGPT AI实验室',
      description: '体验AI如何模仿金庸的武侠小说风格，学习人物塑造、情节设计、语言特色等写作技巧',
      tags: ['文学创作', 'AI写作', '武侠小说', '风格模仿'],
      features: ['一键启动环境', '风格分析报告', '创作指导', '作品保存'],
      icon: '⚔️',
      participants: 1247,
      rating: 4.8,
      hotness: 95,
      isHot: true,
      isFree: true,
      environmentType: 'browser',
      learningMode: 'guided',
      certification: {
        available: true,
        provider: 'OfferGPT',
        type: 'AI写作助手认证'
      },
      prerequisites: ['基础中文写作能力'],
      outcomes: ['掌握AI写作工具使用', '理解文学风格分析', '创作个人作品'],
      majorRelevance: {
        '中文系': 95,
        '新闻系': 85,
        '广告系': 75
      },
      projectStatus: 'completed',
      estimatedHours: 0.5,
      skillLevel: {
        technical: 20,
        creative: 90,
        analytical: 60
      }
    },
    {
      id: 'data-storytelling',
      title: '数据新闻可视化叙事平台',
      type: 'project',
      category: '数据科学',
      difficulty: 'intermediate',
      duration: '2-3周',
      provider: '数据新闻实验室',
      description: '学习如何用数据讲故事，制作交互式新闻可视化作品，适合文科背景学生',
      tags: ['数据可视化', '新闻叙事', 'D3.js', '交互设计'],
      features: ['零编程基础', '模板库', '数据源接入', '发布平台'],
      icon: '📊',
      participants: 892,
      rating: 4.7,
      hotness: 88,
      isNew: true,
      isFree: true,
      environmentType: 'hybrid',
      learningMode: 'self-paced',
      prerequisites: ['基础数据理解', '新闻敏感度'],
      outcomes: ['制作数据可视化作品', '掌握叙事技巧', '理解数据分析'],
      majorRelevance: {
        '中文系': 80,
        '新闻系': 95,
        '社会学': 85
      },
      projectStatus: 'development',
      estimatedHours: 40,
      skillLevel: {
        technical: 40,
        creative: 80,
        analytical: 85
      }
    },
    {
      id: 'content-ai-platform',
      title: '智能内容创作平台开发',
      type: 'project',
      category: 'Web开发',
      difficulty: 'intermediate',
      duration: '4-5周',
      provider: '全栈学院',
      description: '构建集成多种AI模型的内容创作平台，包含文本生成、图像创作、视频编辑功能',
      tags: ['React', 'AI集成', '内容管理', 'API开发'],
      features: ['AI模型集成', '用户系统', '作品管理', '协作功能'],
      icon: '🤖',
      participants: 756,
      rating: 4.6,
      hotness: 92,
      isFree: true,
      environmentType: 'external',
      learningMode: 'collaborative',
      certification: {
        available: true,
        provider: '全栈学院',
        type: 'AI产品开发认证'
      },
      prerequisites: ['基础编程概念', '产品思维'],
      outcomes: ['开发完整Web应用', '掌握AI API使用', '理解产品设计'],
      majorRelevance: {
        '中文系': 75,
        '计算机系': 95,
        '设计系': 85
      },
      projectStatus: 'planning',
      estimatedHours: 80,
      skillLevel: {
        technical: 70,
        creative: 60,
        analytical: 50
      }
    }
  ];

  // 环境配置
  const environments: EnvironmentConfig[] = [
    {
      id: 'monaco-editor',
      name: 'Web代码编辑器',
      type: 'browser',
      embedUrl: '/environments/monaco',
      authRequired: false,
      features: ['语法高亮', '自动补全', '实时预览']
    },
    {
      id: 'jupyter-notebook',
      name: 'Jupyter Notebook',
      type: 'browser',
      embedUrl: '/environments/jupyter',
      authRequired: true,
      features: ['Python执行', '数据可视化', 'Markdown支持']
    },
    {
      id: 'github-codespaces',
      name: 'GitHub Codespaces',
      type: 'external',
      url: 'https://github.com/codespaces',
      authRequired: true,
      features: ['完整开发环境', 'Git集成', '协作开发']
    }
  ];

  // 智能推荐算法
  const getPersonalizedRecommendations = () => {
    return practiceProjects
      .map(project => ({
        ...project,
        relevanceScore: calculateRelevanceScore(project)
      }))
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      .slice(0, 6);
  };

  const calculateRelevanceScore = (project: PracticeProject) => {
    let score = 0;
    
    // 专业匹配度 (40%)
    const majorMatch = project.majorRelevance[userProfile.major] || 0;
    score += majorMatch * 0.4;
    
    // 兴趣匹配度 (30%)
    const interestMatch = project.tags.filter(tag => 
      userProfile.interests.some(interest => 
        tag.toLowerCase().includes(interest.toLowerCase())
      )
    ).length / project.tags.length * 100;
    score += interestMatch * 0.3;
    
    // 难度适配 (20%)
    const difficultyMatch = project.difficulty === userProfile.level ? 100 : 
      (userProfile.level === 'beginner' && project.difficulty === 'intermediate') ? 70 : 50;
    score += difficultyMatch * 0.2;
    
    // 热度加成 (10%)
    score += project.hotness * 0.1;
    
    return Math.round(score);
  };

  // 筛选逻辑
  const getFilteredProjects = () => {
    let filtered = practiceProjects;
    
    // 分类筛选
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }
    
    // 难度筛选
    if (selectedDifficulty.length > 0) {
      filtered = filtered.filter(p => selectedDifficulty.includes(p.difficulty));
    }
    
    // 环境类型筛选
    if (selectedEnvironment.length > 0) {
      filtered = filtered.filter(p => selectedEnvironment.includes(p.environmentType));
    }
    
    // 搜索筛选
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    // 排序
    switch (sortBy) {
      case 'relevance':
        return filtered.map(p => ({ ...p, relevanceScore: calculateRelevanceScore(p) }))
          .sort((a, b) => b.relevanceScore - a.relevanceScore);
      case 'hotness':
        return filtered.sort((a, b) => b.hotness - a.hotness);
      case 'rating':
        return filtered.sort((a, b) => b.rating - a.rating);
      case 'duration':
        return filtered.sort((a, b) => a.estimatedHours - b.estimatedHours);
      default:
        return filtered;
    }
  };

  // 增强的项目卡片组件
  const EnhancedProjectCard: React.FC<{ project: PracticeProject & { relevanceScore?: number }; index: number }> = ({ project, index }) => {
    const relevanceScore = project.relevanceScore || calculateRelevanceScore(project);
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-1"
        onClick={() => navigate(`/practice/detail/${project.id}`)}
      >
        <div className="p-6">
          {/* 头部信息 */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{project.icon}</span>
                {project.isNew && (
                  <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">NEW</span>
                )}
                {project.isHot && (
                  <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold">🔥 热门</span>
                )}
                {relevanceScore > 80 && (
                  <span className="bg-purple-500 text-white px-2 py-1 rounded-full text-xs font-bold">⭐ 推荐</span>
                )}
              </div>
              
              <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
                {project.title}
              </h3>
              
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                {project.description}
              </p>
              
              {/* 新增：项目元信息 */}
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                <span className={`px-2 py-1 rounded-full ${getDifficultyColor(project.difficulty)}`}>
                  {getDifficultyText(project.difficulty)}
                </span>
                <span className="flex items-center">
                  <span className="mr-1">⏱️</span>
                  {project.estimatedHours}h
                </span>
                <span className="flex items-center">
                  <span className="mr-1">{getEnvironmentIcon(project.environmentType)}</span>
                  {getEnvironmentText(project.environmentType)}
                </span>
                <span className="flex items-center">
                  <span className="mr-1">🎯</span>
                  {relevanceScore}%匹配
                </span>
              </div>
            </div>
            
            <div className="ml-4 text-right">
              <div className="flex items-center text-orange-500 text-sm mb-1">
                <span className="mr-1">🔥</span>
                <span>{project.hotness}%</span>
              </div>
              {!project.isFree && (
                <div className="text-right">
                  <div className="text-xs text-gray-400 line-through">¥{project.originalPrice}</div>
                  <div className="text-lg font-bold text-red-500">¥{project.currentPrice}</div>
                </div>
              )}
            </div>
          </div>

          {/* 技能标签 */}
          <div className="flex flex-wrap gap-1 mb-4">
            {project.tags.slice(0, 3).map((tag, tagIndex) => (
              <span key={tagIndex} className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-xs">
                {tag}
              </span>
            ))}
            {project.tags.length > 3 && (
              <span className="text-xs text-gray-400">+{project.tags.length - 3}</span>
            )}
          </div>

          {/* 学习成果 */}
          <div className="space-y-2 mb-4">
            {project.outcomes.slice(0, 2).map((outcome, outcomeIndex) => (
              <div key={outcomeIndex} className="flex items-center text-sm text-gray-600">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>
                {outcome}
              </div>
            ))}
          </div>

          {/* 底部操作区 */}
          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm text-gray-500">
              <span className="mr-1">👥</span>
              {project.participants.toLocaleString()} 人参与
              {project.certification?.available && (
                <span className="ml-2 text-xs bg-yellow-100 text-yellow-600 px-2 py-1 rounded">🏆 认证</span>
              )}
            </div>
            <button className={`px-4 py-2 rounded-lg font-medium transition-all text-sm ${
              project.isFree
                ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600'
                : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
            }`}>
              {project.isFree ? '🚀 开始实践' : '💎 立即获取'}
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  // 辅助函数
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-600';
      case 'intermediate': return 'bg-yellow-100 text-yellow-600';
      case 'advanced': return 'bg-red-100 text-red-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return '入门';
      case 'intermediate': return '进阶';
      case 'advanced': return '高级';
      default: return '未知';
    }
  };

  const getEnvironmentIcon = (type: string) => {
    switch (type) {
      case 'browser': return '🌐';
      case 'external': return '🔗';
      case 'hybrid': return '🔄';
      default: return '💻';
    }
  };

  const getEnvironmentText = (type: string) => {
    switch (type) {
      case 'browser': return '浏览器';
      case 'external': return '外部平台';
      case 'hybrid': return '混合环境';
      default: return '标准环境';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      {/* 增强的头部横幅 */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white"
      >
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              🚀 实践空间 - 智能化学习体验
            </h1>
            <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
              基于AI的个性化推荐系统，为你定制最适合的实践项目<br />
              <span className="text-yellow-300 font-semibold">跨平台环境集成，学习进度智能跟踪</span>
            </p>
            
          </div>
        </div>
      </motion.div>

      {/* AI前沿技术 + 实践项目推荐 */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="max-w-7xl mx-auto px-6 py-6"
      >
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-black bg-opacity-10 backdrop-blur-sm">
            <div className="flex items-center justify-between p-4 border-b border-white border-opacity-20">
              <div className="flex items-center space-x-3">
                <div className="bg-white bg-opacity-20 rounded-full p-2">
                  <span className="text-2xl">🚀</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">AI前沿实践</h3>
                  <p className="text-white text-opacity-80 text-sm">掌握最新技术，立即动手实践</p>
                </div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-full px-3 py-1">
                <span className="text-white text-xs font-semibold">热门推荐</span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* GPT-5 相关实践项目 */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white bg-opacity-90 rounded-xl p-4 cursor-pointer hover:bg-opacity-100 transition-all duration-300"
                  onClick={() => navigate('/practice/detail/gpt5-integration')}
                >
                  <div className="flex items-start space-x-3">
                    <div className="bg-green-500 rounded-full p-2 flex-shrink-0">
                      <span className="text-white text-sm">🤖</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-semibold">
                          最新技术
                        </span>
                        <span className="text-orange-500 text-xs">🔥 热门</span>
                      </div>
                      <h4 className="font-bold text-gray-800 text-sm mb-2">
                        GPT-5 API集成实战
                      </h4>
                      <p className="text-gray-600 text-xs leading-relaxed mb-3">
                        体验GPT-5的动态思维调整，构建智能对话应用，掌握最新AI交互技术
                      </p>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">适合中文系</span>
                          <span className="text-xs text-gray-500">2-3小时</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-blue-600 text-xs font-semibold">立即开始实践 →</span>
                        <div className="flex items-center space-x-1">
                          <span className="text-yellow-500 text-xs">⭐</span>
                          <span className="text-gray-500 text-xs">4.9分</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* AI合规与安全实践 */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white bg-opacity-90 rounded-xl p-4 cursor-pointer hover:bg-opacity-100 transition-all duration-300"
                  onClick={() => navigate('/practice/detail/ai-compliance')}
                >
                  <div className="flex items-start space-x-3">
                    <div className="bg-red-500 rounded-full p-2 flex-shrink-0">
                      <span className="text-white text-sm">🛡️</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-semibold">
                          政策解读
                        </span>
                        <span className="text-purple-500 text-xs">📈 趋势</span>
                      </div>
                      <h4 className="font-bold text-gray-800 text-sm mb-2">
                        AI合规检测工具开发
                      </h4>
                      <p className="text-gray-600 text-xs leading-relaxed mb-3">
                        基于最新法规要求，开发AI内容安全检测系统，掌握合规技术要点
                      </p>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded">跨专业</span>
                          <span className="text-xs text-gray-500">1-2周</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-blue-600 text-xs font-semibold">立即开始实践 →</span>
                        <div className="flex items-center space-x-1">
                          <span className="text-yellow-500 text-xs">⭐</span>
                          <span className="text-gray-500 text-xs">4.7分</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* 多模态AI创作平台 */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white bg-opacity-90 rounded-xl p-4 cursor-pointer hover:bg-opacity-100 transition-all duration-300"
                  onClick={() => navigate('/practice/detail/multimodal-ai')}
                >
                  <div className="flex items-start space-x-3">
                    <div className="bg-blue-500 rounded-full p-2 flex-shrink-0">
                      <span className="text-white text-sm">🎨</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-semibold">
                          创新应用
                        </span>
                        <span className="text-green-500 text-xs">✨ 新上线</span>
                      </div>
                      <h4 className="font-bold text-gray-800 text-sm mb-2">
                        多模态AI创作平台
                      </h4>
                      <p className="text-gray-600 text-xs leading-relaxed mb-3">
                        整合文本、图像、音频AI能力，打造全能创作工具，适合内容创作者
                      </p>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">文科友好</span>
                          <span className="text-xs text-gray-500">3-4周</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-blue-600 text-xs font-semibold">立即开始实践 →</span>
                        <div className="flex items-center space-x-1">
                          <span className="text-yellow-500 text-xs">⭐</span>
                          <span className="text-gray-500 text-xs">4.8分</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
              
              {/* 底部行动号召 */}
              <div className="mt-6 text-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white font-semibold py-2 px-6 rounded-full transition-all duration-300 backdrop-blur-sm border border-white border-opacity-30"
                  onClick={() => setActiveTab('projects')}
                >
                  🚀 探索更多前沿项目
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* 智能总览 - 独立显示在Tab导航之上 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          {/* 个性化推荐卡片 */}
          <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl p-6">
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-full p-3 mr-4">
                <span className="text-white text-2xl">🤖</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">小O 为你推荐</h3>
                <p className="text-gray-600">基于{userProfile.major}专业背景的智能推荐</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {getPersonalizedRecommendations().slice(0, 3).map((project, index) => (
                <div 
                  key={project.id} 
                  className="bg-white rounded-lg p-4 shadow-sm cursor-pointer hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
                  onClick={() => navigate(`/practice/detail/${project.id}`)}
                >
                  <div className="flex items-center mb-2">
                    <span className="text-lg mr-2">{project.icon}</span>
                    <span className="font-medium text-sm">{project.title}</span>
                  </div>
                  <div className="text-xs text-gray-600 mb-2">{project.description.slice(0, 60)}...</div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded">
                      {project.relevanceScore}% 匹配
                    </span>
                    <button 
                      className={`px-4 py-2 rounded-lg font-medium transition-all text-sm ${
                        project.isFree
                          ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600'
                          : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/practice/detail/${project.id}`);
                      }}
                    >
                      {project.isFree ? '🚀 开始实践' : '💎 立即获取'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Tab导航 - 移除智能总览Tab */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-md">
            <button
              onClick={() => setActiveTab('projects')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'projects'
                  ? 'bg-purple-500 text-white'
                  : 'text-gray-600 hover:text-purple-500'
              }`}
            >
              💻 实践项目
            </button>
            <button
              onClick={() => setActiveTab('environments')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'environments'
                  ? 'bg-purple-500 text-white'
                  : 'text-gray-600 hover:text-purple-500'
              }`}
            >
              ⚡ 学习环境
            </button>
            <button
              onClick={() => setActiveTab('personalized')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'personalized'
                  ? 'bg-purple-500 text-white'
                  : 'text-gray-600 hover:text-purple-500'
              }`}
            >
              🤖 AI推荐
            </button>
            <button
              onClick={() => setActiveTab('progress')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'progress'
                  ? 'bg-purple-500 text-white'
                  : 'text-gray-600 hover:text-purple-500'
              }`}
            >
              📊 学习进度
            </button>
          </div>
        </div>

        {/* 移除原来的智能总览Tab内容 */}
        {/* 保持其他Tab内容不变 */}
        
        {/* 实践项目Tab - 增强筛选功能 */}
        {activeTab === 'projects' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* 高级筛选面板 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">🔍 智能筛选</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* 搜索框 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">搜索项目</label>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="输入关键词..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                
                {/* 难度筛选 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">难度等级</label>
                  <div className="space-y-1">
                    {['beginner', 'intermediate', 'advanced'].map(level => (
                      <label key={level} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedDifficulty.includes(level)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedDifficulty([...selectedDifficulty, level]);
                            } else {
                              setSelectedDifficulty(selectedDifficulty.filter(d => d !== level));
                            }
                          }}
                          className="mr-2"
                        />
                        <span className="text-sm">{getDifficultyText(level)}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                {/* 环境类型筛选 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">环境类型</label>
                  <div className="space-y-1">
                    {['browser', 'external', 'hybrid'].map(env => (
                      <label key={env} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedEnvironment.includes(env)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedEnvironment([...selectedEnvironment, env]);
                            } else {
                              setSelectedEnvironment(selectedEnvironment.filter(e => e !== env));
                            }
                          }}
                          className="mr-2"
                        />
                        <span className="text-sm">{getEnvironmentText(env)}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                {/* 排序选择 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">排序方式</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="relevance">智能推荐</option>
                    <option value="hotness">热度排序</option>
                    <option value="rating">评分排序</option>
                    <option value="duration">时长排序</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 项目列表 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getFilteredProjects().map((project, index) => (
                <EnhancedProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </motion.div>
        )}

        {/* 学习环境Tab */}
        {activeTab === 'environments' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                ⚡ 智能学习环境
              </h2>
              <p className="text-gray-600 text-lg">
                浏览器内嵌 + 外部平台无缝集成
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {environments.map((env, index) => (
                <motion.div
                  key={env.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all"
                >
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl ${
                      env.type === 'browser' ? 'bg-blue-100' : 'bg-green-100'
                    }`}>
                      {env.type === 'browser' ? '🌐' : '🔗'}
                    </div>
                    <div className="ml-3">
                      <h3 className="font-bold text-gray-800">{env.name}</h3>
                      <span className={`text-xs px-2 py-1 rounded ${
                        env.type === 'browser' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                      }`}>
                        {env.type === 'browser' ? '浏览器内嵌' : '外部平台'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    {env.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <button className={`w-full py-2 rounded-lg font-medium transition-all ${
                    env.type === 'browser'
                      ? 'bg-blue-500 text-white hover:bg-blue-600'
                      : 'bg-green-500 text-white hover:bg-green-600'
                  }`}>
                    {env.type === 'browser' ? '🚀 立即启动' : '🔗 跳转平台'}
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* AI推荐Tab */}
        {activeTab === 'personalized' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                🤖 AI智能推荐
              </h2>
              <p className="text-gray-600 text-lg">
                基于{userProfile.major}专业背景的个性化学习路径
              </p>
            </div>

            {/* 推荐算法说明 */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6">
              <div className="flex items-start">
                <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-full p-2 mr-3">
                  <span className="text-white text-xl">🧠</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 mb-2">智能推荐算法</h3>
                  <p className="text-gray-700 mb-3">
                    我们的AI系统综合考虑你的专业背景、兴趣爱好、技能水平和学习目标，
                    为你推荐最适合的实践项目和学习路径。
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="bg-white rounded-lg p-3">
                      <div className="font-medium text-purple-600">专业匹配</div>
                      <div className="text-gray-600">40% 权重</div>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                      <div className="font-medium text-blue-600">兴趣相关</div>
                      <div className="text-gray-600">30% 权重</div>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                      <div className="font-medium text-green-600">难度适配</div>
                      <div className="text-gray-600">20% 权重</div>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                      <div className="font-medium text-orange-600">热度加成</div>
                      <div className="text-gray-600">10% 权重</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 个性化推荐列表 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getPersonalizedRecommendations().map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="absolute -top-2 -right-2 z-10">
                    <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      ⭐ {project.relevanceScore}% 匹配
                    </span>
                  </div>
                  <EnhancedProjectCard project={project} index={index} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* 学习进度Tab */}
        {activeTab === 'progress' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                📊 学习进度跟踪
              </h2>
              <p className="text-gray-600 text-lg">
                跨平台学习进度同步，智能分析学习效果
              </p>
            </div>

            {/* 进度统计面板 */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="text-3xl font-bold text-blue-500 mb-2">12</div>
                <div className="text-gray-600">已完成项目</div>
              </div>
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="text-3xl font-bold text-green-500 mb-2">156h</div>
                <div className="text-gray-600">总学习时长</div>
              </div>
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="text-3xl font-bold text-purple-500 mb-2">8</div>
                <div className="text-gray-600">获得认证</div>
              </div>
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="text-3xl font-bold text-orange-500 mb-2">85%</div>
                <div className="text-gray-600">技能提升</div>
              </div>
            </div>

            {/* 学习路径可视化 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6">🛤️ 学习路径</h3>
              <div className="space-y-4">
                {[
                  { name: 'AI写作基础', status: 'completed', progress: 100 },
                  { name: '数据可视化入门', status: 'in-progress', progress: 65 },
                  { name: 'Web开发进阶', status: 'planned', progress: 0 }
                ].map((path, index) => (
                  <div key={index} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                      path.status === 'completed' ? 'bg-green-500 text-white' :
                      path.status === 'in-progress' ? 'bg-blue-500 text-white' :
                      'bg-gray-300 text-gray-600'
                    }`}>
                      {path.status === 'completed' ? '✓' : 
                       path.status === 'in-progress' ? '⏳' : '○'}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-800">{path.name}</div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                        <div 
                          className={`h-2 rounded-full ${
                            path.status === 'completed' ? 'bg-green-500' :
                            path.status === 'in-progress' ? 'bg-blue-500' :
                            'bg-gray-300'
                          }`}
                          style={{ width: `${path.progress}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="ml-4 text-sm text-gray-600">
                      {path.progress}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default PracticeSpace;