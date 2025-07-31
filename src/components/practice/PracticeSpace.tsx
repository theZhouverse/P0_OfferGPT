import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface PracticeResource {
  id: string;
  title: string;
  type: 'course' | 'project' | 'environment' | 'challenge';
  category: string;
  difficulty: number;
  duration: string;
  provider: string;
  description: string;
  tags: string[];
  icon: string;
  participants: number;
  rating: number;
  isNew?: boolean;
  isHot?: boolean;
}

interface UserProfile {
  major: string;
  interests: string[];
  level: 'beginner' | 'intermediate' | 'advanced';
}

interface MajorSpecialization {
  id: string;
  name: string;
  icon: string;
  description: string;
  resources: string[];
  color: string;
}

const PracticeSpace: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('guidance');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [userProfile] = useState<UserProfile>({
    major: '中文系',
    interests: ['写作', '文学创作', '新媒体'],
    level: 'beginner'
  });

  // 专业定制数据
  const majorSpecializations: MajorSpecialization[] = [
    {
      id: 'liberal-arts',
      name: '文科生',
      icon: '✍️',
      description: 'AI写作创意工作室',
      resources: ['金庸武侠风格写作', '古龙悬疑风格体验', '郑渊洁童话创作', '新媒体内容策划'],
      color: 'purple'
    },
    {
      id: 'science',
      name: '理科生',
      icon: '📊',
      description: '数据分析实验室',
      resources: ['一键搭建博客系统', '智能云盘体验', 'SD AI绘画工作室', '数学建模环境'],
      color: 'blue'
    },
    {
      id: 'business',
      name: '商科生',
      icon: '💼',
      description: '商业分析平台',
      resources: ['市场营销案例分析', '财务建模挑战', '商业计划书生成', '竞品分析工具'],
      color: 'green'
    },
    {
      id: 'arts',
      name: '艺术生',
      icon: '🎨',
      description: 'AI创意设计室',
      resources: ['AI绘画创作体验', 'Logo设计生成器', '海报设计工具', '风格转换实验'],
      color: 'pink'
    }
  ];

  // 核心价值主张数据
  const coreValues = [
    {
      icon: '🎭',
      title: '风格多样化',
      description: '体验金庸、古龙、郑渊洁等不同作家风格，理解AI创作的多样性'
    },
    {
      icon: '🔍',
      title: '深度分析',
      description: '每次创作都提供详细的风格分析，帮助理解写作技巧'
    },
    {
      icon: '⚡',
      title: '即刻体验',
      description: '无需复杂配置，点击即可体验最前沿的AI工具'
    },
    {
      icon: '🎯',
      title: '专业定制',
      description: '根据专业背景推荐最适合的实践项目和学习路径'
    },
    {
      icon: '🌐',
      title: '云端协作',
      description: '支持多人协作，作品云端保存，随时随地继续学习'
    },
    {
      icon: '📈',
      title: '成长追踪',
      description: '记录学习进度，追踪技能提升，见证自己的成长'
    }
  ];

  // 用户反馈数据
  const userFeedbacks = [
    {
      name: '李小明',
      major: '中文系大三',
      avatar: 'https://design.gemcoder.com/staticResource/echoAiSystemImages/8fdbad2fe57648d17e58ca1f582ac4f5.png',
      feedback: '太神奇了！AI居然能模仿金庸的写作风格，而且分析得很到位。现在我对AI写作有了全新的认识。',
      rating: 5
    },
    {
      name: '王小红',
      major: '市场营销专业',
      avatar: 'https://design.gemcoder.com/staticResource/echoAiSystemImages/8fdbad2fe57648d17e58ca1f582ac4f5.png',
      feedback: '商业分析平台让我学会了用数据说话，案例分析功能特别实用，对找工作很有帮助。',
      rating: 5
    },
    {
      name: '张小华',
      major: '数学系研一',
      avatar: 'https://design.gemcoder.com/staticResource/echoAiSystemImages/8fdbad2fe57648d17e58ca1f582ac4f5.png',
      feedback: '数学建模环境太方便了，一键就能搭建完整的开发环境，节省了很多配置时间。',
      rating: 5
    }
  ];

  // 模拟个性化推荐数据
  const personalizedRecommendations = [
    {
      id: 'writing-ai-1',
      title: '一键体验金庸武侠风格写作',
      type: 'environment' as const,
      category: '文学创作',
      difficulty: 2,
      duration: '30分钟',
      provider: 'OfferGPT AI实验室',
      description: '体验AI如何模仿金庸的武侠小说风格，包括人物塑造、情节设计、语言特色等',
      tags: ['文学创作', 'AI写作', '武侠小说', '风格模仿'],
      icon: '⚔️',
      participants: 1247,
      rating: 4.8,
      isHot: true
    },
    {
      id: 'writing-ai-2',
      title: '郑渊洁童话风格创作实验室',
      type: 'environment' as const,
      category: '文学创作',
      difficulty: 2,
      duration: '45分钟',
      provider: 'OfferGPT AI实验室',
      description: '学习郑渊洁独特的童话创作手法，体验AI如何创作富有想象力的儿童文学',
      tags: ['童话创作', 'AI写作', '想象力训练', '儿童文学'],
      icon: '🦄',
      participants: 892,
      rating: 4.7,
      isNew: true
    },
    {
      id: 'content-strategy',
      title: '新媒体内容策略与数据分析',
      type: 'project' as const,
      category: '新媒体运营',
      difficulty: 3,
      duration: '2周',
      provider: '字节跳动学院',
      description: '学习如何制定内容策略，分析用户数据，提升内容传播效果',
      tags: ['内容策略', '数据分析', '用户增长', '社交媒体'],
      icon: '📱',
      participants: 2156,
      rating: 4.9
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* 头部横幅 */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white"
      >
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              🚀 实践空间 - 让学习更有趣
            </h1>
            <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
              从理论到实践，从想法到作品<br />
              <span className="text-yellow-300 font-semibold">体验最前沿的AI工具，掌握未来技能</span>
            </p>
            
            {/* 核心功能展示 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300 mb-1">🎯</div>
                  <div className="text-sm opacity-80 font-medium">实践引导</div>
                  <div className="text-xs opacity-70 mt-1">个性化学习路径推荐</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300 mb-1">📚</div>
                  <div className="text-sm opacity-80 font-medium">实践资源</div>
                  <div className="text-xs opacity-70 mt-1">海量优质学习资源</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300 mb-1">⚡</div>
                  <div className="text-sm opacity-80 font-medium">实践环境</div>
                  <div className="text-xs opacity-70 mt-1">一键启动云端环境</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* 专业定制区域 */}
        <section className="py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">为每个专业量身定制</h2>
            <p className="text-gray-600 text-lg">不同专业，不同需求，精准匹配最适合的学习内容</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {majorSpecializations.map((major, index) => (
              <motion.div
                key={major.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gradient-to-br from-${major.color}-100 to-${major.color}-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1`}
              >
                <div className="text-center">
                  <div className="text-4xl mb-4">{major.icon}</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{major.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{major.description}</p>
                  <div className="space-y-2">
                    {major.resources.map((resource, resourceIndex) => (
                      <div key={resourceIndex} className="text-xs text-gray-700 bg-white/50 rounded-full px-3 py-1">
                        {resource}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 核心价值主张 */}
        <section className="py-16 bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">为什么选择OfferGPT实践空间？</h2>
              <p className="text-gray-600 text-lg">打破"AI写作都有AI味道"的浅层认知</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {coreValues.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                    <span className="text-2xl">{value.icon}</span>
                  </div>
                  <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                  <p className="text-gray-600 text-sm">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 用户反馈 */}
        <section className="py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">学生们怎么说</h2>
            <p className="text-gray-600 text-lg">真实用户反馈</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {userFeedbacks.map((feedback, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <div className="flex items-center mb-4">
                  <img src={feedback.avatar} alt="用户头像" className="w-12 h-12 rounded-full mr-4" />
                  <div>
                    <h4 className="font-semibold">{feedback.name}</h4>
                    <p className="text-sm text-gray-600">{feedback.major}</p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm mb-4">
                  "{feedback.feedback}"
                </p>
                <div className="flex text-yellow-400">
                  {[...Array(feedback.rating)].map((_, i) => (
                    <span key={i}>⭐</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 个性化推荐区域 */}
        <section className="py-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              为 {userProfile.major} 学生定制的实践推荐
            </h3>
            <p className="text-gray-600">基于你的专业背景和兴趣，我们为你精选了以下实践项目</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {personalizedRecommendations.map((resource) => (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
                onClick={() => navigate(`/practice/${resource.id}`)}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">{resource.icon}</span>
                        {resource.isHot && (
                          <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-xs font-medium">
                            🔥 热门
                          </span>
                        )}
                        {resource.isNew && (
                          <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs font-medium">
                            ✨ 新品
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                        {resource.title}
                      </h3>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs font-medium">
                          {resource.category}
                        </span>
                        <span className="text-xs text-gray-500">{resource.duration}</span>
                        <div className="flex items-center text-xs text-orange-500">
                          <span className="mr-1">⭐</span>
                          {resource.rating}
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {resource.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {resource.tags.slice(0, 3).map((tag, index) => (
                      <span key={index} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                        {tag}
                      </span>
                    ))}
                    {resource.tags.length > 3 && (
                      <span className="text-gray-400 text-xs">+{resource.tags.length - 3}</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500">
                      <span className="mr-1">👥</span>
                      {resource.participants.toLocaleString()} 人参与
                    </div>
                    <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium">
                      开始实践
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default PracticeSpace;