import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

// 增强的项目接口
interface ThesisProject {
  id: string;
  title: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  estimatedHours: number;
  tags: string[];
  description: string;
  features: string[];
  isPremium: boolean;
  originalPrice?: number;
  currentPrice?: number;
  hotness: number;
  isNew?: boolean;
  // 新增核心信息元素
  resumeValue: number; // 简历价值评分 1-10
  learningMode: 'self-paced' | 'guided' | 'collaborative';
  prerequisites: string[];
  outcomes: string[];
  environmentType: 'browser' | 'local' | 'cloud' | 'hybrid';
  certificationAvailable: boolean;
  industryRelevance: string[];
  projectStatus: 'planning' | 'development' | 'testing' | 'completed';
  mentorSupport: boolean;
  teamSize: number;
  rating: {
    overall: number;
    difficulty: number;
    quality: number;
    support: number;
  };
  completionStats: {
    enrolled: number;
    completed: number;
    avgCompletionTime: string;
  };
}

// 用户画像接口
interface UserProfile {
  major: string;
  year: number;
  interests: string[];
  level: 'beginner' | 'intermediate' | 'advanced';
  preferredLearningStyle: 'visual' | 'hands-on' | 'theoretical';
  timeAvailable: 'part-time' | 'full-time';
  careerGoals: string[];
}

// 筛选条件接口
interface FilterOptions {
  categories: string[];
  difficulties: string[];
  durations: string[];
  priceRanges: string[];
  environmentTypes: string[];
  features: string[];
}

interface CategoryData {
  id: string;
  name: string;
  icon: string;
  count: number;
  description: string;
  trending: boolean;
}

interface FeatureHighlight {
  icon: string;
  title: string;
  description: string;
  color: string;
}

const ThesisInspiration: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'free' | 'premium' | 'guidance' | 'personalized'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'hotness' | 'rating' | 'newest' | 'difficulty'>('hotness');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    categories: [],
    difficulties: [],
    durations: [],
    priceRanges: [],
    environmentTypes: [],
    features: []
  });

  // 模拟用户画像
  const [userProfile] = useState<UserProfile>({
    major: '计算机科学',
    year: 4,
    interests: ['人工智能', 'Web开发', '数据科学'],
    level: 'intermediate',
    preferredLearningStyle: 'hands-on',
    timeAvailable: 'part-time',
    careerGoals: ['软件工程师', 'AI工程师']
  });

  // 特色亮点
  const featureHighlights: FeatureHighlight[] = [
    {
      icon: '🆓',
      title: '免费精选题目',
      description: '60+精选毕设题目，涵盖热门技术栈，完全免费开放',
      color: 'green'
    },
    {
      icon: '🤖',
      title: '最新AI模型',
      description: '集成GPT-4、Claude、Gemini等30+最新AI模型',
      color: 'blue'
    },
    {
      icon: '☁️',
      title: '云算力支持',
      description: '提供300元免费云算力，支持GPU加速训练',
      color: 'purple'
    },
    {
      icon: '👨‍🏫',
      title: '1对1指导',
      description: '专业毕设助手全程指导，从选题到答辩',
      color: 'orange'
    }
  ];

  // 分类数据
  const categoryData: CategoryData[] = [
    { id: 'all', name: '全部', icon: '🎯', count: 150, description: '所有精选题目', trending: false },
    { id: 'AI应用', name: 'AI应用', icon: '🤖', count: 45, description: '人工智能相关项目', trending: true },
    { id: 'Web开发', name: 'Web开发', icon: '🌐', count: 35, description: '前后端开发项目', trending: true },
    { id: '移动开发', name: '移动开发', icon: '📱', count: 28, description: '移动端应用开发', trending: false },
    { id: '数据科学', name: '数据科学', icon: '📊', count: 22, description: '数据分析与挖掘', trending: true },
    { id: 'AI艺术', name: 'AI艺术', icon: '🎨', count: 15, description: 'AI生成艺术项目', trending: true },
    { id: '区块链', name: '区块链', icon: '⛓️', count: 12, description: 'Web3.0与区块链', trending: false },
    { id: '物联网', name: '物联网', icon: '🌐', count: 8, description: 'IoT智能设备', trending: false }
  ];

  // 免费精选项目（增强版）
  const freeProjects: ThesisProject[] = [
    {
      id: 'free-1',
      title: '基于Python的智能数据可视化分析系统',
      category: '数据科学',
      difficulty: 'beginner',
      duration: '2-3周',
      estimatedHours: 40,
      tags: ['Python', 'Pandas', 'Matplotlib', 'Streamlit', '数据分析'],
      description: '构建完整的数据分析和可视化系统，支持多种数据源和交互式图表',
      features: ['完整源码', '详细教程', '数据集提供', '在线答疑', '部署指南'],
      isPremium: false,
      hotness: 85,
      resumeValue: 7,
      learningMode: 'self-paced',
      prerequisites: ['Python基础', '统计学基础'],
      outcomes: ['数据分析技能', '可视化能力', '项目部署经验'],
      environmentType: 'browser',
      certificationAvailable: true,
      industryRelevance: ['数据分析师', '业务分析师', '产品经理'],
      projectStatus: 'completed',
      mentorSupport: true,
      teamSize: 1,
      rating: {
        overall: 4.6,
        difficulty: 3.2,
        quality: 4.8,
        support: 4.5
      },
      completionStats: {
        enrolled: 1247,
        completed: 892,
        avgCompletionTime: '18天'
      }
    },
    {
      id: 'free-2',
      title: '微信小程序校园智能服务平台',
      category: '移动开发',
      difficulty: 'intermediate',
      duration: '3-4周',
      estimatedHours: 60,
      tags: ['微信小程序', 'JavaScript', '云开发', 'AI识别'],
      description: '集成AI功能的校园服务平台，包含二手交易、失物招领、学习互助等模块',
      features: ['完整源码', '部署指南', '功能演示', '技术支持', 'AI集成'],
      isPremium: false,
      hotness: 92,
      resumeValue: 8,
      learningMode: 'guided',
      prerequisites: ['JavaScript基础', '小程序开发基础'],
      outcomes: ['小程序开发', 'AI集成能力', '云服务使用'],
      environmentType: 'local',
      certificationAvailable: true,
      industryRelevance: ['前端工程师', '小程序开发', '产品经理'],
      projectStatus: 'completed',
      mentorSupport: true,
      teamSize: 2,
      rating: {
        overall: 4.7,
        difficulty: 4.0,
        quality: 4.8,
        support: 4.6
      },
      completionStats: {
        enrolled: 856,
        completed: 634,
        avgCompletionTime: '25天'
      }
    },
    {
      id: 'free-3',
      title: '基于Vue.js的现代化博客管理系统',
      category: 'Web开发',
      difficulty: 'beginner',
      duration: '2-3周',
      estimatedHours: 45,
      tags: ['Vue.js', 'Node.js', 'MongoDB', 'Element Plus'],
      description: '现代化的博客系统，支持Markdown编辑、标签管理、评论系统和SEO优化',
      features: ['响应式设计', '后台管理', 'SEO优化', '部署教程', 'PWA支持'],
      isPremium: false,
      hotness: 78,
      resumeValue: 6,
      learningMode: 'self-paced',
      prerequisites: ['HTML/CSS', 'JavaScript基础', 'Vue.js基础'],
      outcomes: ['全栈开发', 'SEO优化', '项目部署'],
      environmentType: 'hybrid',
      certificationAvailable: false,
      industryRelevance: ['前端工程师', '全栈工程师', 'Web开发'],
      projectStatus: 'completed',
      mentorSupport: false,
      teamSize: 1,
      rating: {
        overall: 4.4,
        difficulty: 3.0,
        quality: 4.5,
        support: 4.0
      },
      completionStats: {
        enrolled: 1156,
        completed: 923,
        avgCompletionTime: '16天'
      }
    }
  ];

  // 付费精选项目（增强版）
  const premiumProjects: ThesisProject[] = [
    {
      id: 'premium-1',
      title: '基于GPT-4的智能代码审查与优化助手',
      category: 'AI应用',
      difficulty: 'advanced',
      duration: '4-6周',
      estimatedHours: 80,
      tags: ['GPT-4', 'Python', 'AST', '代码分析', 'DevOps'],
      description: '企业级代码审查系统，集成最新GPT-4 API，支持多语言代码分析和智能优化建议',
      features: ['GPT-4 API集成', '多语言支持', '实时分析', '报告生成', '阿里云算力支持', 'CI/CD集成'],
      isPremium: true,
      originalPrice: 399,
      currentPrice: 19.9,
      hotness: 98,
      isNew: true,
      resumeValue: 10,
      learningMode: 'guided',
      prerequisites: ['Python高级', '软件工程', 'API开发'],
      outcomes: ['AI应用开发', '代码质量管理', '企业级项目经验'],
      environmentType: 'cloud',
      certificationAvailable: true,
      industryRelevance: ['AI工程师', '软件架构师', 'DevOps工程师'],
      projectStatus: 'development',
      mentorSupport: true,
      teamSize: 3,
      rating: {
        overall: 4.9,
        difficulty: 4.8,
        quality: 5.0,
        support: 4.9
      },
      completionStats: {
        enrolled: 234,
        completed: 156,
        avgCompletionTime: '42天'
      }
    },
    {
      id: 'premium-2',
      title: 'Stable Diffusion + ControlNet艺术创作平台',
      category: 'AI艺术',
      difficulty: 'advanced',
      duration: '5-7周',
      estimatedHours: 100,
      tags: ['Stable Diffusion', 'ControlNet', 'PyTorch', 'Web界面', 'GPU加速'],
      description: '基于最新Stable Diffusion和ControlNet的专业艺术创作平台，支持精确控制的图像生成',
      features: ['最新SD模型', 'ControlNet集成', 'LoRA训练', 'Web界面', 'GPU云算力', '商业级部署'],
      isPremium: true,
      originalPrice: 499,
      currentPrice: 29.9,
      hotness: 96,
      isNew: true,
      resumeValue: 9,
      learningMode: 'collaborative',
      prerequisites: ['Python深度学习', 'PyTorch', '计算机视觉'],
      outcomes: ['AI艺术生成', '深度学习应用', '商业化部署'],
      environmentType: 'cloud',
      certificationAvailable: true,
      industryRelevance: ['AI工程师', '计算机视觉', '创意技术'],
      projectStatus: 'development',
      mentorSupport: true,
      teamSize: 4,
      rating: {
        overall: 4.8,
        difficulty: 4.9,
        quality: 4.9,
        support: 4.7
      },
      completionStats: {
        enrolled: 189,
        completed: 98,
        avgCompletionTime: '52天'
      }
    }
  ];

  // 个性化推荐算法
  const getPersonalizedRecommendations = () => {
    const allProjects = [...freeProjects, ...premiumProjects];
    
    return allProjects
      .map(project => {
        let score = 0;
        
        // 基于专业匹配
        if (userProfile.major === '计算机科学') {
          if (project.category === 'AI应用') score += 30;
          if (project.category === 'Web开发') score += 25;
          if (project.category === '数据科学') score += 20;
        }
        
        // 基于兴趣匹配
        userProfile.interests.forEach(interest => {
          if (project.tags.some(tag => tag.includes(interest))) {
            score += 15;
          }
        });
        
        // 基于难度匹配
        if (project.difficulty === userProfile.level) {
          score += 20;
        }
        
        // 基于简历价值
        score += project.resumeValue * 2;
        
        // 基于学习方式偏好 - 根据用户偏好调整分数
        if (userProfile.preferredLearningStyle === 'hands-on') {
          score += 5; // 实践型学习者偏好
        }
        
        return { ...project, recommendationScore: score };
      })
      .sort((a, b) => (b as any).recommendationScore - (a as any).recommendationScore)
      .slice(0, 6);
  };

  // 筛选和排序逻辑
  const getFilteredProjects = (projects: ThesisProject[]) => {
    let filtered = projects;
    
    // 分类筛选
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }
    
    // 搜索筛选
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    // 高级筛选
    if (filters.difficulties.length > 0) {
      filtered = filtered.filter(p => filters.difficulties.includes(p.difficulty));
    }
    
    // 排序
    switch (sortBy) {
      case 'hotness':
        return filtered.sort((a, b) => b.hotness - a.hotness);
      case 'rating':
        return filtered.sort((a, b) => b.rating.overall - a.rating.overall);
      case 'newest':
        return filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      case 'difficulty':
        const difficultyOrder = { 'beginner': 1, 'intermediate': 2, 'advanced': 3 };
        return filtered.sort((a, b) => difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]);
      default:
        return filtered;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-600 border-green-200';
      case 'intermediate': return 'bg-yellow-100 text-yellow-600 border-yellow-200';
      case 'advanced': return 'bg-red-100 text-red-600 border-red-200';
      default: return 'bg-gray-100 text-gray-600 border-gray-200';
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
      case 'local': return '💻';
      case 'cloud': return '☁️';
      case 'hybrid': return '🔄';
      default: return '⚙️';
    }
  };

  const getLearningModeText = (mode: string) => {
    switch (mode) {
      case 'self-paced': return '自主学习';
      case 'guided': return '引导式';
      case 'collaborative': return '协作式';
      default: return '未知';
    }
  };

  // 增强的项目卡片组件
  const ProjectCard: React.FC<{ project: ThesisProject; index: number; showRecommendationScore?: boolean }> = ({ 
    project, 
    index, 
    showRecommendationScore = false 
  }) => {
    const [showDetails, setShowDetails] = useState(false);
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-1 border border-gray-100"
        onClick={() => navigate(`/thesis/detail/${project.id}`)}
      >
        <div className="p-6">
          {/* 头部信息 */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                {project.isNew && (
                  <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold animate-pulse">NEW</span>
                )}
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(project.difficulty)}`}>
                  {getDifficultyText(project.difficulty)}
                </span>
                <span className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded">
                  {project.duration}
                </span>
                <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded flex items-center">
                  {getEnvironmentIcon(project.environmentType)}
                  {project.environmentType === 'browser' ? '在线' : project.environmentType === 'cloud' ? '云端' : '本地'}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2 hover:text-blue-600 transition-colors">
                {project.title}
              </h3>
              
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                {project.description}
              </p>
            </div>
            
            <div className="ml-4 text-right">
              {/* 热度和评分 */}
              <div className="flex items-center text-orange-500 text-sm mb-1">
                <span className="mr-1">🔥</span>
                <span>{project.hotness}%</span>
              </div>
              
              <div className="flex items-center text-yellow-500 text-sm mb-2">
                <span className="mr-1">⭐</span>
                <span>{project.rating.overall.toFixed(1)}</span>
              </div>
              
              {/* 简历价值评分 */}
              <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-2 mb-2">
                <div className="text-xs text-purple-600 font-medium">简历价值</div>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`text-xs ${
                      i < Math.floor(project.resumeValue / 2) ? 'text-purple-500' : 'text-gray-300'
                    }`}>
                      ⭐
                    </span>
                  ))}
                  <span className="text-xs text-purple-600 ml-1">{project.resumeValue}/10</span>
                </div>
              </div>
              
              {/* 价格信息 */}
              {project.isPremium && (
                <div className="text-right">
                  <div className="text-xs text-gray-400 line-through">¥{project.originalPrice}</div>
                  <div className="text-lg font-bold text-red-500">¥{project.currentPrice}</div>
                </div>
              )}
              
              {showRecommendationScore && (
                <div className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs font-medium mt-2">
                  匹配度: {Math.round((project as any).recommendationScore)}%
                </div>
              )}
            </div>
          </div>

          {/* 技术标签 */}
          <div className="flex flex-wrap gap-1 mb-4">
            {project.tags.slice(0, 4).map((tag, tagIndex) => (
              <span key={tagIndex} className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-xs hover:bg-blue-100 transition-colors">
                {tag}
              </span>
            ))}
            {project.tags.length > 4 && (
              <span className="text-xs text-gray-400 px-2 py-1">+{project.tags.length - 4}</span>
            )}
          </div>

          {/* 项目特色 */}
          <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
            <div className="flex items-center text-gray-600">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>
              {getLearningModeText(project.learningMode)}
            </div>
            <div className="flex items-center text-gray-600">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
              {project.teamSize}人团队
            </div>
            <div className="flex items-center text-gray-600">
              <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
              {project.estimatedHours}小时
            </div>
            <div className="flex items-center text-gray-600">
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></span>
              {project.completionStats.completed}人完成
            </div>
          </div>

          {/* 前置要求 */}
          {project.prerequisites.length > 0 && (
            <div className="mb-4">
              <div className="text-xs text-gray-500 mb-1">前置要求:</div>
              <div className="flex flex-wrap gap-1">
                {project.prerequisites.slice(0, 2).map((req, reqIndex) => (
                  <span key={reqIndex} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                    {req}
                  </span>
                ))}
                {project.prerequisites.length > 2 && (
                  <span className="text-xs text-gray-400">+{project.prerequisites.length - 2}</span>
                )}
              </div>
            </div>
          )}

          {/* 认证和支持标识 */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              {project.certificationAvailable && (
                <span className="bg-yellow-100 text-yellow-600 px-2 py-1 rounded text-xs flex items-center">
                  🏆 认证
                </span>
              )}
              {project.mentorSupport && (
                <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs flex items-center">
                  👨‍🏫 导师
                </span>
              )}
            </div>
            
            <div className="text-xs text-gray-500">
              平均完成: {project.completionStats.avgCompletionTime}
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="flex gap-2">
            <button 
              className={`flex-1 py-2 rounded-lg font-medium transition-all text-sm ${
                project.isPremium
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
                  : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600'
              }`}
              onClick={(e) => {
                e.stopPropagation();
                if (project.isPremium) {
                  setShowPremiumModal(true);
                } else {
                  navigate(`/thesis/detail/${project.id}`);
                }
              }}
            >
              {project.isPremium ? '🔥 立即获取' : '🚀 立即开始'}
            </button>
            
            <button 
              className="px-3 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors text-sm"
              onClick={(e) => {
                e.stopPropagation();
                setShowDetails(!showDetails);
              }}
            >
              详情
            </button>
          </div>

          {/* 详细信息展开 */}
          <AnimatePresence>
            {showDetails && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 pt-4 border-t border-gray-100"
              >
                <div className="space-y-3 text-sm">
                  <div>
                    <div className="font-medium text-gray-700 mb-1">学习成果:</div>
                    <div className="space-y-1">
                      {project.outcomes.map((outcome, idx) => (
                        <div key={idx} className="flex items-center text-gray-600">
                          <span className="w-1 h-1 bg-green-500 rounded-full mr-2"></span>
                          {outcome}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <div className="font-medium text-gray-700 mb-1">适合岗位:</div>
                    <div className="flex flex-wrap gap-1">
                      {project.industryRelevance.map((role, idx) => (
                        <span key={idx} className="bg-indigo-50 text-indigo-600 px-2 py-1 rounded text-xs">
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div>
                      <div className="text-xs text-gray-500">完成率</div>
                      <div className="text-lg font-bold text-green-600">
                        {Math.round((project.completionStats.completed / project.completionStats.enrolled) * 100)}%
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">项目状态</div>
                      <div className={`text-sm font-medium ${
                        project.projectStatus === 'completed' ? 'text-green-600' :
                        project.projectStatus === 'development' ? 'text-blue-600' :
                        project.projectStatus === 'testing' ? 'text-yellow-600' : 'text-gray-600'
                      }`}>
                        {project.projectStatus === 'completed' ? '已完成' :
                         project.projectStatus === 'development' ? '开发中' :
                         project.projectStatus === 'testing' ? '测试中' : '规划中'}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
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
        className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 text-white"
      >
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              💡 毕设灵感 - 定制你的完美题目
            </h1>
            <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
              从海量实践中精选最有价值的题材，为你量身定制毕业设计<br />
              <span className="text-yellow-300 font-semibold">智能推荐 + 全程指导，让你的毕设与众不同</span>
            </p>
            
            {/* 核心价值展示 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {featureHighlights.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-3xl font-bold text-yellow-300 mb-1">{feature.icon}</div>
                    <div className="text-sm opacity-80 font-medium">{feature.title}</div>
                    <div className="text-xs opacity-70 mt-1">{feature.description}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* 搜索和筛选栏 */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* 搜索框 */}
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="搜索项目标题、描述或技术标签..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <span className="absolute right-3 top-2.5 text-gray-400">🔍</span>
            </div>
            
            {/* 排序选择 */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="hotness">按热度排序</option>
              <option value="rating">按评分排序</option>
              <option value="newest">按最新排序</option>
              <option value="difficulty">按难度排序</option>
            </select>
            
            {/* 筛选按钮 */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center"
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
                className="mt-4 pt-4 border-t border-gray-200"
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

        {/* Tab导航 */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-md">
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

        {/* 项目总览Tab */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* 分类导航 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">🗂️ 项目分类导航</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
                {categoryData.map((category, index) => (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`p-4 rounded-xl text-center cursor-pointer transition-all duration-300 relative ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg transform scale-105'
                        : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    {category.trending && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    )}
                    <div className="text-2xl mb-2">{category.icon}</div>
                    <div className="font-medium text-sm">{category.name}</div>
                    <div className="text-xs opacity-70 mt-1">{category.count}个项目</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* 热门推荐 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="mr-2">🔥</span>
                热门推荐项目
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...freeProjects.slice(0, 2), ...premiumProjects.slice(0, 1)]
                  .sort((a, b) => b.hotness - a.hotness)
                  .map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                  ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* 智能推荐Tab */}
        {activeTab === 'personalized' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                🤖 为 {userProfile.major} 学生定制的智能推荐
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
                      <div className="font-medium text-blue-700">{userProfile.major} · 大{userProfile.year}学生</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 mb-1">兴趣领域</div>
                      <div className="flex flex-wrap gap-1">
                        {userProfile.interests.map((interest, idx) => (
                          <span key={idx} className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 mb-1">学习偏好</div>
                      <div className="font-medium text-purple-700">
                        {userProfile.preferredLearningStyle === 'hands-on' ? '实践型' :
                         userProfile.preferredLearningStyle === 'visual' ? '视觉型' : '理论型'} · 
                        {userProfile.timeAvailable === 'part-time' ? '业余时间' : '全职学习'}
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

            {/* 推荐说明 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <span className="mr-2">🧠</span>
                推荐算法说明
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">匹配因素</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                      专业相关性 (30%)
                    </div>
                    <div className="flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      兴趣匹配度 (25%)
                    </div>
                    <div className="flex items-center">
                      <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                      难度适配性 (20%)
                    </div>
                    <div className="flex items-center">
                      <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                      简历价值 (15%)
                    </div>
                    <div className="flex items-center">
                      <span className="w-2 h-2 bg-pink-500 rounded-full mr-2"></span>
                      学习方式 (10%)
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">优化建议</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-start">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2 mt-1.5"></span>
                      <span>完善个人兴趣标签可提高推荐精度</span>
                    </div>
                    <div className="flex items-start">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 mt-1.5"></span>
                      <span>参与项目评价帮助算法学习你的偏好</span>
                    </div>
                    <div className="flex items-start">
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2 mt-1.5"></span>
                      <span>定期更新学习进度和技能水平</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 免费精选Tab */}
        {activeTab === 'free' && (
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
              {getFilteredProjects(freeProjects).map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </motion.div>
        )}

        {/* 付费精选Tab */}
        {activeTab === 'premium' && (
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
              <div className="bg-gradient-to-r from-red-100 to-pink-100 rounded-xl p-4 max-w-2xl mx-auto">
                <div className="text-red-600 font-bold text-lg">🎉 限时特价活动</div>
                <div className="text-red-500 text-sm">原价 399-499 元，现在只需 19.9-29.9 元！</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getFilteredProjects(premiumProjects).map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* 指导服务 */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="mr-2">🎯</span>
                  指导服务内容
                </h3>
                <div className="space-y-4">
                  {[
                    { title: '选题指导', desc: '根据专业和兴趣推荐合适题目', time: '1-2天' },
                    { title: '技术方案', desc: '制定详细的技术实现方案', time: '3-5天' },
                    { title: '代码指导', desc: '关键代码实现和问题解决', time: '持续支持' },
                    { title: '论文写作', desc: '论文结构和写作技巧指导', time: '1-2周' },
                    { title: '答辩准备', desc: '答辩PPT制作和演讲技巧', time: '3-5天' },
                    { title: '查重降重', desc: '论文查重检测和降重指导', time: '2-3天' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                      <div className="flex items-start">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3"></div>
                        <div>
                          <div className="font-medium text-gray-800">{item.title}</div>
                          <div className="text-sm text-gray-600">{item.desc}</div>
                        </div>
                      </div>
                      <div className="text-xs text-purple-600 bg-purple-100 px-2 py-1 rounded">{item.time}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 导师团队 */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="mr-2">👥</span>
                  导师团队
                </h3>
                <div className="space-y-4">
                  {[
                    { 
                      name: '张教授', 
                      title: '计算机科学博士', 
                      exp: '10年毕设指导经验',
                      specialty: 'AI/机器学习',
                      rating: 4.9,
                      students: 156
                    },
                    { 
                      name: '李工程师', 
                      title: 'AI算法专家', 
                      exp: '大厂技术总监',
                      specialty: 'Web开发/后端',
                      rating: 4.8,
                      students: 132
                    },
                    { 
                      name: '王老师', 
                      title: 'Web开发专家', 
                      exp: '全栈开发经验',
                      specialty: '前端/移动开发',
                      rating: 4.7,
                      students: 98
                    }
                  ].map((mentor, index) => (
                    <div key={index} className="p-4 rounded-lg border border-gray-200 hover:border-purple-300 transition-colors">
                      <div className="flex items-start">
                        <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-white font-bold mr-4">
                          {mentor.name[0]}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <div className="font-medium text-gray-800">{mentor.name}</div>
                            <div className="flex items-center text-yellow-500 text-sm">
                              <span className="mr-1">⭐</span>
                              <span>{mentor.rating}</span>
                            </div>
                          </div>
                          <div className="text-sm text-gray-600 mb-1">{mentor.title}</div>
                          <div className="text-xs text-gray-500 mb-2">{mentor.exp}</div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">{mentor.specialty}</span>
                            <span className="text-xs text-gray-500">已指导 {mentor.students} 名学生</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 成功案例 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="mr-2">🏆</span>
                成功案例展示
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    student: '李同学',
                    major: '计算机科学',
                    project: '基于深度学习的图像识别系统',
                    result: '优秀毕业设计',
                    score: '95分',
                    highlight: '获得校级优秀毕设奖'
                  },
                  {
                    student: '王同学',
                    major: 'Web开发',
                    project: '智能学习管理平台',
                    result: '良好',
                    score: '88分',
                    highlight: '项目被学校采用'
                  },
                  {
                    student: '张同学',
                    major: '数据科学',
                    project: '电商数据分析与预测系统',
                    result: '优秀',
                    score: '92分',
                    highlight: '获得企业实习offer'
                  }
                ].map((case_item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 rounded-lg bg-gradient-to-br from-green-50 to-blue-50 border border-green-200"
                  >
                    <div className="text-center mb-3">
                      <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-2">
                        {case_item.student[0]}
                      </div>
                      <div className="font-semibold text-gray-800">{case_item.student}</div>
                      <div className="text-sm text-gray-600">{case_item.major}</div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="text-gray-700">
                        <span className="font-medium">项目：</span>{case_item.project}
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-600 font-medium">{case_item.result}</span>
                        <span className="text-blue-600 font-bold">{case_item.score}</span>
                      </div>
                      <div className="text-xs text-orange-600 bg-orange-100 px-2 py-1 rounded text-center">
                        🎉 {case_item.highlight}
                      </div>
                    </div>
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