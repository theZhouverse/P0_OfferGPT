import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { thesisAPI } from '../../services/api';

// 项目接口定义
interface ThesisProject {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  tags: string[];
  estimatedTime: string;
  features: string[];
  prerequisites: string[];
  environmentType: 'browser' | 'local' | 'cloud' | 'hybrid';
  hotness: number;
  rating: number;
  reviewCount: number;
  isPremium: boolean;
  price?: number;
  originalPrice?: number;
  mentorSupported: boolean;
  teamCollaboration: boolean;
  certificationEligible: boolean;
  recommendationScore?: number;
}

// 用户画像接口
interface UserProfile {
  major: string;
  year: number;
  interests: string[];
  preferredLearningStyle: 'hands-on' | 'visual' | 'theoretical';
  timeAvailable: 'part-time' | 'full-time';
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
}

const ThesisInspiration: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'personalized' | 'free' | 'premium' | 'guidance'>('overview');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'hotness' | 'rating' | 'newest' | 'difficulty'>('hotness');
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [showPremiumModal, setShowPremiumModal] = useState<boolean>(false);
  const [projects, setProjects] = useState<{ [key: string]: ThesisProject }>({});
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    difficulties: [] as string[],
    environmentTypes: [] as string[],
    features: [] as string[]
  });

  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [categoryData, setCategoryData] = useState<any[]>([]);
  const [categoryError, setCategoryError] = useState<string | null>(null);
  const [categoryLoading, setCategoryLoading] = useState<boolean>(true);

  // 从API获取毕设项目数据和用户画像
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // 获取项目数据
        const projectsData = await thesisAPI.getProjects(selectedCategory !== 'all' ? { category: selectedCategory } : undefined);
        if (!projectsData) {
          throw new Error('无法获取项目数据');
        }
        setProjects(projectsData);
        
        // 模拟获取用户画像数据（实际应该从用户API获取）
        setUserProfile({
          major: '计算机科学与技术',
          year: 4,
          interests: ['Web开发', '人工智能', '数据分析'],
          preferredLearningStyle: 'hands-on',
          timeAvailable: 'part-time',
          skillLevel: 'intermediate'
        });
      } catch (error) {
        console.error('Failed to fetch data:', error);
        setError(error instanceof Error ? error.message : '数据加载失败');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [selectedCategory]);

  // 更新分类数据中的项目计数
  useEffect(() => {
    const updateCategoryCounts = async () => {
      try {
        // 获取所有项目数据来统计每个分类的项目数量
        const allProjectsData = await thesisAPI.getProjects();
         if (allProjectsData && categoryData.length > 0) {
           const projectsArray = Object.values(allProjectsData) as ThesisProject[];
           
           // 统计每个分类的项目数量
           const categoryCounts: { [key: string]: number } = {};
           projectsArray.forEach((project: ThesisProject) => {
            if (project.category) {
              categoryCounts[project.category] = (categoryCounts[project.category] || 0) + 1;
            }
          });
          
          // 更新分类数据中的计数
          const updatedCategoryData = categoryData.map(category => {
            if (category.id === 'all') {
              return { ...category, count: `${projectsArray.length}+` };
            } else {
              const count = categoryCounts[category.id] || 0;
              return { ...category, count: `${count}+` };
            }
          });
          
          setCategoryData(updatedCategoryData);
        }
      } catch (error) {
        console.error('Failed to update category counts:', error);
      }
    };
    
    if (categoryData.length > 0) {
      updateCategoryCounts();
    }
  }, [categoryData.length]); // 只在分类数据初始化后执行一次

  // 获取分类数据和图标
  useEffect(() => {
    const fetchCategoriesWithIcons = async () => {
      try {
        setCategoryLoading(true);
        setCategoryError(null);
        
        // 获取所有项目数据来提取分类和对应的图标
        const allProjectsData = await thesisAPI.getProjects();
        if (!allProjectsData) {
          throw new Error('无法获取项目数据');
        }
        
        const projectsArray = Object.values(allProjectsData) as ThesisProject[];
        
        // 提取唯一的分类和对应的图标
        const categoryMap: { [key: string]: string } = {};
        projectsArray.forEach((project: ThesisProject) => {
          if (project.category && project.icon) {
            categoryMap[project.category] = project.icon;
          }
        });
        
        // 转换为前端需要的格式
        const formattedCategories = [
          { id: 'all', name: '全部', icon: '📚', count: '', trending: false },
          ...Object.entries(categoryMap).map(([category, icon]) => ({
            id: category,
            name: category,
            icon: icon,
            count: '',
            trending: false
          }))
        ];
        
        setCategoryData(formattedCategories);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
        setCategoryError(error instanceof Error ? error.message : '获取分类数据失败');
      } finally {
        setCategoryLoading(false);
      }
    };
    fetchCategoriesWithIcons();
  }, []);







  // 获取个性化推荐
  const getPersonalizedRecommendations = (): ThesisProject[] => {
    if (!userProfile || Object.keys(projects).length === 0) {
      return [];
    }
    
    const allProjects = Object.values(projects);
    return allProjects
      .map(project => ({
        ...project,
        recommendationScore: calculateRecommendationScore(project)
      }))
      .sort((a, b) => (b.recommendationScore || 0) - (a.recommendationScore || 0))
      .slice(0, 6);
  };

  // 计算推荐分数
  const calculateRecommendationScore = (project: ThesisProject): number => {
    if (!userProfile) return 0;
    
    let score = 0;
    
    // 专业相关性
    if (userProfile?.major?.includes('计算机') && ['web', 'ai', 'data'].includes(project.category)) {
      score += 30;
    }
    
    // 兴趣匹配
    const interestMatch = userProfile?.interests?.some(interest => 
      project.tags && project.tags.some(tag => tag.toLowerCase().includes(interest.toLowerCase()))
    );
    if (interestMatch) score += 25;
    
    // 难度适配
    if (project.difficulty === userProfile?.skillLevel) score += 20;
    
    // 基础评分
    score += project.rating * 5;
    
    return Math.min(score, 100);
  };

  // 获取筛选后的项目
  const getFilteredProjects = (projects: ThesisProject[]) => {
    return projects.filter(project => {
      // 分类筛选
      if (selectedCategory !== 'all' && project.category !== selectedCategory) return false;
      
      // 搜索筛选
      if (searchQuery && !project.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !project.description.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !(project.tags && project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())))) {
        return false;
      }
      
      // 难度筛选
      if (filters.difficulties.length > 0 && !filters.difficulties.includes(project.difficulty)) return false;
      
      // 环境类型筛选
      if (filters.environmentTypes.length > 0 && !filters.environmentTypes.includes(project.environmentType)) return false;
      
      // 特色功能筛选
      if (filters.features.length > 0) {
        const hasFeature = filters.features.some(feature => {
          if (feature === '认证可用') return project.certificationEligible;
          if (feature === '导师支持') return project.mentorSupported;
          if (feature === '团队协作') return project.teamCollaboration;
          return false;
        });
        if (!hasFeature) return false;
      }
      
      return true;
    }).sort((a, b) => {
      switch (sortBy) {
        case 'rating': return b.rating - a.rating;
        case 'newest': return b.hotness - a.hotness; // 简化处理
        case 'difficulty': 
          const difficultyOrder = { 'beginner': 1, 'intermediate': 2, 'advanced': 3 };
          return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
        default: return b.hotness - a.hotness;
      }
    });
  };

  // 获取难度文本
  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return '初级';
      case 'intermediate': return '中级';
      case 'advanced': return '高级';
      default: return difficulty;
    }
  };

  // 获取环境图标
  const getEnvironmentIcon = (env: string) => {
    switch (env) {
      case 'browser': return '🌐';
      case 'local': return '💻';
      case 'cloud': return '☁️';
      case 'hybrid': return '🔄';
      default: return '📱';
    }
  };

  // 项目卡片组件
  const ProjectCard: React.FC<{ 
    project: ThesisProject; 
    index: number; 
    showRecommendationScore?: boolean 
  }> = ({ project, index, showRecommendationScore = false }) => {

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
      >
        <div className="p-6">
          {/* 项目头部 */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
                {project.title}
              </h3>
              <p className="text-sm text-gray-600 line-clamp-3 mb-3">
                {project.description}
              </p>
            </div>
            {project.isPremium && (
              <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold ml-2">
                👑 精选
              </span>
            )}
          </div>

          {/* 技术标签 */}
          <div className="flex flex-wrap gap-1 mb-4">
            {project.tags && project.tags.slice(0, 3).map((tag, tagIndex) => (
              <span
                key={tagIndex}
                className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-medium"
              >
                {tag}
              </span>
            ))}
            {project.tags && project.tags.length > 3 && (
              <span className="text-xs text-gray-500 px-2 py-1">
                +{project.tags.length - 3}
              </span>
            )}
          </div>

          {/* 项目特色 */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">难度等级:</span>
              <span className={`font-medium ${
                project.difficulty === 'beginner' ? 'text-green-600' :
                project.difficulty === 'intermediate' ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {getDifficultyText(project.difficulty)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">预计时间:</span>
              <span className="font-medium text-gray-800">{project.estimatedTime}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">环境类型:</span>
              <span className="font-medium text-gray-800 flex items-center">
                {getEnvironmentIcon(project.environmentType)}
                <span className="ml-1">
                  {project.environmentType === 'browser' ? '在线' :
                   project.environmentType === 'local' ? '本地' :
                   project.environmentType === 'cloud' ? '云端' : '混合'}
                </span>
              </span>
            </div>
          </div>

          {/* 前置要求 */}
          <div className="mb-4">
            <div className="text-xs text-gray-500 mb-1">前置要求:</div>
            <div className="text-xs text-gray-700">
              {project.prerequisites && project.prerequisites.join(' • ')}
            </div>
          </div>

          {/* 认证和支持标识 */}
          <div className="flex items-center gap-2 mb-4">
            {project.certificationEligible && (
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
                🏆 认证
              </span>
            )}
            {project.mentorSupported && (
              <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs">
                👨‍🏫 导师
              </span>
            )}
            {project.teamCollaboration && (
              <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
                👥 团队
              </span>
            )}
          </div>

          {/* 评分和价格 */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <span className="text-yellow-500 mr-1">⭐</span>
              <span className="font-medium text-gray-800">{project.rating}</span>
              <span className="text-xs text-gray-500 ml-1">({project.reviewCount})</span>
            </div>
            {project.isPremium && project.price && (
              <div className="text-right">
                <div className="text-lg font-bold text-red-600">¥{project.price}</div>
                {project.originalPrice && (
                  <div className="text-xs text-gray-400 line-through">¥{project.originalPrice}</div>
                )}
              </div>
            )}
          </div>

          {/* 推荐分数 */}
          {showRecommendationScore && project.recommendationScore && (
            <div className="mb-4 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-yellow-700">AI匹配度</span>
                <span className="text-sm font-bold text-orange-600">{project.recommendationScore}%</span>
              </div>
              <div className="w-full bg-yellow-200 rounded-full h-1 mt-1">
                <div 
                  className="bg-gradient-to-r from-yellow-400 to-orange-500 h-1 rounded-full"
                  style={{ width: `${project.recommendationScore}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* 操作按钮 */}
          <div className="flex gap-2">
            <button
              onClick={() => navigate(`/thesis/detail/${project.id}`)}
              className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
            >
              查看详情
            </button>
            <button
              onClick={() => project.isPremium ? setShowPremiumModal(true) : null}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                project.isPremium
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
                  : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600'
              }`}
            >
              {project.isPremium ? '立即购买' : '免费获取'}
            </button>
          </div>


        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50">
      {/* 头部横幅 */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 text-white relative overflow-hidden"
      >
        {/* 背景装饰元素 */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full animate-pulse"></div>
          <div className="absolute top-32 right-20 w-16 h-16 bg-yellow-300 rounded-full animate-bounce"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-pink-300 rounded-full animate-pulse"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
          {/* 顶部限时优惠横幅 */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-red-500 to-pink-500 rounded-full px-6 py-2 mb-6 inline-block mx-auto shadow-lg"
          >
            <div className="flex items-center space-x-2 text-sm font-bold">
              <span className="animate-pulse">🔥</span>
              <span>限时特惠进行中</span>
              <span className="bg-white text-red-500 px-2 py-1 rounded-full text-xs">仅剩3天</span>
              <span className="animate-pulse">🔥</span>
            </div>
          </motion.div>

          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              💡 毕设灵感 - 定制你的完美题目
            </h1>
            <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
              从海量实践中精选最有价值的题材，为你量身定制毕业设计<br />
              <span className="text-yellow-300 font-semibold">智能推荐 + 全程指导，让你的毕设与众不同</span>
            </p>
            
            {/* 价格展示区域 */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8 max-w-4xl mx-auto"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* 原价对比 */}
                <div className="text-center">
                  <div className="text-gray-300 text-sm mb-2">原价</div>
                  <div className="text-2xl font-bold text-gray-300 line-through">¥299</div>
                  <div className="text-xs text-gray-400">单个题目方案</div>
                </div>
                
                {/* 现价展示 */}
                <div className="text-center relative">
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold animate-bounce">
                      限时特价
                    </span>
                  </div>
                  <div className="text-yellow-300 text-sm mb-2">现价</div>
                  <div className="text-4xl font-bold text-yellow-300">¥9.9</div>
                  <div className="text-xs text-yellow-200">全套解决方案</div>
                </div>
                
                {/* 节省金额 */}
                <div className="text-center">
                  <div className="text-green-300 text-sm mb-2">节省</div>
                  <div className="text-2xl font-bold text-green-300">¥289.1</div>
                  <div className="text-xs text-green-200">省97%</div>
                </div>
              </div>
              
              {/* 立即购买按钮 */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-bold py-4 px-8 rounded-full text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                🚀 立即抢购 - 仅需9.9元
              </motion.button>
            </motion.div>

            {/* 用户统计和社会证明 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-300">15,847+</div>
                <div className="text-sm opacity-80">成功案例</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-300">98.5%</div>
                <div className="text-sm opacity-80">通过率</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-300">4.9/5</div>
                <div className="text-sm opacity-80">用户评分</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-300">24h</div>
                <div className="text-sm opacity-80">快速响应</div>
              </div>
            </motion.div>

            {/* 信任标识 */}
            <div className="mt-6 flex justify-center items-center space-x-6 text-sm opacity-80">
              <div className="flex items-center">
                <span className="mr-1">🔒</span>
                <span>安全支付</span>
              </div>
              <div className="flex items-center">
                <span className="mr-1">✅</span>
                <span>质量保证</span>
              </div>
              <div className="flex items-center">
                <span className="mr-1">🎯</span>
                <span>100%原创</span>
              </div>
              <div className="flex items-center">
                <span className="mr-1">📞</span>
                <span>7x24客服</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Tab导航 */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-md">
            <button
              onClick={() => setActiveTab('personalized')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'personalized'
                  ? 'bg-purple-500 text-white'
                  : 'text-gray-600 hover:text-purple-500'
              }`}
            >
              🤖 智能推荐
            </button>
            
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'overview'
                  ? 'bg-purple-500 text-white'
                  : 'text-gray-600 hover:text-purple-500'
              }`}
            >
              🎯 项目总览
            </button>

            <button
              onClick={() => setActiveTab('free')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'free'
                  ? 'bg-purple-500 text-white'
                  : 'text-gray-600 hover:text-purple-500'
              }`}
            >
              🆓 免费精选
            </button>
            <button
              onClick={() => setActiveTab('premium')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'premium'
                  ? 'bg-purple-500 text-white'
                  : 'text-gray-600 hover:text-purple-500'
              }`}
            >
              👑 付费精选
            </button>
            <button
              onClick={() => setActiveTab('guidance')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'guidance'
                  ? 'bg-purple-500 text-white'
                  : 'text-gray-600 hover:text-purple-500'
              }`}
            >
              👨‍🏫 毕设指导
            </button>
          </div>
        </div>

        {/* 加载状态 */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
            <span className="ml-3 text-gray-600">正在加载项目数据...</span>
          </div>
        )}

        {/* 项目总览Tab */}
        {!loading && activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* 分类导航与搜索筛选卡片 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              {/* 分类导航部分 */}
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="mr-2">🗂️</span>
                  分类导航
                </h2>
                
                {/* 分类加载状态 */}
                {categoryLoading && (
                  <div className="flex justify-center items-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
                    <span className="ml-3 text-gray-600">正在加载分类数据...</span>
                  </div>
                )}
                
                {/* 分类错误状态 */}
                {categoryError && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
                    <div className="text-red-600 mb-2">❌ 分类数据加载失败</div>
                    <div className="text-red-500 text-sm">{categoryError}</div>
                    <button 
                      onClick={() => window.location.reload()}
                      className="mt-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
                    >
                      重新加载
                    </button>
                  </div>
                )}
                
                {/* 分类数据正常显示 */}
                {!categoryLoading && !categoryError && (
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
                    {Array.isArray(categoryData) && categoryData.map((category, index) => (
                      <motion.div
                        key={category.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`p-3 rounded-lg text-center cursor-pointer transition-all duration-300 relative ${
                          selectedCategory === category.id
                            ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-md transform scale-105'
                            : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                        }`}
                      >
                        {category.trending && (
                          <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                        )}
                        <div className="text-lg mb-1">{category.icon}</div>
                        <div className="font-medium text-xs">{category.name}</div>
                        <div className="text-xs opacity-70">{category.count}</div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
              
              {/* 分隔线 */}
              <div className="border-t border-gray-200 my-4"></div>
              
              {/* 搜索和筛选部分 */}
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3 items-center">
                  {/* 搜索框 */}
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      placeholder="搜索项目标题、描述或技术标签..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                    <span className="absolute right-3 top-2.5 text-gray-400">🔍</span>
                  </div>
                  
                  {/* 排序选择 */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                  >
                    <option value="hotness">按热度</option>
                    <option value="rating">按评分</option>
                    <option value="newest">最新</option>
                    <option value="difficulty">按难度</option>
                  </select>
                  
                  {/* 筛选按钮 */}
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className={`px-4 py-2 rounded-lg transition-colors flex items-center text-sm ${
                      showFilters 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-blue-500 text-white hover:bg-blue-600'
                    }`}
                  >
                    🔧 筛选
                  </button>
                </div>
                
                {/* 高级筛选面板 */}
                <AnimatePresence>
                  {showFilters && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pt-3 border-t border-gray-100"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">难度等级</label>
                          <div className="space-y-1">
                            {['beginner', 'intermediate', 'advanced'].map(difficulty => (
                              <label key={difficulty} className="flex items-center">
                                <input
                                  type="checkbox"
                                  checked={filters.difficulties.includes(difficulty)}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setFilters(prev => ({
                                        ...prev,
                                        difficulties: [...prev.difficulties, difficulty]
                                      }));
                                    } else {
                                      setFilters(prev => ({
                                        ...prev,
                                        difficulties: prev.difficulties.filter(d => d !== difficulty)
                                      }));
                                    }
                                  }}
                                  className="mr-2"
                                />
                                <span className="text-sm">{getDifficultyText(difficulty)}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">环境类型</label>
                          <div className="space-y-1">
                            {['browser', 'local', 'cloud', 'hybrid'].map(env => (
                              <label key={env} className="flex items-center">
                                <input
                                  type="checkbox"
                                  checked={filters.environmentTypes.includes(env)}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setFilters(prev => ({
                                        ...prev,
                                        environmentTypes: [...prev.environmentTypes, env]
                                      }));
                                    } else {
                                      setFilters(prev => ({
                                        ...prev,
                                        environmentTypes: prev.environmentTypes.filter(e => e !== env)
                                      }));
                                    }
                                  }}
                                  className="mr-2"
                                />
                                <span className="text-sm flex items-center">
                                  {getEnvironmentIcon(env)}
                                  <span className="ml-1">
                                    {env === 'browser' ? '在线环境' :
                                     env === 'local' ? '本地环境' :
                                     env === 'cloud' ? '云端环境' : '混合环境'}
                                  </span>
                                </span>
                              </label>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">特色功能</label>
                          <div className="space-y-1">
                            {['认证可用', '导师支持', '团队协作'].map(feature => (
                              <label key={feature} className="flex items-center">
                                <input
                                  type="checkbox"
                                  checked={filters.features.includes(feature)}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setFilters(prev => ({
                                        ...prev,
                                        features: [...prev.features, feature]
                                      }));
                                    } else {
                                      setFilters(prev => ({
                                        ...prev,
                                        features: prev.features.filter(f => f !== feature)
                                      }));
                                    }
                                  }}
                                  className="mr-2"
                                />
                                <span className="text-sm">{feature}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* 热门推荐 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="mr-2">🔥</span>
                热门推荐项目
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.keys(projects).length > 0 ? (
                  Object.values(projects)
                    .filter((p: ThesisProject) => !p.isPremium).slice(0, 2)
                    .concat(Object.values(projects).filter((p: ThesisProject) => p.isPremium).slice(0, 1))
                    .sort((a: ThesisProject, b: ThesisProject) => b.hotness - a.hotness)
                    .map((project: ThesisProject, index: number) => (
                      <ProjectCard key={project.id} project={project} index={index} />
                    ))
                ) : (
                  <div className="col-span-3 text-center text-gray-500 py-8">
                    暂无项目数据
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* 智能推荐Tab */}
        {!loading && !error && activeTab === 'personalized' && userProfile && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                🤖 为 {userProfile?.major} 学生定制的智能推荐
              </h2>
              <p className="text-gray-600 text-lg">
                基于你的专业背景、兴趣爱好和学习偏好，AI为你精选最适合的毕设项目
              </p>
            </div>

            {/* 用户画像展示 */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6">
              <div className="flex items-start">
                <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-full p-3 mr-4">
                  <span className="text-white text-2xl">🎓</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 mb-3">你的学习画像</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <div className="text-sm text-gray-600 mb-1">专业背景</div>
                      <div className="font-medium text-blue-700">{userProfile?.major} · 大{userProfile?.year}学生</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 mb-1">兴趣领域</div>
                      <div className="flex flex-wrap gap-1">
                        {userProfile?.interests?.map((interest, idx) => (
                          <span key={idx} className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 mb-1">学习偏好</div>
                      <div className="font-medium text-purple-700">
                        {userProfile?.preferredLearningStyle === 'hands-on' ? '实践型' :
                         userProfile?.preferredLearningStyle === 'visual' ? '视觉型' : '理论型'} · 
                        {userProfile?.timeAvailable === 'part-time' ? '业余时间' : '全职学习'}
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-3 border-l-4 border-blue-500 mt-4">
                    <p className="text-sm text-blue-700 font-medium">
                      💡 基于你的画像，我们为你推荐了 {getPersonalizedRecommendations().length} 个高匹配度项目
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 个性化推荐项目 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getPersonalizedRecommendations().map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  {/* 推荐标签 */}
                  <div className="absolute -top-2 -right-2 z-10">
                    <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      ⭐ AI推荐
                    </span>
                  </div>
                  <ProjectCard project={project} index={index} showRecommendationScore={true} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* 免费精选Tab */}
        {!loading && activeTab === 'free' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                🆓 免费精选题目
              </h2>
              <p className="text-gray-600 text-lg">
                精心挑选的免费毕设题目，完整源码和详细教程
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.values(projects).length > 0 ? (
                getFilteredProjects(Object.values(projects).filter((p: ThesisProject) => !p.isPremium)).map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <div className="text-gray-400 text-lg">暂无免费项目数据</div>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* 付费精选Tab */}
        {!loading && activeTab === 'premium' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                👑 付费精选题目
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                最新最酷的技术栈，限时特价优惠
              </p>
              
              {/* 限时优惠大横幅 */}
              <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl p-6 max-w-4xl mx-auto text-white shadow-2xl">
                <div className="flex items-center justify-center mb-4">
                  <span className="text-3xl animate-bounce mr-2">🔥</span>
                  <h3 className="text-2xl font-bold">限时特价活动</h3>
                  <span className="text-3xl animate-bounce ml-2">🔥</span>
                </div>
                
                {/* 倒计时 */}
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-4">
                  <div className="text-sm mb-2">活动倒计时</div>
                  <div className="grid grid-cols-4 gap-2 max-w-xs mx-auto">
                    <div className="bg-white text-red-500 rounded-lg p-2 text-center">
                      <div className="font-bold text-lg">02</div>
                      <div className="text-xs">天</div>
                    </div>
                    <div className="bg-white text-red-500 rounded-lg p-2 text-center">
                      <div className="font-bold text-lg">15</div>
                      <div className="text-xs">时</div>
                    </div>
                    <div className="bg-white text-red-500 rounded-lg p-2 text-center">
                      <div className="font-bold text-lg">32</div>
                      <div className="text-xs">分</div>
                    </div>
                    <div className="bg-white text-red-500 rounded-lg p-2 text-center">
                      <div className="font-bold text-lg">45</div>
                      <div className="text-xs">秒</div>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold">¥399-499</div>
                    <div className="text-sm opacity-80 line-through">原价</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-yellow-300">¥9.9</div>
                    <div className="text-sm">限时特价</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-300">省98%</div>
                    <div className="text-sm opacity-80">超值优惠</div>
                  </div>
                </div>
                
                {/* 购买统计 */}
                <div className="mt-4 bg-white/10 rounded-lg p-3">
                  <div className="flex items-center justify-center space-x-6 text-sm">
                    <div className="flex items-center">
                      <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                      <span>已有 2,847 人购买</span>
                    </div>
                    <div className="flex items-center">
                      <span className="w-2 h-2 bg-yellow-400 rounded-full mr-2 animate-pulse"></span>
                      <span>剩余 152 个名额</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* 用户评价 */}
              <div className="bg-white rounded-xl p-6 max-w-4xl mx-auto mt-6">
                <h4 className="text-lg font-bold text-gray-800 mb-4 text-center">🌟 用户真实评价</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center mb-2">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold mr-2">
                        李
                      </div>
                      <div>
                        <div className="font-medium text-gray-800">李同学</div>
                        <div className="text-xs text-gray-500">计算机科学专业</div>
                      </div>
                    </div>
                    <div className="text-yellow-500 text-sm mb-2">⭐⭐⭐⭐⭐</div>
                    <p className="text-sm text-gray-700">"项目质量很高，代码规范，文档详细，老师很满意！"</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center mb-2">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold mr-2">
                        王
                      </div>
                      <div>
                        <div className="font-medium text-gray-800">王同学</div>
                        <div className="text-xs text-gray-500">软件工程专业</div>
                      </div>
                    </div>
                    <div className="text-yellow-500 text-sm mb-2">⭐⭐⭐⭐⭐</div>
                    <p className="text-sm text-gray-700">"9.9元买到这么完整的项目，性价比超高！"</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center mb-2">
                      <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold mr-2">
                        张
                      </div>
                      <div>
                        <div className="font-medium text-gray-800">张同学</div>
                        <div className="text-xs text-gray-500">信息技术专业</div>
                      </div>
                    </div>
                    <div className="text-yellow-500 text-sm mb-2">⭐⭐⭐⭐⭐</div>
                    <p className="text-sm text-gray-700">"技术栈很新，项目有创新点，老师给了优秀评级！"</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.values(projects).length > 0 ? (
                getFilteredProjects(Object.values(projects).filter((p: ThesisProject) => p.isPremium)).map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <div className="text-gray-400 text-lg">暂无付费项目数据</div>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* 毕设指导Tab */}
        {activeTab === 'guidance' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                👨‍🏫 专业毕设指导
              </h2>
              <p className="text-gray-600 text-lg">
                从选题到答辩，全程专业指导
              </p>
            </div>

            {/* 指导流程 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">📋 完整指导流程</h3>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {[
                  { step: '1', title: '选题规划', desc: '专业分析+兴趣匹配', icon: '🎯' },
                  { step: '2', title: '方案设计', desc: '技术路线+实现方案', icon: '📐' },
                  { step: '3', title: '开发指导', desc: '代码实现+问题解决', icon: '💻' },
                  { step: '4', title: '论文写作', desc: '结构优化+内容完善', icon: '📝' },
                  { step: '5', title: '答辩准备', desc: 'PPT制作+演讲训练', icon: '🎤' }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center p-4 rounded-lg bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200"
                  >
                    <div className="text-3xl mb-2">{item.icon}</div>
                    <div className="bg-purple-500 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold">
                      {item.step}
                    </div>
                    <div className="font-semibold text-gray-800 mb-1">{item.title}</div>
                    <div className="text-xs text-gray-600">{item.desc}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* 价格方案 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">💰 指导方案与价格</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    name: '基础指导',
                    price: '299',
                    originalPrice: '599',
                    duration: '1个月',
                    features: ['选题指导', '技术方案', '代码review', '论文框架'],
                    suitable: '适合有一定基础的同学',
                    popular: false
                  },
                  {
                    name: '全程指导',
                    price: '599',
                    originalPrice: '1299',
                    duration: '3个月',
                    features: ['全流程指导', '1对1答疑', '代码实现', '论文写作', '答辩准备'],
                    suitable: '最受欢迎，性价比最高',
                    popular: true
                  },
                  {
                    name: 'VIP定制',
                    price: '999',
                    originalPrice: '2199',
                    duration: '全程',
                    features: ['专属导师', '24h响应', '代码实现', '论文代写', '答辩培训', '查重降重'],
                    suitable: '零基础或时间紧张的同学',
                    popular: false
                  }
                ].map((plan, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative p-6 rounded-xl border-2 transition-all hover:shadow-lg ${
                      plan.popular 
                        ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-blue-50 transform scale-105' 
                        : 'border-gray-200 bg-white hover:border-purple-300'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                          🔥 最受欢迎
                        </span>
                      </div>
                    )}
                    <div className="text-center mb-4">
                      <h4 className="text-xl font-bold text-gray-800 mb-2">{plan.name}</h4>
                      <div className="mb-2">
                        <span className="text-3xl font-bold text-purple-600">¥{plan.price}</span>
                        <span className="text-lg text-gray-400 line-through ml-2">¥{plan.originalPrice}</span>
                      </div>
                      <div className="text-sm text-gray-600">{plan.duration}</div>
                     </div>
                     <div className="space-y-3 mb-6">
                       {plan.features.map((feature, featureIndex) => (
                         <div key={featureIndex} className="flex items-center text-sm">
                           <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3"></span>
                           <span className="text-gray-700">{feature}</span>
                         </div>
                       ))}
                     </div>
                     <div className="text-xs text-gray-600 mb-4 text-center bg-gray-50 p-2 rounded">
                       {plan.suitable}
                     </div>
                     <button className={`w-full py-3 rounded-lg font-medium transition-all ${
                       plan.popular
                         ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transform hover:scale-105'
                         : 'bg-gradient-to-r from-gray-500 to-gray-600 text-white hover:from-gray-600 hover:to-gray-700'
                     }`}>
                       {plan.popular ? '🚀 立即选择' : '📞 咨询详情'}
                     </button>
                   </motion.div>
                 ))}
               </div>
             </div>

             {/* 联系方式 */}
             <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl p-8 text-center">
               <h3 className="text-2xl font-bold text-gray-800 mb-4">
                 🚀 开始你的毕设之旅
               </h3>
               <p className="text-gray-600 mb-6">
                 专业导师1对1指导，让你的毕设脱颖而出
               </p>
               <div className="flex flex-col sm:flex-row gap-4 justify-center">
                 <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-3 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all transform hover:scale-105">
                   💬 立即咨询导师
                 </button>
                 <button className="bg-white text-purple-600 border-2 border-purple-500 px-8 py-3 rounded-lg font-medium hover:bg-purple-50 transition-all">
                   📞 预约免费咨询
                 </button>
               </div>
               <div className="mt-4 text-sm text-gray-600">
                 <span className="mr-4">📱 微信：offergpt-thesis</span>
                 <span className="mr-4">📧 邮箱：thesis@offergpt.com</span>
                 <span>⏰ 工作时间：9:00-21:00</span>
               </div>
             </div>
           </motion.div>
         )}
       </div>

       {/* 付费项目弹窗 */}
       {showPremiumModal && (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
           <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="bg-white rounded-xl p-6 max-w-md w-full"
           >
             <h3 className="text-xl font-bold text-gray-800 mb-4">🔥 限时特价</h3>
             <p className="text-gray-600 mb-6">
               原价 299-499 元的精选项目，现在只需 9.9 元！包含完整源码、详细教程和技术支持。
             </p>
             <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-lg p-4 mb-6">
               <div className="text-red-600 font-semibold mb-2">🎁 限时福利</div>
               <div className="text-sm text-red-700 space-y-1">
                 <div>• 完整项目源码 + 详细文档</div>
                 <div>• 视频教程 + 在线答疑</div>
                 <div>• 免费技术支持 + 部署指导</div>
                 <div>• 赠送相关学习资料包</div>
               </div>
             </div>
             <div className="flex gap-3">
               <button
                 onClick={() => setShowPremiumModal(false)}
                 className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition-colors"
               >
                 取消
               </button>
               <button
                 onClick={() => setShowPremiumModal(false)}
                 className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
               >
                 立即购买 ¥9.9
               </button>
             </div>
           </motion.div>
         </div>
       )}
     </div>
   );
 };

 export default ThesisInspiration;