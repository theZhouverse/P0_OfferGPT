import React, { useState } from 'react';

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

const ThesisInspiration: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showPremiumModal, setShowPremiumModal] = useState(false);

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
    }
  ];

  const categories = [
    { id: 'all', name: '全部', icon: '🎯' },
    { id: 'AI应用', name: 'AI应用', icon: '🤖' },
    { id: 'Web开发', name: 'Web开发', icon: '🌐' },
    { id: '移动开发', name: '移动开发', icon: '📱' },
    { id: '数据科学', name: '数据科学', icon: '📊' },
    { id: 'AI艺术', name: 'AI艺术', icon: '🎨' },
    { id: '区块链', name: '区块链', icon: '⛓️' }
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50">
      {/* 头部横幅 */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 text-white">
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
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">50+</div>
                  <div className="text-sm opacity-80">免费精选题目</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">20+</div>
                  <div className="text-sm opacity-80">最新AI模型</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">300元</div>
                  <div className="text-sm opacity-80">免费云算力</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">1对1</div>
                  <div className="text-sm opacity-80">毕设助手指导</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 分类导航 */}
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="mr-1">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* 免费精选区域 */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                🎁 免费精选题目
              </h2>
              <p className="text-gray-600">精心挑选的优质毕设题目，完全免费使用</p>
            </div>
            <div className="bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-medium">
              ✨ 永久免费
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFreeProjects.map(project => (
              <div key={project.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-2 mb-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(project.difficulty)}`}>
                          {getDifficultyText(project.difficulty)}
                        </span>
                        <span className="text-xs text-gray-500">{project.duration}</span>
                        <div className="flex items-center text-xs text-orange-500">
                          <i className="fas fa-fire mr-1"></i>
                          {project.hotness}%
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-xs">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="text-gray-400 text-xs">+{project.tags.length - 3}</span>
                    )}
                  </div>

                  <div className="space-y-2 mb-4">
                    {project.features.slice(0, 2).map(feature => (
                      <div key={feature} className="flex items-center text-sm text-gray-600">
                        <i className="fas fa-check text-green-500 mr-2"></i>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-2 rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all font-medium">
                    🎯 立即开始
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 付费精选区域 */}
        <section>
          <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-2xl p-8 mb-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                🚀 精选付费题目 - 最新最酷
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                集成最前沿的AI模型和技术，让你的毕设领先同龄人一大步
              </p>
              
              {/* 限时优惠横幅 */}
              <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl p-6 max-w-4xl mx-auto">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <span className="text-2xl">🔥</span>
                  <h3 className="text-xl font-bold">限时特惠 - 仅需9.9元</h3>
                  <span className="text-2xl">🔥</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center justify-center">
                    <i className="fas fa-crown mr-2"></i>
                    精选最新AI模型题目
                  </div>
                  <div className="flex items-center justify-center">
                    <i className="fas fa-cloud mr-2"></i>
                    赠送300元阿里云算力
                  </div>
                  <div className="flex items-center justify-center">
                    <i className="fas fa-user-graduate mr-2"></i>
                    1对1毕设助手指导
                  </div>
                </div>
                <div className="mt-4">
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                    原价299-499元，现在只需9.9元！
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPremiumProjects.map(project => (
              <div key={project.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border-2 border-purple-200">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {project.isNew && (
                          <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-bold animate-pulse">
                            🆕 最新
                          </span>
                        )}
                        <span className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                          💎 精选
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 mb-2">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-2 mb-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(project.difficulty)}`}>
                          {getDifficultyText(project.difficulty)}
                        </span>
                        <span className="text-xs text-gray-500">{project.duration}</span>
                        <div className="flex items-center text-xs text-orange-500">
                          <i className="fas fa-fire mr-1"></i>
                          {project.hotness}%
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="bg-purple-50 text-purple-600 px-2 py-1 rounded text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-2 mb-4">
                    {project.features.map(feature => (
                      <div key={feature} className="flex items-center text-sm text-gray-600">
                        <i className="fas fa-star text-yellow-500 mr-2"></i>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-red-500">¥9.9</span>
                      <span className="text-sm text-gray-400 line-through">¥{project.originalPrice}</span>
                      <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs font-bold">
                        省¥{(project.originalPrice || 0) - 9.9}
                      </span>
                    </div>
                  </div>

                  <button 
                    onClick={() => setShowPremiumModal(true)}
                    className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all font-medium shadow-lg"
                  >
                    🚀 立即解锁 (¥9.9)
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 为什么选择付费版块 */}
        <section className="mt-16">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">为什么选择付费精选？</h2>
              <p className="text-gray-600 text-lg">9.9元换来的不仅是题目，更是领先的技术视野</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  <span className="text-2xl">🤖</span>
                </div>
                <h3 className="font-bold text-lg mb-2">最新AI模型</h3>
                <p className="text-gray-600 text-sm">GPT-4、Stable Diffusion等最前沿模型</p>
              </div>

              <div className="text-center">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  <span className="text-2xl">☁️</span>
                </div>
                <h3 className="font-bold text-lg mb-2">免费云算力</h3>
                <p className="text-gray-600 text-sm">价值300元的阿里云GPU算力支持</p>
              </div>

              <div className="text-center">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  <span className="text-2xl">👨‍🎓</span>
                </div>
                <h3 className="font-bold text-lg mb-2">专属指导</h3>
                <p className="text-gray-600 text-sm">1对1毕设助手全程指导答疑</p>
              </div>

              <div className="text-center">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="font-bold text-lg mb-2">定制化</h3>
                <p className="text-gray-600 text-sm">根据专业和需求个性化定制</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 付费弹窗 */}
      {showPremiumModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="text-center">
              <div className="bg-gradient-to-r from-purple-100 to-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💎</span>
              </div>
              <h3 className="text-xl font-bold mb-2">解锁精选题目</h3>
              <p className="text-gray-600 mb-6">仅需9.9元，获得价值299-499元的完整方案</p>
              
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4 mb-6">
                <div className="space-y-2 text-sm text-gray-700">
                  <div className="flex items-center">
                    <i className="fas fa-check text-green-500 mr-2"></i>
                    完整项目源码和文档
                  </div>
                  <div className="flex items-center">
                    <i className="fas fa-check text-green-500 mr-2"></i>
                    300元阿里云算力券
                  </div>
                  <div className="flex items-center">
                    <i className="fas fa-check text-green-500 mr-2"></i>
                    1对1毕设助手指导
                  </div>
                  <div className="flex items-center">
                    <i className="fas fa-check text-green-500 mr-2"></i>
                    专业定制化服务
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowPremiumModal(false)}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  稍后再说
                </button>
                <button className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all font-medium">
                  立即支付 ¥9.9
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ThesisInspiration;