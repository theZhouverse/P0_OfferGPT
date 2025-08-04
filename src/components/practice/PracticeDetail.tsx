import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';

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
    [major: string]: number;
  };
  projectStatus: 'planning' | 'development' | 'testing' | 'completed';
  estimatedHours: number;
  skillLevel: {
    technical: number;
    creative: number;
    analytical: number;
  };
  // 详情页专用字段
  detailedDescription: string;
  practiceSteps: PracticeStep[];
  codeExamples: CodeExample[];
  resources: Resource[];
  faq: FAQ[];
  reviews: Review[];
  environment?: EnvironmentConfig;
}

interface PracticeStep {
  id: string;
  title: string;
  description: string;
  duration: string;
  tasks: string[];
  resources: string[];
  completed?: boolean;
  type: 'theory' | 'practice' | 'project' | 'assessment';
}

interface CodeExample {
  id: string;
  title: string;
  language: string;
  code: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  runnable?: boolean;
}

interface Resource {
  id: string;
  title: string;
  type: 'document' | 'video' | 'code' | 'dataset' | 'tool' | 'environment';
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

interface EnvironmentConfig {
  id: string;
  name: string;
  type: 'browser' | 'external';
  url?: string;
  embedUrl?: string;
  authRequired: boolean;
  features: string[];
}

const PracticeDetail: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<PracticeProject | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'practice' | 'code' | 'environment' | 'resources' | 'reviews'>('overview');
  const [expandedStep, setExpandedStep] = useState<string | null>(null);
  const [showEnvironment, setShowEnvironment] = useState(false);
  const [userProgress, setUserProgress] = useState<{ [key: string]: boolean }>({});

  // 模拟项目数据
  useEffect(() => {
    const mockProject: PracticeProject = {
      id: projectId || '1',
      title: 'React全栈开发实战训练营',
      type: 'project',
      category: '前端开发',
      difficulty: 'intermediate',
      duration: '6-8周',
      provider: 'OfferGPT',
      description: '从零开始学习React全栈开发，包含前端React、后端Node.js、数据库MongoDB的完整项目实战',
      tags: ['React', 'Node.js', 'MongoDB', 'Express', 'TypeScript'],
      features: [
        '在线编程环境',
        '实时代码预览',
        '导师在线指导',
        '项目作品集',
        '就业推荐'
      ],
      icon: '⚛️',
      participants: 2847,
      rating: 4.8,
      hotness: 92,
      isNew: true,
      isHot: true,
      environmentType: 'browser',
      learningMode: 'guided',
      certification: {
        available: true,
        provider: 'OfferGPT',
        type: 'React全栈开发认证'
      },
      prerequisites: ['HTML/CSS基础', 'JavaScript基础', '编程思维'],
      outcomes: [
        '掌握React核心概念和Hooks',
        '熟练使用Node.js开发后端API',
        '掌握MongoDB数据库操作',
        '具备全栈项目开发能力',
        '获得完整的项目作品'
      ],
      majorRelevance: {
        '计算机科学': 95,
        '软件工程': 90,
        '信息技术': 85,
        '数字媒体': 70
      },
      projectStatus: 'completed',
      estimatedHours: 120,
      skillLevel: {
        technical: 85,
        creative: 60,
        analytical: 70
      },
      detailedDescription: `
        本训练营将带你从React基础开始，逐步掌握现代全栈开发技能。
        课程采用项目驱动的学习方式，你将开发一个完整的社交媒体应用。
        
        课程特色：
        • 真实企业级项目开发流程
        • 在线编程环境，无需本地配置
        • 1对1导师指导，随时答疑
        • 完整的前后端分离架构
        • 现代化的开发工具和最佳实践
      `,
      practiceSteps: [
        {
          id: '1',
          title: 'React基础与环境搭建',
          description: '学习React核心概念，搭建开发环境',
          duration: '1周',
          type: 'theory',
          tasks: [
            '理解React组件化思想',
            '掌握JSX语法',
            '学习Props和State',
            '搭建开发环境'
          ],
          resources: ['React官方文档', '环境搭建视频']
        },
        {
          id: '2',
          title: 'React Hooks深入实践',
          description: '掌握useState、useEffect等核心Hooks',
          duration: '1周',
          type: 'practice',
          tasks: [
            '实现计数器组件',
            '开发Todo列表应用',
            '学习自定义Hooks',
            '状态管理最佳实践'
          ],
          resources: ['Hooks实战代码', '练习题库']
        },
        {
          id: '3',
          title: '路由与状态管理',
          description: '使用React Router和Context API',
          duration: '1周',
          type: 'practice',
          tasks: [
            '配置React Router',
            '实现页面导航',
            '全局状态管理',
            '用户认证流程'
          ],
          resources: ['路由配置示例', '状态管理模板']
        },
        {
          id: '4',
          title: 'Node.js后端开发',
          description: '使用Express框架开发RESTful API',
          duration: '2周',
          type: 'project',
          tasks: [
            '搭建Express服务器',
            '设计API接口',
            '用户认证与授权',
            '数据验证与错误处理'
          ],
          resources: ['Express框架教程', 'API设计规范']
        },
        {
          id: '5',
          title: 'MongoDB数据库集成',
          description: '学习NoSQL数据库操作',
          duration: '1周',
          type: 'practice',
          tasks: [
            'MongoDB基础操作',
            'Mongoose ODM使用',
            '数据模型设计',
            '数据库性能优化'
          ],
          resources: ['MongoDB教程', '数据建模指南']
        },
        {
          id: '6',
          title: '全栈项目整合与部署',
          description: '完成项目开发并部署上线',
          duration: '1-2周',
          type: 'project',
          tasks: [
            '前后端联调',
            '项目测试',
            '性能优化',
            '部署到云服务器'
          ],
          resources: ['部署指南', '性能优化清单']
        }
      ],
      codeExamples: [
        {
          id: '1',
          title: 'React函数组件与Hooks',
          language: 'javascript',
          description: '使用useState和useEffect的React组件示例',
          difficulty: 'medium',
          runnable: true,
          code: `import React, { useState, useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const response = await fetch(\`/api/users/\${userId}\`);
        if (!response.ok) {
          throw new Error('用户不存在');
        }
        const userData = await response.json();
        setUser(userData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchUser();
    }
  }, [userId]);

  if (loading) return <div>加载中...</div>;
  if (error) return <div>错误: {error}</div>;
  if (!user) return <div>用户不存在</div>;

  return (
    <div className="user-profile">
      <img src={user.avatar} alt={user.name} />
      <h2>{user.name}</h2>
      <p>{user.bio}</p>
    </div>
  );
}

export default UserProfile;`
        },
        {
          id: '2',
          title: 'Express API路由',
          language: 'javascript',
          description: 'RESTful API路由设计示例',
          difficulty: 'medium',
          runnable: false,
          code: `const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// 用户注册
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    // 检查用户是否已存在
    const existingUser = await User.findOne({ 
      $or: [{ email }, { username }] 
    });
    
    if (existingUser) {
      return res.status(400).json({ 
        error: '用户名或邮箱已存在' 
      });
    }
    
    // 密码加密
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    // 创建新用户
    const newUser = new User({
      username,
      email,
      password: hashedPassword
    });
    
    await newUser.save();
    
    // 生成JWT token
    const token = jwt.sign(
      { userId: newUser._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    res.status(201).json({
      message: '注册成功',
      token,
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email
      }
    });
  } catch (error) {
    res.status(500).json({ error: '服务器错误' });
  }
});

module.exports = router;`
        }
      ],
      resources: [
        {
          id: '1',
          title: '完整项目源代码',
          type: 'code',
          url: '/downloads/react-fullstack-project.zip',
          description: '包含前后端完整代码、配置文件、部署脚本',
          size: '25.8MB',
          isPremium: false
        },
        {
          id: '2',
          title: '在线编程环境',
          type: 'environment',
          url: '/environment/react-dev',
          description: '预配置的React开发环境，支持热重载和实时预览',
          isPremium: false
        },
        {
          id: '3',
          title: '项目开发全程录屏',
          type: 'video',
          url: '/videos/react-fullstack-course',
          description: '30小时完整开发过程，包含调试和优化技巧',
          isPremium: true
        },
        {
          id: '4',
          title: 'API接口文档',
          type: 'document',
          url: '/docs/api-documentation.pdf',
          description: '详细的API接口说明和使用示例',
          size: '3.2MB',
          isPremium: false
        }
      ],
      faq: [
        {
          id: '1',
          question: '这个训练营适合零基础的同学吗？',
          answer: '建议有HTML/CSS和JavaScript基础。如果是零基础，建议先学习我们的前置课程。',
          category: '基础要求'
        },
        {
          id: '2',
          question: '完成训练营需要多长时间？',
          answer: '根据个人学习进度，一般需要6-8周。每周投入15-20小时学习时间。',
          category: '时间安排'
        },
        {
          id: '3',
          question: '是否提供就业指导？',
          answer: '是的，我们提供简历优化、面试指导和企业内推服务。',
          category: '就业服务'
        }
      ],
      reviews: [
        {
          id: '1',
          userName: '前端小白',
          avatar: '👨‍💻',
          rating: 5,
          comment: '课程内容很实用，项目很有挑战性。导师指导很及时，遇到问题都能快速解决。完成后找到了心仪的前端工作！',
          date: '2024-01-20',
          helpful: 45
        },
        {
          id: '2',
          userName: '转行程序员',
          avatar: '👩‍💻',
          rating: 5,
          comment: '作为转行人员，这个课程给了我很大帮助。从零开始到能独立开发项目，感觉很有成就感。',
          date: '2024-01-18',
          helpful: 32
        },
        {
          id: '3',
          userName: '大三学生',
          avatar: '👨‍🎓',
          rating: 4,
          comment: '项目很贴近实际工作需求，学到了很多在学校学不到的实战技能。唯一建议是希望增加更多的练习题。',
          date: '2024-01-15',
          helpful: 28
        }
      ],
      environment: {
        id: 'react-dev-env',
        name: 'React开发环境',
        type: 'browser',
        embedUrl: '/environment/react-dev/embed',
        authRequired: false,
        features: ['代码编辑器', '实时预览', '调试工具', '包管理器']
      }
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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'course': return '📚';
      case 'project': return '🚀';
      case 'environment': return '💻';
      case 'challenge': return '🏆';
      default: return '📋';
    }
  };

  const getStepTypeColor = (type: string) => {
    switch (type) {
      case 'theory': return 'bg-blue-100 text-blue-800';
      case 'practice': return 'bg-green-100 text-green-800';
      case 'project': return 'bg-purple-100 text-purple-800';
      case 'assessment': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleStartPractice = () => {
    if (!project?.isFree && !project?.currentPrice) {
      // 处理付费逻辑
      console.log('跳转到付费页面');
    } else {
      // 开始练习
      console.log('开始练习:', project?.title);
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
              返回实践空间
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
                    <span className="text-3xl">{project.icon}</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(project.difficulty)}`}>
                      {project.difficulty === 'beginner' ? '初级' : 
                       project.difficulty === 'intermediate' ? '中级' : '高级'}
                    </span>
                    <span className="text-gray-500 text-sm">{project.category}</span>
                    {project.isNew && (
                      <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">
                        🔥 新课程
                      </span>
                    )}
                    {project.isHot && (
                      <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs font-medium">
                        🔥 热门
                      </span>
                    )}
                  </div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{project.title}</h1>
                  <p className="text-gray-600 text-lg">{project.description}</p>
                  <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500">
                    <span>提供方: {project.provider}</span>
                    <span>•</span>
                    <span>{project.participants} 人参与</span>
                    <span>•</span>
                    <span>⭐ {project.rating}</span>
                  </div>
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

              {/* 技能等级 */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600 mb-1">{project.skillLevel.technical}%</div>
                  <div className="text-sm text-gray-600">技术能力</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600 mb-1">{project.skillLevel.creative}%</div>
                  <div className="text-sm text-gray-600">创新能力</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600 mb-1">{project.skillLevel.analytical}%</div>
                  <div className="text-sm text-gray-600">分析能力</div>
                </div>
              </div>
            </div>

            {/* 右侧操作面板 */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-xl p-6 sticky top-4">


                <button
                  onClick={handleStartPractice}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 mb-4"
                >
                  {getTypeIcon(project.type)} 开始{project.type === 'course' ? '学习' : project.type === 'project' ? '项目' : project.type === 'environment' ? '环境' : '挑战'}
                </button>

                {/* 项目特性 */}
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">项目时长</span>
                    <span className="font-medium">{project.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">预计时间</span>
                    <span className="font-medium">{project.estimatedHours}小时</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">学习模式</span>
                    <span className="font-medium">
                      {project.learningMode === 'self-paced' ? '自主学习' :
                       project.learningMode === 'guided' ? '指导学习' : '协作学习'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">环境类型</span>
                    <span className="font-medium">
                      {project.environmentType === 'browser' ? '🌐 浏览器' :
                       project.environmentType === 'external' ? '🔗 外部' : '🔄 混合'}
                    </span>
                  </div>
                  {project.certification?.available && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">认证证书</span>
                      <span className="font-medium text-green-600">✅ 提供</span>
                    </div>
                  )}
                </div>

                {/* 专业相关性 */}
                <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                  <div className="text-sm font-medium text-blue-800 mb-2">专业匹配度</div>
                  <div className="space-y-2">
                    {Object.entries(project.majorRelevance).slice(0, 3).map(([major, relevance]) => (
                      <div key={major} className="flex items-center justify-between">
                        <span className="text-xs text-blue-700">{major}</span>
                        <div className="flex items-center">
                          <div className="w-16 h-2 bg-blue-200 rounded-full mr-2">
                            <div 
                              className="h-full bg-blue-500 rounded-full" 
                              style={{ width: `${relevance}%` }}
                            ></div>
                          </div>
                          <span className="text-xs font-bold text-blue-800">{relevance}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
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
              { id: 'overview', label: '课程概述', icon: '📋' },
              { id: 'practice', label: '实践步骤', icon: '🛤️' },
              { id: 'code', label: '代码示例', icon: '💻' },
              { id: 'environment', label: '练习环境', icon: '🌐' },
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
                <h2 className="text-2xl font-bold text-gray-900 mb-4">课程详情</h2>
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

              {/* 课程特色 */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">课程特色</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {project.features.map((feature, index) => (
                    <div key={index} className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 text-center border border-blue-100">
                      <div className="text-2xl mb-2">✨</div>
                      <div className="text-sm font-medium text-blue-800">{feature}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'practice' && (
            <motion.div
              key="practice"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">实践步骤</h2>
                <div className="space-y-4">
                  {project.practiceSteps.map((step, index) => (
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
                              <div className="flex items-center space-x-2 mb-1">
                                <h3 className="font-semibold text-gray-900">{step.title}</h3>
                                <span className={`px-2 py-1 rounded text-xs font-medium ${getStepTypeColor(step.type)}`}>
                                  {step.type === 'theory' ? '理论' :
                                   step.type === 'practice' ? '实践' :
                                   step.type === 'project' ? '项目' : '评估'}
                                </span>
                              </div>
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
                            {example.runnable && (
                              <button className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium hover:bg-blue-200">
                                ▶️ 运行
                              </button>
                            )}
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

          {activeTab === 'environment' && (
            <motion.div
              key="environment"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">练习环境</h2>
                
                {project.environment ? (
                  <div className="space-y-6">
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-200">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900">{project.environment.name}</h3>
                          <p className="text-gray-600">预配置的开发环境，开箱即用</p>
                        </div>
                        <button
                          onClick={() => setShowEnvironment(!showEnvironment)}
                          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          {showEnvironment ? '关闭环境' : '🚀 启动环境'}
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {project.environment.features.map((feature, index) => (
                          <div key={index} className="bg-white rounded-lg p-3 text-center border border-blue-100">
                            <div className="text-sm font-medium text-blue-800">{feature}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {showEnvironment && project.environment.embedUrl && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 600 }}
                        exit={{ opacity: 0, height: 0 }}
                        className="border border-gray-200 rounded-lg overflow-hidden"
                      >
                        <iframe
                          src={project.environment.embedUrl}
                          className="w-full h-full"
                          title="练习环境"
                        />
                      </motion.div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">🚧</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">环境准备中</h3>
                    <p className="text-gray-600">我们正在为您准备最佳的练习环境</p>
                  </div>
                )}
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
                             resource.type === 'dataset' ? '📊' :
                             resource.type === 'environment' ? '🌐' : '🛠️'}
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
                            if (resource.type === 'environment') {
                              setShowEnvironment(true);
                              setActiveTab('environment');
                            } else {
                              window.open(resource.url, '_blank');
                            }
                          }}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                            resource.isPremium
                              ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                              : resource.type === 'environment'
                              ? 'bg-green-100 text-green-800 hover:bg-green-200'
                              : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                          }`}
                        >
                          {resource.isPremium ? '🔒 会员下载' :
                           resource.type === 'environment' ? '🚀 启动环境' : '📥 免费下载'}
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
                      <div className="text-3xl font-bold text-blue-600 mb-1">{project.rating}</div>
                      <div className="text-sm text-gray-600">综合评分</div>
                      <div className="flex justify-center mt-1">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-4 h-4 ${i < Math.floor(project.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600 mb-1">{project.participants}</div>
                      <div className="text-sm text-gray-600">参与人数</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600 mb-1">{project.hotness}%</div>
                      <div className="text-sm text-gray-600">热度指数</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-orange-600 mb-1">{project.estimatedHours}h</div>
                      <div className="text-sm text-gray-600">平均完成时间</div>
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
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 18H9m-7-4V8a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V16a2 2 0 01-2 2h-1m-6-4h6m-6-4h6m2 5l-3 3m0 0l-3-3m3 3V8a2 2 0 012-2h3.343a1 1 0 01.707.293l2.828 2.828a1 1 0 01.293.707V16a2 2 0 01-2 2H9" />
                          </svg>
                          <span>有用 ({review.helpful})</span>
                        </button>
                        <button className="text-sm text-gray-500 hover:text-gray-700">
                          回复
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 写评价 */}
                <div className="bg-gray-50 rounded-lg p-6 mt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">写下您的评价</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">评分</label>
                      <div className="flex space-x-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            className="text-2xl text-gray-300 hover:text-yellow-400 transition-colors"
                          >
                            ⭐
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">评价内容</label>
                      <textarea
                        rows={4}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="分享您的学习体验和建议..."
                      />
                    </div>
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                      提交评价
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default PracticeDetail;