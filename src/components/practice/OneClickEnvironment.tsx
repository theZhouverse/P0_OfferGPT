import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

interface Environment {
  id: string;
  name: string;
  description: string;
  category: string;
  targetMajors: string[];
  features: string[];
  icon: string;
  color: string;
  difficulty: number;
  setupTime: string;
  tools: string[];
  demoUrl?: string;
}

interface EnvironmentStatus {
  id: string;
  status: 'idle' | 'starting' | 'ready' | 'error';
  progress: number;
  url?: string;
}

const OneClickEnvironment: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedEnv, setSelectedEnv] = useState<Environment | null>(null);
  const [envStatuses, setEnvStatuses] = useState<Record<string, EnvironmentStatus>>({});
  const [activeCategory, setActiveCategory] = useState('all');

  const environments: Environment[] = [
    {
      id: 'ai-writing',
      name: 'AI写作创意工作室',
      description: '体验多种AI写作工具，包括风格模仿、创意生成、文本优化等功能',
      category: '文学创作',
      targetMajors: ['中文系', '新闻系', '文学院', '外语系'],
      features: ['多风格写作', '创意生成', '文本润色', '语法检查', '风格分析'],
      icon: '✍️',
      color: 'purple',
      difficulty: 1,
      setupTime: '30秒',
      tools: ['GPT写作助手', '风格模仿器', '创意生成器', '文本分析器']
    },
    {
      id: 'data-analysis',
      name: '数据分析实验室',
      description: '零代码数据分析平台，支持数据可视化、统计分析、机器学习',
      category: '数据科学',
      targetMajors: ['数学系', '统计学', '经济学', '管理学'],
      features: ['数据导入', '可视化图表', '统计分析', '预测模型', '报告生成'],
      icon: '📊',
      color: 'blue',
      difficulty: 2,
      setupTime: '45秒',
      tools: ['Jupyter Notebook', 'Pandas', 'Matplotlib', 'Scikit-learn']
    },
    {
      id: 'ai-design',
      name: 'AI创意设计室',
      description: '集成多种AI设计工具，包括图像生成、logo设计、海报制作等',
      category: '设计创意',
      targetMajors: ['美术学院', '设计系', '广告学', '视觉传达'],
      features: ['AI绘画', 'Logo生成', '海报设计', '色彩搭配', '风格转换'],
      icon: '🎨',
      color: 'pink',
      difficulty: 1,
      setupTime: '20秒',
      tools: ['Stable Diffusion', 'DALL-E', 'Midjourney', 'Canva AI']
    },
    {
      id: 'business-analysis',
      name: '商业分析平台',
      description: '商业案例分析、市场研究、财务建模等商科实践工具',
      category: '商业分析',
      targetMajors: ['商学院', '经济学', '市场营销', '财务管理'],
      features: ['案例分析', '市场调研', '财务建模', '竞品分析', '商业计划'],
      icon: '💼',
      color: 'green',
      difficulty: 3,
      setupTime: '60秒',
      tools: ['Excel高级功能', 'Power BI', 'Tableau', 'Python财务库']
    },
    {
      id: 'blog-system',
      name: '个人博客搭建平台',
      description: '一键部署个人博客网站，支持多种主题和插件',
      category: '网站开发',
      targetMajors: ['计算机系', '软件工程', '信息管理', '数字媒体'],
      features: ['主题选择', '内容管理', '插件扩展', 'SEO优化', '数据统计'],
      icon: '📝',
      color: 'indigo',
      difficulty: 2,
      setupTime: '90秒',
      tools: ['WordPress', 'Hugo', 'Jekyll', 'Hexo']
    },
    {
      id: 'cloud-storage',
      name: '智能云盘系统',
      description: '体验云存储、文件管理、协作办公等云计算应用',
      category: '云计算',
      targetMajors: ['计算机系', '信息系统', '电子工程', '通信工程'],
      features: ['文件存储', '在线编辑', '团队协作', '版本控制', '安全加密'],
      icon: '☁️',
      color: 'cyan',
      difficulty: 2,
      setupTime: '75秒',
      tools: ['NextCloud', 'OnlyOffice', 'Git', 'Docker']
    },
    {
      id: 'math-modeling',
      name: '数学建模工作站',
      description: '数学建模竞赛题目练习，包含算法实现和结果可视化',
      category: '数学建模',
      targetMajors: ['数学系', '应用数学', '统计学', '物理系'],
      features: ['题库练习', '算法实现', '结果可视化', '论文模板', '团队协作'],
      icon: '📐',
      color: 'orange',
      difficulty: 4,
      setupTime: '120秒',
      tools: ['MATLAB', 'Python', 'R语言', 'LaTeX']
    },
    {
      id: 'physics-sim',
      name: '物理仿真实验室',
      description: '物理现象仿真、实验设计、数据分析等物理学习工具',
      category: '物理仿真',
      targetMajors: ['物理系', '应用物理', '工程物理', '材料科学'],
      features: ['物理仿真', '实验设计', '数据采集', '结果分析', '3D可视化'],
      icon: '⚛️',
      color: 'teal',
      difficulty: 3,
      setupTime: '100秒',
      tools: ['PhET仿真', 'Python物理库', 'COMSOL', 'OriginPro']
    }
  ];

  const categories = [
    { id: 'all', name: '全部环境', icon: '🌟' },
    { id: '文学创作', name: '文学创作', icon: '✍️' },
    { id: '数据科学', name: '数据科学', icon: '📊' },
    { id: '设计创意', name: '设计创意', icon: '🎨' },
    { id: '商业分析', name: '商业分析', icon: '💼' },
    { id: '网站开发', name: '网站开发', icon: '💻' },
    { id: '云计算', name: '云计算', icon: '☁️' },
    { id: '数学建模', name: '数学建模', icon: '📐' },
    { id: '物理仿真', name: '物理仿真', icon: '⚛️' }
  ];

  const filteredEnvironments = activeCategory === 'all' 
    ? environments 
    : environments.filter(env => env.category === activeCategory);

  const startEnvironment = async (env: Environment) => {
    const envId = env.id;
    
    // 初始化状态
    setEnvStatuses(prev => ({
      ...prev,
      [envId]: { id: envId, status: 'starting', progress: 0 }
    }));

    // 模拟启动过程
    const steps = [
      { progress: 20, message: '正在分配云资源...' },
      { progress: 40, message: '正在安装依赖包...' },
      { progress: 60, message: '正在配置环境...' },
      { progress: 80, message: '正在启动服务...' },
      { progress: 100, message: '环境准备完成！' }
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setEnvStatuses(prev => ({
        ...prev,
        [envId]: { 
          id: envId, 
          status: 'starting', 
          progress: step.progress 
        }
      }));
    }

    // 完成启动
    setEnvStatuses(prev => ({
      ...prev,
      [envId]: { 
        id: envId, 
        status: 'ready', 
        progress: 100,
        url: `https://${envId}.offergpt.demo.com`
      }
    }));
  };

  const openEnvironment = (envId: string) => {
    const status = envStatuses[envId];
    if (status?.url) {
      // 在实际应用中，这里会打开新窗口到环境URL
      window.open(status.url, '_blank');
    }
  };

  const renderEnvironmentCard = (env: Environment) => {
    const status = envStatuses[env.id];
    const isStarting = status?.status === 'starting';
    const isReady = status?.status === 'ready';

    return (
      <motion.div
        key={env.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
      >
        {/* 卡片头部 */}
        <div className={`bg-gradient-to-br from-${env.color}-100 to-${env.color}-200 p-4`}>
          <div className="flex items-start justify-between">
            <div className="flex items-center">
              <span className="text-3xl mr-3">{env.icon}</span>
              <div>
                <h3 className="font-bold text-gray-800">{env.name}</h3>
                <p className="text-sm text-gray-600">{env.category}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center text-sm text-gray-600 mb-1">
                <span>⏱️ {env.setupTime}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <span>{'⭐'.repeat(5 - env.difficulty)}{'☆'.repeat(env.difficulty)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 卡片内容 */}
        <div className="p-4">
          <p className="text-gray-700 text-sm mb-4">{env.description}</p>

          {/* 适用专业 */}
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-gray-800 mb-2">适用专业：</h4>
            <div className="flex flex-wrap gap-1">
              {env.targetMajors.map((major, index) => (
                <span
                  key={index}
                  className={`px-2 py-1 bg-${env.color}-100 text-${env.color}-700 text-xs rounded-full`}
                >
                  {major}
                </span>
              ))}
            </div>
          </div>

          {/* 核心功能 */}
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-gray-800 mb-2">核心功能：</h4>
            <div className="grid grid-cols-2 gap-1 text-xs text-gray-600">
              {env.features.slice(0, 4).map((feature, index) => (
                <div key={index} className="flex items-center">
                  <span className="text-green-500 mr-1">✓</span>
                  {feature}
                </div>
              ))}
            </div>
          </div>

          {/* 启动按钮和状态 */}
          <div className="space-y-3">
            {!status && (
              <button
                onClick={() => startEnvironment(env)}
                className={`w-full py-3 rounded-lg font-semibold transition-all bg-gradient-to-r from-${env.color}-500 to-${env.color}-600 text-white hover:shadow-lg`}
              >
                🚀 一键启动环境
              </button>
            )}

            {isStarting && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">启动进度</span>
                  <span className="font-semibold">{status.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    className={`bg-gradient-to-r from-${env.color}-500 to-${env.color}-600 h-2 rounded-full`}
                    initial={{ width: 0 }}
                    animate={{ width: `${status.progress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <div className="flex items-center justify-center text-sm text-gray-600">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500 mr-2"></div>
                  环境启动中...
                </div>
              </div>
            )}

            {isReady && (
              <div className="space-y-2">
                <div className="flex items-center justify-center text-green-600 text-sm font-semibold mb-2">
                  <span className="mr-2">✅</span>
                  环境已就绪！
                </div>
                <button
                  onClick={() => openEnvironment(env.id)}
                  className="w-full py-3 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors"
                >
                  🌐 打开环境
                </button>
                <div className="flex gap-2">
                  <button className="flex-1 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm hover:bg-blue-200 transition-colors">
                    📖 查看教程
                  </button>
                  <button className="flex-1 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm hover:bg-purple-200 transition-colors">
                    💾 保存配置
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/practice')}
              className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              ← 返回实践空间
            </button>
            <h1 className="text-2xl font-bold text-gray-800">一键实践环境</h1>
          </div>
        </div>
      </div>

      {/* 介绍横幅 */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold mb-4">
              ⚡ 一键启动，即刻体验
            </h1>
            <p className="text-xl opacity-90 mb-6">
              无需安装配置，3秒内启动专业级实践环境
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <span className="text-3xl block mb-2">🚀</span>
                <h3 className="font-semibold mb-1">秒级启动</h3>
                <p className="text-sm opacity-80">平均30秒完成环境部署</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <span className="text-3xl block mb-2">🔧</span>
                <h3 className="font-semibold mb-1">零配置</h3>
                <p className="text-sm opacity-80">预装所有工具和依赖</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <span className="text-3xl block mb-2">💾</span>
                <h3 className="font-semibold mb-1">云端保存</h3>
                <p className="text-sm opacity-80">作品自动同步到云端</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 分类筛选 */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeCategory === category.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.icon} {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 环境列表 */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEnvironments.map(renderEnvironmentCard)}
        </div>

        {/* 底部说明 */}
        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-3">💡 使用说明</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
            <div>
              <h4 className="font-semibold mb-2">🚀 如何开始：</h4>
              <ul className="space-y-1">
                <li>• 选择适合你专业的环境</li>
                <li>• 点击"一键启动环境"</li>
                <li>• 等待30-120秒完成部署</li>
                <li>• 点击"打开环境"开始体验</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">📝 注意事项：</h4>
              <ul className="space-y-1">
                <li>• 环境会在2小时后自动回收</li>
                <li>• 重要作品请及时保存到云端</li>
                <li>• 遇到问题可点击"查看教程"</li>
                <li>• 支持多个环境同时运行</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OneClickEnvironment;