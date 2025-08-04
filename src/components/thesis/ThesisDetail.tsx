import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';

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
  resumeValue: number;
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
  // 详情页专用字段
  detailedDescription: string;
  learningPath: LearningStep[];
  codeExamples: CodeExample[];
  resources: Resource[];
  faq: FAQ[];
  reviews: Review[];
}

interface LearningStep {
  id: string;
  title: string;
  description: string;
  duration: string;
  tasks: string[];
  resources: string[];
  completed?: boolean;
}

interface CodeExample {
  id: string;
  title: string;
  language: string;
  code: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

interface Resource {
  id: string;
  title: string;
  type: 'document' | 'video' | 'code' | 'dataset' | 'tool';
  url: string;
  description: string;
  size?: string;
  isPremium: boolean;
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

interface Review {
  id: string;
  userName: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
}

const ThesisDetail: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<ThesisProject | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'learning' | 'code' | 'resources' | 'reviews'>('overview');
  const [expandedStep, setExpandedStep] = useState<string | null>(null);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [userProgress, setUserProgress] = useState<{ [key: string]: boolean }>({});

  // 模拟项目数据
  useEffect(() => {
    const mockProject: ThesisProject = {
      id: projectId || '1',
      title: '基于深度学习的智能推荐系统设计与实现',
      category: '人工智能',
      difficulty: 'intermediate',
      duration: '3-4个月',
      estimatedHours: 200,
      tags: ['Python', 'TensorFlow', 'Flask', 'MySQL', 'Vue.js'],
      description: '构建一个完整的智能推荐系统，包含协同过滤、内容推荐、深度学习模型等多种推荐算法',
      features: [
        '多种推荐算法实现',
        '用户行为分析',
        '实时推荐引擎',
        '可视化管理后台',
        '性能优化方案'
      ],
      isPremium: false,
      hotness: 95,
      isNew: true,
      resumeValue: 9,
      learningMode: 'guided',
      prerequisites: ['Python基础', '机器学习基础', '数据库基础'],
      outcomes: [
        '掌握推荐系统核心算法',
        '具备大数据处理能力',
        '获得完整项目开发经验',
        '提升算法优化技能'
      ],
      environmentType: 'local',
      certificationAvailable: true,
      industryRelevance: ['互联网', '电商', '内容平台'],
      projectStatus: 'completed',
      mentorSupport: true,
      teamSize: 1,
      rating: {
        overall: 4.8,
        difficulty: 4.2,
        quality: 4.9,
        support: 4.7
      },
      completionStats: {
        enrolled: 1247,
        completed: 892,
        avgCompletionTime: '3.2个月'
      },
      detailedDescription: `
        本项目将带你从零开始构建一个完整的智能推荐系统。你将学习到推荐系统的核心算法，
        包括协同过滤、内容推荐、深度学习推荐模型等。项目采用前后端分离架构，
        后端使用Python Flask框架，前端使用Vue.js，数据库采用MySQL。
        
        项目特色：
        • 真实企业级项目架构
        • 完整的开发流程体验
        • 多种推荐算法对比
        • 性能优化实战
        • 可部署的完整系统
      `,
      learningPath: [
        {
          id: '1',
          title: '项目需求分析与架构设计',
          description: '理解推荐系统业务需求，设计系统架构',
          duration: '1周',
          tasks: [
            '分析推荐系统应用场景',
            '设计系统整体架构',
            '确定技术选型',
            '搭建开发环境'
          ],
          resources: ['架构设计文档', '环境搭建指南']
        },
        {
          id: '2',
          title: '数据处理与特征工程',
          description: '处理用户行为数据，构建特征向量',
          duration: '2周',
          tasks: [
            '数据清洗与预处理',
            '用户画像构建',
            '物品特征提取',
            '特征工程优化'
          ],
          resources: ['数据处理脚本', '特征工程教程']
        },
        {
          id: '3',
          title: '推荐算法实现',
          description: '实现多种推荐算法并进行对比',
          duration: '3周',
          tasks: [
            '协同过滤算法实现',
            '内容推荐算法开发',
            '深度学习模型训练',
            '算法效果评估'
          ],
          resources: ['算法实现代码', '模型训练指南']
        },
        {
          id: '4',
          title: '系统开发与集成',
          description: '开发完整的推荐系统应用',
          duration: '3周',
          tasks: [
            '后端API开发',
            '前端界面实现',
            '数据库设计',
            '系统集成测试'
          ],
          resources: ['API文档', '前端组件库']
        },
        {
          id: '5',
          title: '性能优化与部署',
          description: '优化系统性能并完成部署',
          duration: '2周',
          tasks: [
            '算法性能优化',
            '系统性能调优',
            '部署配置',
            '监控告警设置'
          ],
          resources: ['优化指南', '部署文档']
        }
      ],
      codeExamples: [
        {
          id: '1',
          title: '协同过滤算法实现',
          language: 'python',
          description: '基于用户的协同过滤推荐算法',
          difficulty: 'medium',
          code: `import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

class UserBasedCF:
    def __init__(self, n_neighbors=20):
        self.n_neighbors = n_neighbors
        self.user_similarity = None
        
    def fit(self, user_item_matrix):
        # 计算用户相似度矩阵
        self.user_similarity = cosine_similarity(user_item_matrix)
        self.user_item_matrix = user_item_matrix
        
    def predict(self, user_id, item_id):
        # 获取相似用户
        similar_users = self.get_similar_users(user_id)
        
        # 计算预测评分
        numerator = 0
        denominator = 0
        
        for similar_user, similarity in similar_users:
            if self.user_item_matrix[similar_user, item_id] > 0:
                numerator += similarity * self.user_item_matrix[similar_user, item_id]
                denominator += abs(similarity)
                
        return numerator / denominator if denominator > 0 else 0`
        },
        {
          id: '2',
          title: '深度学习推荐模型',
          language: 'python',
          description: '基于神经网络的推荐模型',
          difficulty: 'hard',
          code: `import tensorflow as tf
from tensorflow.keras import layers, Model

class DeepRecommender(Model):
    def __init__(self, num_users, num_items, embedding_dim=64, hidden_dims=[128, 64]):
        super(DeepRecommender, self).__init__()
        
        # 用户和物品嵌入层
        self.user_embedding = layers.Embedding(num_users, embedding_dim)
        self.item_embedding = layers.Embedding(num_items, embedding_dim)
        
        # 深度网络层
        self.hidden_layers = []
        for dim in hidden_dims:
            self.hidden_layers.append(layers.Dense(dim, activation='relu'))
            self.hidden_layers.append(layers.Dropout(0.2))
            
        self.output_layer = layers.Dense(1, activation='sigmoid')
        
    def call(self, inputs):
        user_ids, item_ids = inputs
        
        # 获取嵌入向量
        user_vec = self.user_embedding(user_ids)
        item_vec = self.item_embedding(item_ids)
        
        # 拼接特征
        concat_vec = layers.concatenate([user_vec, item_vec])
        
        # 通过深度网络
        x = concat_vec
        for layer in self.hidden_layers:
            x = layer(x)
            
        return self.output_layer(x)`
        }
      ],
      resources: [
        {
          id: '1',
          title: '项目完整源代码',
          type: 'code',
          url: '/downloads/recommendation-system-code.zip',
          description: '包含前后端完整代码、数据库脚本、配置文件',
          size: '15.2MB',
          isPremium: false
        },
        {
          id: '2',
          title: '数据集与预处理脚本',
          type: 'dataset',
          url: '/downloads/recommendation-dataset.zip',
          description: '电影评分数据集及数据预处理脚本',
          size: '8.7MB',
          isPremium: false
        },
        {
          id: '3',
          title: '项目开发视频教程',
          type: 'video',
          url: '/videos/recommendation-tutorial',
          description: '20小时完整开发过程录屏，包含调试技巧',
          isPremium: true
        },
        {
          id: '4',
          title: '系统部署指南',
          type: 'document',
          url: '/docs/deployment-guide.pdf',
          description: 'Docker部署、云服务器配置详细说明',
          size: '2.1MB',
          isPremium: false
        }
      ],
      faq: [
        {
          id: '1',
          question: '这个项目适合什么基础的同学？',
          answer: '建议有Python基础、了解基本的机器学习概念。如果没有深度学习基础也没关系，项目中会有详细的讲解。',
          category: '基础要求'
        },
        {
          id: '2',
          question: '完成这个项目需要多长时间？',
          answer: '根据个人基础和投入时间不同，一般需要3-4个月。如果是全职开发，可以在6-8周内完成。',
          category: '时间安排'
        },
        {
          id: '3',
          question: '项目中使用的数据集是真实的吗？',
          answer: '是的，我们使用的是MovieLens等公开的真实数据集，确保项目的实用性和可信度。',
          category: '数据相关'
        }
      ],
      reviews: [
        {
          id: '1',
          userName: '张同学',
          avatar: '👨‍🎓',
          rating: 5,
          comment: '非常棒的项目！从零开始学会了推荐系统，代码质量很高，文档也很详细。导师指导很到位，遇到问题都能及时解决。',
          date: '2024-01-15',
          helpful: 23
        },
        {
          id: '2',
          userName: '李小明',
          avatar: '👨‍💻',
          rating: 4,
          comment: '项目内容很丰富，学到了很多实用的技术。唯一的建议是希望能增加更多的算法对比分析。',
          date: '2024-01-10',
          helpful: 18
        },
        {
          id: '3',
          userName: '王小红',
          avatar: '👩‍🎓',
          rating: 5,
          comment: '作为毕业设计非常合适，项目完整度很高，答辩时老师们都很认可。强烈推荐！',
          date: '2024-01-08',
          helpful: 31
        }
      ]
    };
    
    setProject(mockProject);
  }, [projectId]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEnvironmentIcon = (type: string) => {
    switch (type) {
      case 'browser': return '🌐';
      case 'local': return '💻';
      case 'cloud': return '☁️';
      case 'hybrid': return '🔄';
      default: return '💻';
    }
  };

  const handleStartProject = () => {
    if (project?.isPremium) {
      setShowPremiumModal(true);
    } else {
      // 开始免费项目
      console.log('开始项目:', project?.title);
    }
  };

  const toggleStepExpansion = (stepId: string) => {
    setExpandedStep(expandedStep === stepId ? null : stepId);
  };

  const markStepCompleted = (stepId: string) => {
    setUserProgress(prev => ({
      ...prev,
      [stepId]: !prev[stepId]
    }));
  };

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">加载项目详情中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* 头部导航 */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              返回项目列表
            </button>
            
            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-gray-900">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
              <button className="text-gray-600 hover:text-gray-900">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 项目头部信息 */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 左侧主要信息 */}
            <div className="lg:col-span-2">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(project.difficulty)}`}>
                      {project.difficulty === 'beginner' ? '初级' : 
                       project.difficulty === 'intermediate' ? '中级' : '高级'}
                    </span>
                    <span className="text-gray-500 text-sm">{project.category}</span>
                    {project.isNew && (
                      <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">
                        🔥 新项目
                      </span>
                    )}
                  </div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{project.title}</h1>
                  <p className="text-gray-600 text-lg">{project.description}</p>
                </div>
              </div>

              {/* 项目标签 */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* 项目统计 */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{project.rating.overall}</div>
                  <div className="text-sm text-gray-600">综合评分</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{project.completionStats.enrolled}</div>
                  <div className="text-sm text-gray-600">已报名</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{project.completionStats.completed}</div>
                  <div className="text-sm text-gray-600">已完成</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">{project.estimatedHours}h</div>
                  <div className="text-sm text-gray-600">预计时长</div>
                </div>
              </div>
            </div>

            {/* 右侧操作面板 */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-xl p-6 sticky top-4">
                <div className="text-center mb-6">
                  {project.isPremium ? (
                    <div>
                      <div className="text-3xl font-bold text-blue-600 mb-1">
                        ¥{project.currentPrice}
                      </div>
                      {project.originalPrice && (
                        <div className="text-lg text-gray-500 line-through">
                          ¥{project.originalPrice}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-3xl font-bold text-green-600 mb-1">
                      免费
                    </div>
                  )}
                </div>

                <button
                  onClick={handleStartProject}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 mb-4"
                >
                  {project.isPremium ? '🔥 立即获取' : '🚀 立即开始'}
                </button>

                {/* 项目特性 */}
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">项目时长</span>
                    <span className="font-medium">{project.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">学习模式</span>
                    <span className="font-medium">
                      {project.learningMode === 'self-paced' ? '自主学习' :
                       project.learningMode === 'guided' ? '指导学习' : '协作学习'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">运行环境</span>
                    <span className="font-medium flex items-center">
                      {getEnvironmentIcon(project.environmentType)}
                      <span className="ml-1">
                        {project.environmentType === 'browser' ? '浏览器' :
                         project.environmentType === 'local' ? '本地' :
                         project.environmentType === 'cloud' ? '云端' : '混合'}
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">导师支持</span>
                    <span className="font-medium">
                      {project.mentorSupport ? '✅ 支持' : '❌ 不支持'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">认证证书</span>
                    <span className="font-medium">
                      {project.certificationAvailable ? '✅ 提供' : '❌ 不提供'}
                    </span>
                  </div>
                </div>

                {/* 简历价值 */}
                <div className="mt-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-yellow-800">简历价值</span>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(project.resumeValue / 2) ? 'text-yellow-400' : 'text-gray-300'}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <span className="ml-1 text-sm font-bold text-yellow-800">{project.resumeValue}/10</span>
                    </div>
                  </div>
                  <p className="text-xs text-yellow-700">
                    该项目在求职简历中具有很高的价值，能够显著提升面试通过率
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 标签页导航 */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: '项目概述', icon: '📋' },
              { id: 'learning', label: '学习路径', icon: '🛤️' },
              { id: 'code', label: '代码示例', icon: '💻' },
              { id: 'resources', label: '资源下载', icon: '📦' },
              { id: 'reviews', label: '学员评价', icon: '⭐' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* 标签页内容 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* 详细描述 */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">项目详情</h2>
                <div className="prose max-w-none text-gray-600">
                  <p className="whitespace-pre-line">{project.detailedDescription}</p>
                </div>
              </div>

              {/* 学习成果 */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">学习成果</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.outcomes.map((outcome, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-gray-700">{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 前置要求 */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">前置要求</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {project.prerequisites.map((prereq, index) => (
                    <div key={index} className="bg-blue-50 rounded-lg p-4 text-center">
                      <div className="text-2xl mb-2">📚</div>
                      <div className="text-sm font-medium text-blue-800">{prereq}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 行业相关性 */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">行业应用</h2>
                <div className="flex flex-wrap gap-3">
                  {project.industryRelevance.map((industry, index) => (
                    <span
                      key={index}
                      className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium"
                    >
                      {industry}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'learning' && (
            <motion.div
              key="learning"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">学习路径</h2>
                <div className="space-y-4">
                  {project.learningPath.map((step, index) => (
                    <div key={step.id} className="border border-gray-200 rounded-lg overflow-hidden">
                      <div
                        className="p-4 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
                        onClick={() => toggleStepExpansion(step.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                              userProgress[step.id] ? 'bg-green-500' : 'bg-blue-500'
                            }`}>
                              {userProgress[step.id] ? '✓' : index + 1}
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-900">{step.title}</h3>
                              <p className="text-sm text-gray-600">{step.description}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <span className="text-sm text-gray-500">{step.duration}</span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                markStepCompleted(step.id);
                              }}
                              className={`px-3 py-1 rounded-full text-xs font-medium ${
                                userProgress[step.id]
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                              }`}
                            >
                              {userProgress[step.id] ? '已完成' : '标记完成'}
                            </button>
                            <svg
                              className={`w-5 h-5 text-gray-400 transition-transform ${
                                expandedStep === step.id ? 'rotate-180' : ''
                              }`}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      
                      <AnimatePresence>
                        {expandedStep === step.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="border-t border-gray-200"
                          >
                            <div className="p-4 space-y-4">
                              <div>
                                <h4 className="font-medium text-gray-900 mb-2">学习任务</h4>
                                <ul className="space-y-1">
                                  {step.tasks.map((task, taskIndex) => (
                                    <li key={taskIndex} className="flex items-start space-x-2">
                                      <span className="text-blue-500 mt-1">•</span>
                                      <span className="text-gray-700 text-sm">{task}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              
                              <div>
                                <h4 className="font-medium text-gray-900 mb-2">相关资源</h4>
                                <div className="flex flex-wrap gap-2">
                                  {step.resources.map((resource, resourceIndex) => (
                                    <span
                                      key={resourceIndex}
                                      className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs"
                                    >
                                      {resource}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'code' && (
            <motion.div
              key="code"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">代码示例</h2>
                <div className="space-y-6">
                  {project.codeExamples.map((example) => (
                    <div key={example.id} className="border border-gray-200 rounded-lg overflow-hidden">
                      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold text-gray-900">{example.title}</h3>
                            <p className="text-sm text-gray-600 mt-1">{example.description}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              example.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                              example.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {example.difficulty === 'easy' ? '简单' :
                               example.difficulty === 'medium' ? '中等' : '困难'}
                            </span>
                            <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs font-medium">
                              {example.language}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gray-900 text-gray-100 p-4 overflow-x-auto">
                        <pre className="text-sm">
                          <code>{example.code}</code>
                        </pre>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'resources' && (
            <motion.div
              key="resources"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">资源下载</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.resources.map((resource) => (
                    <div key={resource.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="text-2xl">
                            {resource.type === 'code' ? '💻' :
                             resource.type === 'video' ? '🎥' :
                             resource.type === 'document' ? '📄' :
                             resource.type === 'dataset' ? '📊' : '🛠️'}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{resource.title}</h3>
                            <p className="text-sm text-gray-600 mt-1">{resource.description}</p>
                          </div>
                        </div>
                        {resource.isPremium && (
                          <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-medium">
                            会员
                          </span>
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                          {resource.size && `大小: ${resource.size}`}
                        </div>
                        <button
                          onClick={() => {
                            if (resource.isPremium) {
                              setShowPremiumModal(true);
                            } else {
                              window.open(resource.url, '_blank');
                            }
                          }}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                            resource.isPremium
                              ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                              : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                          }`}
                        >
                          {resource.isPremium ? '🔒 会员下载' : '📥 免费下载'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'reviews' && (
            <motion.div
              key="reviews"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">学员评价</h2>
                
                {/* 评分统计 */}
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600 mb-1">{project.rating.overall}</div>
                      <div className="text-sm text-gray-600">综合评分</div>
                      <div className="flex justify-center mt-1">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-4 h-4 ${i < Math.floor(project.rating.overall) ? 'text-yellow-400' : 'text-gray-300'}`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600 mb-1">{project.rating.difficulty}</div>
                      <div className="text-sm text-gray-600">难度适中</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600 mb-1">{project.rating.quality}</div>
                      <div className="text-sm text-gray-600">内容质量</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-orange-600 mb-1">{project.rating.support}</div>
                      <div className="text-sm text-gray-600">导师支持</div>
                    </div>
                  </div>
                </div>

                {/* 评价列表 */}
                <div className="space-y-4">
                  {project.reviews.map((review) => (
                    <div key={review.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="text-2xl">{review.avatar}</div>
                          <div>
                            <div className="font-semibold text-gray-900">{review.userName}</div>
                            <div className="flex items-center space-x-2">
                              <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                  <svg
                                    key={i}
                                    className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                  </svg>
                                ))}
                              </div>
                              <span className="text-sm text-gray-500">{review.date}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-gray-700 mb-3">{review.comment}</p>
                      
                      <div className="flex items-center justify-between">
                        <button className="text-sm text-gray-500 hover:text-gray-700 flex items-center space-x-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                          </svg>
                          <span>有用 ({review.helpful})</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 常见问题 */}
      {activeTab === 'overview' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">常见问题</h2>
            <div className="space-y-4">
              {project.faq.map((faq) => (
                <details key={faq.id} className="border border-gray-200 rounded-lg">
                  <summary className="p-4 cursor-pointer hover:bg-gray-50 font-medium text-gray-900">
                    {faq.question}
                  </summary>
                  <div className="px-4 pb-4 text-gray-600">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 会员弹窗 */}
      <AnimatePresence>
        {showPremiumModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowPremiumModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <div className="text-4xl mb-4">🔒</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">会员专享内容</h3>
                <p className="text-gray-600 mb-6">
                  该资源需要会员权限才能访问。升级会员即可解锁所有高级功能和资源。
                </p>
                
                <div className="space-y-3">
                  <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200">
                    🚀 立即升级会员
                  </button>
                  <button
                    onClick={() => setShowPremiumModal(false)}
                    className="w-full bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                  >
                    稍后再说
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThesisDetail;