import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface ThesisProject {
  id: string;
  title: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  tags: string[];
  description: string;
  features: string[];
  isPremium: boolean;
  originalPrice?: number;
  currentPrice?: number;
  hotness: number;
  isNew?: boolean;
}

interface CategoryData {
  id: string;
  name: string;
  icon: string;
  count: number;
  description: string;
}

interface FeatureHighlight {
  icon: string;
  title: string;
  description: string;
  color: string;
}

const ThesisInspiration: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'free' | 'premium' | 'guidance'>('overview');

  // 特色亮点
  const featureHighlights: FeatureHighlight[] = [
    {
      icon: '🆓',
      title: '免费精选题目',
      description: '50+精选毕设题目，涵盖热门技术栈，完全免费开放',
      color: 'green'
    },
    {
      icon: '🤖',
      title: '最新AI模型',
      description: '集成GPT-4、Stable Diffusion等20+最新AI模型',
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
    { id: 'all', name: '全部', icon: '🎯', count: 120, description: '所有精选题目' },
    { id: 'AI应用', name: 'AI应用', icon: '🤖', count: 35, description: '人工智能相关项目' },
    { id: 'Web开发', name: 'Web开发', icon: '🌐', count: 28, description: '前后端开发项目' },
    { id: '移动开发', name: '移动开发', icon: '📱', count: 22, description: '移动端应用开发' },
    { id: '数据科学', name: '数据科学', icon: '📊', count: 18, description: '数据分析与挖掘' },
    { id: 'AI艺术', name: 'AI艺术', icon: '🎨', count: 12, description: 'AI生成艺术项目' },
    { id: '区块链', name: '区块链', icon: '⛓️', count: 8, description: 'Web3.0与区块链' }
  ];

  // 免费精选项目
  const freeProjects: ThesisProject[] = [
    {
      id: 'free-1',
      title: '基于Python的数据可视化分析系统',
      category: '数据科学',
      difficulty: 'beginner',
      duration: '2-3周',
      tags: ['Python', 'Pandas', 'Matplotlib', '数据分析'],
      description: '使用Python构建一个完整的数据分析和可视化系统，适合初学者入门',
      features: ['完整源码', '详细教程', '数据集提供', '在线答疑'],
      isPremium: false,
      hotness: 85
    },
    {
      id: 'free-2',
      title: '微信小程序校园二手交易平台',
      category: '移动开发',
      difficulty: 'intermediate',
      duration: '3-4周',
      tags: ['微信小程序', 'JavaScript', '云开发'],
      description: '完整的校园二手交易平台，包含用户管理、商品发布、交易流程',
      features: ['完整源码', '部署指南', '功能演示', '技术支持'],
      isPremium: false,
      hotness: 92
    },
    {
      id: 'free-3',
      title: '基于Vue.js的个人博客系统',
      category: 'Web开发',
      difficulty: 'beginner',
      duration: '2周',
      tags: ['Vue.js', 'Node.js', 'MongoDB'],
      description: '现代化的个人博客系统，支持文章发布、评论、标签管理',
      features: ['响应式设计', '后台管理', 'SEO优化', '部署教程'],
      isPremium: false,
      hotness: 78
    },
    {
      id: 'free-4',
      title: '基于React的在线学习平台',
      category: 'Web开发',
      difficulty: 'intermediate',
      duration: '4-5周',
      tags: ['React', 'Express', 'MySQL', '在线教育'],
      description: '完整的在线学习平台，包含课程管理、用户系统、支付功能',
      features: ['前后端分离', '权限管理', '视频播放', '进度跟踪'],
      isPremium: false,
      hotness: 88
    },
    {
      id: 'free-5',
      title: '智能聊天机器人系统',
      category: 'AI应用',
      difficulty: 'intermediate',
      duration: '3-4周',
      tags: ['NLP', 'Python', 'TensorFlow', '对话系统'],
      description: '基于深度学习的智能聊天机器人，支持多轮对话和情感分析',
      features: ['预训练模型', '对话管理', '情感识别', '部署指南'],
      isPremium: false,
      hotness: 91
    },
    {
      id: 'free-6',
      title: '区块链投票系统',
      category: '区块链',
      difficulty: 'advanced',
      duration: '5-6周',
      tags: ['Solidity', 'Web3.js', '智能合约', '去中心化'],
      description: '基于以太坊的去中心化投票系统，保证投票的透明性和不可篡改性',
      features: ['智能合约', 'Web3集成', '投票统计', '安全审计'],
      isPremium: false,
      hotness: 76
    }
  ];

  // 付费精选项目（最新最酷）
  const premiumProjects: ThesisProject[] = [
    {
      id: 'premium-1',
      title: '基于GPT-4的智能代码审查助手',
      category: 'AI应用',
      difficulty: 'advanced',
      duration: '4-6周',
      tags: ['GPT-4', 'Python', 'AST', '代码分析'],
      description: '结合最新GPT-4 API，构建智能代码审查系统，自动检测代码问题并提供优化建议',
      features: ['GPT-4 API集成', '多语言支持', '实时分析', '报告生成', '阿里云算力支持'],
      isPremium: true,
      originalPrice: 299,
      currentPrice: 9.9,
      hotness: 98,
      isNew: true
    },
    {
      id: 'premium-2',
      title: 'Stable Diffusion艺术创作平台',
      category: 'AI艺术',
      difficulty: 'advanced',
      duration: '5-7周',
      tags: ['Stable Diffusion', 'PyTorch', 'Web界面', 'GPU加速'],
      description: '基于最新Stable Diffusion模型的艺术创作平台，支持文本生图、图像编辑等功能',
      features: ['最新SD模型', 'LoRA训练', 'Web界面', 'GPU云算力', '商业级部署'],
      isPremium: true,
      originalPrice: 399,
      currentPrice: 9.9,
      hotness: 96,
      isNew: true
    },
    {
      id: 'premium-3',
      title: '基于LangChain的智能文档问答系统',
      category: 'AI应用',
      difficulty: 'advanced',
      duration: '4-5周',
      tags: ['LangChain', 'Vector DB', 'RAG', 'ChatGPT'],
      description: '企业级文档智能问答系统，支持多格式文档解析和智能检索',
      features: ['LangChain框架', '向量数据库', 'RAG架构', '企业部署', '性能优化'],
      isPremium: true,
      originalPrice: 349,
      currentPrice: 9.9,
      hotness: 94,
      isNew: true
    },
    {
      id: 'premium-4',
      title: '区块链NFT交易平台（Web3.0）',
      category: '区块链',
      difficulty: 'advanced',
      duration: '6-8周',
      tags: ['Solidity', 'Web3.js', 'IPFS', 'MetaMask'],
      description: '完整的NFT铸造和交易平台，包含智能合约、前端界面和IPFS存储',
      features: ['智能合约开发', 'Web3集成', 'IPFS存储', '钱包连接', '测试网部署'],
      isPremium: true,
      originalPrice: 499,
      currentPrice: 9.9,
      hotness: 89,
      isNew: true
    },
    {
      id: 'premium-5',
      title: '多模态AI内容生成平台',
      category: 'AI应用',
      difficulty: 'advanced',
      duration: '6-8周',
      tags: ['多模态AI', 'CLIP', 'DALL-E', '内容生成'],
      description: '集成多种AI模型的内容生成平台，支持文本、图像、音频的智能生成',
      features: ['多模态融合', 'API集成', '批量生成', '质量评估', '商业化部署'],
      isPremium: true,
      originalPrice: 449,
      currentPrice: 9.9,
      hotness: 97,
      isNew: true
    },
    {
      id: 'premium-6',
      title: '基于强化学习的游戏AI',
      category: 'AI应用',
      difficulty: 'advanced',
      duration: '7-9周',
      tags: ['强化学习', 'PyTorch', '游戏AI', 'DQN'],
      description: '使用深度强化学习训练游戏AI，支持多种经典游戏环境',
      features: ['DQN算法', '环境搭建', '训练优化', '可视化界面', '性能分析'],
      isPremium: true,
      originalPrice: 399,
      currentPrice: 9.9,
      hotness: 85,
      isNew: true
    }
  ];

  const filteredFreeProjects = selectedCategory === 'all' 
    ? freeProjects 
    : freeProjects.filter(p => p.category === selectedCategory);

  const filteredPremiumProjects = selectedCategory === 'all' 
    ? premiumProjects 
    : premiumProjects.filter(p => p.category === selectedCategory);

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

  const ProjectCard: React.FC<{ project: ThesisProject; index: number }> = ({ project, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-1"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {project.isNew && (
                <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">NEW</span>
              )}
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(project.difficulty)}`}>
                {getDifficultyText(project.difficulty)}
              </span>
              <span className="text-xs text-gray-500">{project.duration}</span>
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
              {project.title}
            </h3>
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
              {project.description}
            </p>
          </div>
          <div className="ml-4 text-right">
            <div className="flex items-center text-orange-500 text-sm mb-1">
              <span className="mr-1">🔥</span>
              <span>{project.hotness}%</span>
            </div>
            {project.isPremium && (
              <div className="text-right">
                <div className="text-xs text-gray-400 line-through">¥{project.originalPrice}</div>
                <div className="text-lg font-bold text-red-500">¥{project.currentPrice}</div>
              </div>
            )}
          </div>
        </div>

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

        <div className="space-y-2 mb-4">
          {project.features.slice(0, 2).map((feature, featureIndex) => (
            <div key={featureIndex} className="flex items-center text-sm text-gray-600">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>
              {feature}
            </div>
          ))}
        </div>

        <button 
          className={`w-full py-2 rounded-lg font-medium transition-all ${
            project.isPremium
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
              : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600'
          }`}
          onClick={() => project.isPremium && setShowPremiumModal(true)}
        >
          {project.isPremium ? '🔥 立即获取' : '📥 免费下载'}
        </button>
      </div>
    </motion.div>
  );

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
              <span className="text-yellow-300 font-semibold">免费体验 + 精选付费，让你的毕设与众不同</span>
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
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                {categoryData.map((category, index) => (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`p-4 rounded-xl text-center cursor-pointer transition-all duration-300 ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg transform scale-105'
                        : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                    }`}
                  >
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
              {filteredFreeProjects.map((project, index) => (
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
                最新最酷的技术栈，限时特价 9.9 元
              </p>
              <div className="bg-gradient-to-r from-red-100 to-pink-100 rounded-xl p-4 max-w-2xl mx-auto">
                <div className="text-red-600 font-bold text-lg">🎉 限时特价活动</div>
                <div className="text-red-500 text-sm">原价 299-499 元，现在只需 9.9 元！</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPremiumProjects.map((project, index) => (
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* 指导服务 */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="mr-2">🎯</span>
                  指导服务内容
                </h3>
                <div className="space-y-4">
                  {[
                    { title: '选题指导', desc: '根据专业和兴趣推荐合适题目' },
                    { title: '技术方案', desc: '制定详细的技术实现方案' },
                    { title: '代码指导', desc: '关键代码实现和问题解决' },
                    { title: '论文写作', desc: '论文结构和写作技巧指导' },
                    { title: '答辩准备', desc: '答辩PPT制作和演讲技巧' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3"></div>
                      <div>
                        <div className="font-medium text-gray-800">{item.title}</div>
                        <div className="text-sm text-gray-600">{item.desc}</div>
                      </div>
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
                    { name: '张教授', title: '计算机科学博士', exp: '10年毕设指导经验' },
                    { name: '李工程师', title: 'AI算法专家', exp: '大厂技术总监' },
                    { name: '王老师', title: 'Web开发专家', exp: '全栈开发经验' }
                  ].map((mentor, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-white font-bold mr-4">
                        {mentor.name[0]}
                      </div>
                      <div>
                        <div className="font-medium text-gray-800">{mentor.name}</div>
                        <div className="text-sm text-gray-600">{mentor.title}</div>
                        <div className="text-xs text-gray-500">{mentor.exp}</div>
                      </div>
                    </div>
                  ))}
                </div>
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
              <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-3 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all">
                💬 立即咨询导师
              </button>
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
                立即购买
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default ThesisInspiration;