import React, { useState } from 'react';

interface JobNavigationProps {
  user?: any;
}

const JobNavigation: React.FC<JobNavigationProps> = ({ user }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [showComingSoon, setShowComingSoon] = useState(false);

  const categories = [
    { id: 'all', name: '全部', icon: '🎯' },
    { id: 'hr-insights', name: 'HR视角', icon: '👁️' },
    { id: 'resume-tips', name: '简历避雷', icon: '⚡' },
    { id: 'ai-impact', name: 'AI冲击', icon: '🤖' },
    { id: 'job-selection', name: '职位精选', icon: '💼' },
    { id: 'mock-interview', name: '模拟面试', icon: '🎭' }
  ];

  // 新增简历避雷数据
  const resumeTips = [
    {
      id: 1,
      title: '简历致命雷区TOP10',
      description: '90%的学生都会踩的简历雷区！从格式到内容，这10个错误让你的简历直接进垃圾桶。第一个雷区就是...',
      tags: ['格式规范', '内容优化', '避坑指南'],
      readTime: '5分钟阅读',
      category: '必看',
      categoryColor: 'red',
      isHot: true
    },
    {
      id: 2,
      title: '项目经历怎么写才不踩雷？',
      description: '"负责XX项目开发"这样写等于没写！HR最讨厌的项目描述方式大揭秘，教你用STAR法则包装项目经历...',
      tags: ['项目描述', 'STAR法则', '经历包装'],
      readTime: '4分钟阅读',
      category: '技巧',
      categoryColor: 'orange',
      isHot: false
    },
    {
      id: 3,
      title: '技能清单的正确打开方式',
      description: '"熟练掌握Java、Python、C++"？这样写技能等于告诉HR你什么都不会！正确的技能描述应该这样写...',
      tags: ['技能描述', '能力证明', '专业度'],
      readTime: '3分钟阅读',
      category: '实用',
      categoryColor: 'blue',
      isHot: false
    },
    {
      id: 4,
      title: '自我评价的万能模板',
      description: '"本人性格开朗，工作认真负责"这种自我评价已经烂大街了！用这个万能模板，让你的自我评价脱颖而出...',
      tags: ['自我评价', '个性化', '差异化'],
      readTime: '3分钟阅读',
      category: '模板',
      categoryColor: 'green',
      isHot: false
    }
  ];

  const hrInsights = [
    {
      id: 1,
      title: 'HR筛简历的6秒法则真相',
      description: '网上都说HR只看6秒简历？真相是：我们确实只看6秒，但看的不是你想的那些内容。第一眼看学校，第二眼看实习，第三眼看...',
      tags: ['筛选标准', '内幕分享', '避坑指南'],
      readTime: '3分钟阅读',
      category: '爆料',
      categoryColor: 'red',
      isHot: true
    },
    {
      id: 2,
      title: '为什么你的简历石沉大海？',
      description: '90%的学生都不知道：简历被拒不是因为能力不够，而是因为这个5个致命错误。第一个错误就是...',
      tags: ['拒绝原因', '致命错误', '解决方案'],
      readTime: '5分钟阅读',
      category: '揭秘',
      categoryColor: 'orange',
      isHot: false
    },
    {
      id: 3,
      title: '大厂HR的潜规则清单',
      description: '腾讯、阿里、字节的HR亲述：我们真正看重的不是GPA，而是这3个隐藏指标。第一个指标99%的人都忽略了...',
      tags: ['大厂标准', '潜规则', '内推技巧'],
      readTime: '7分钟阅读',
      category: '独家',
      categoryColor: 'purple',
      isHot: false
    }
  ];

  const aiImpactData = {
    riskJobs: [
      { name: '客服专员', risk: 85, color: 'red' },
      { name: '数据录入员', risk: 78, color: 'red' },
      { name: '初级程序员', risk: 45, color: 'yellow' },
      { name: '财务助理', risk: 62, color: 'orange' }
    ],
    valuableSkills: [
      { name: 'AI工具使用能力', premium: '+30%', rank: 1 },
      { name: '跨领域思维', premium: '+25%', rank: 2 },
      { name: '创意策划能力', premium: '+20%', rank: 3 },
      { name: '数据分析能力', premium: '+18%', rank: 4 },
      { name: '项目管理能力', premium: '+15%', rank: 5 }
    ]
  };

  const partners = [
    { name: 'BOSS直聘', type: '战略合作', color: 'indigo' },
    { name: '智联招聘', type: '深度合作', color: 'purple' },
    { name: '前程无忧', type: '优质渠道', color: 'blue' },
    { name: '拉勾网', type: '技术岗位', color: 'green' }
  ];

  const getCategoryColor = (color: string) => {
    const colors = {
      red: 'bg-red-100 text-red-600',
      orange: 'bg-orange-100 text-orange-600',
      purple: 'bg-purple-100 text-purple-600',
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600'
    };
    return colors[color as keyof typeof colors] || 'bg-gray-100 text-gray-600';
  };

  const getRiskColor = (risk: number) => {
    if (risk >= 70) return 'bg-red-500';
    if (risk >= 50) return 'bg-orange-500';
    return 'bg-yellow-500';
  };

  const getRankColor = (rank: number) => {
    const colors = ['bg-green-100 text-green-600', 'bg-blue-100 text-blue-600', 'bg-purple-100 text-purple-600', 'bg-orange-100 text-orange-600', 'bg-gray-100 text-gray-600'];
    return colors[rank - 1] || 'bg-gray-100 text-gray-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* 头部横幅 */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              🧭 求职导航 - 反套路求职指南
            </h1>
            <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
              不讲套话，只说真话。HR视角+AI时代的求职真相<br />
              <span className="text-yellow-300 font-semibold">有所为有所不为，专注核心价值</span>
            </p>
            
            {/* 核心价值展示 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">HR视角</div>
                  <div className="text-sm opacity-80">真实筛选标准</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">AI冲击</div>
                  <div className="text-sm opacity-80">行业变化趋势</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">避雷指南</div>
                  <div className="text-sm opacity-80">常见简历雷区</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">合作伙伴</div>
                  <div className="text-sm opacity-80">专业第三方服务</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 分类导航 */}
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  if (category.id === 'mock-interview') {
                    setShowComingSoon(true);
                  } else {
                    setActiveCategory(category.id);
                  }
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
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
        {/* HR真话区域 */}
        {(activeCategory === 'all' || activeCategory === 'hr-insights') && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  👁️ HR不会告诉你的真话
                </h2>
                <p className="text-gray-600">来自一线HR的真实筛选标准和内幕分享</p>
              </div>
              <div className="bg-red-100 text-red-600 px-4 py-2 rounded-full text-sm font-medium">
                🔥 反套路干货
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hrInsights.map((insight) => (
                <div key={insight.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-800 mb-2">
                          {insight.title}
                        </h3>
                        <div className="flex items-center gap-2 mb-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(insight.categoryColor)}`}>
                            {insight.category}
                          </span>
                          <span className="text-xs text-gray-500">{insight.readTime}</span>
                          {insight.isHot && (
                            <div className="flex items-center text-xs text-orange-500">
                              <i className="fas fa-fire mr-1"></i>热门
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {insight.description}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {insight.tags.map((tag, index) => (
                        <span key={index} className={`px-2 py-1 rounded text-xs ${getCategoryColor(insight.categoryColor)}`}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button className={`w-full text-white py-2 rounded-lg transition-all font-medium ${
                      insight.categoryColor === 'red' ? 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600' :
                      insight.categoryColor === 'orange' ? 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600' :
                      'bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600'
                    }`}>
                      🔍 查看真相
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* AI冲击分析区域 */}
        {(activeCategory === 'all' || activeCategory === 'ai-impact') && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  🤖 AI时代的求职变局
                </h2>
                <p className="text-gray-600">哪些岗位会被替代？哪些技能更值钱？</p>
              </div>
              <div className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium">
                📊 数据驱动
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* AI替代风险榜 */}
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800 mb-2">
                        2024年AI替代岗位风险榜
                      </h3>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-600">高风险</span>
                        <span className="text-xs text-gray-500">基于真实数据</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    {aiImpactData.riskJobs.map((job, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">{job.name}</span>
                        <div className="flex items-center">
                          <div className="w-20 bg-gray-200 rounded-full h-2 mr-2">
                            <div className={`h-2 rounded-full ${getRiskColor(job.risk)}`} style={{ width: `${job.risk}%` }}></div>
                          </div>
                          <span className={`text-xs font-medium ${job.risk >= 70 ? 'text-red-500' : job.risk >= 50 ? 'text-orange-500' : 'text-yellow-600'}`}>
                            {job.risk}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-2 rounded-lg hover:from-red-600 hover:to-orange-600 transition-all font-medium">
                    📊 查看完整榜单
                  </button>
                </div>
              </div>

              {/* 最值钱技能 */}
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800 mb-2">
                        AI时代最值钱的5种技能
                      </h3>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-600">机会</span>
                        <span className="text-xs text-gray-500">未来导向</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    {aiImpactData.valuableSkills.map((skill, index) => (
                      <div key={index} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${getRankColor(skill.rank)}`}>
                          <span className="font-bold text-sm">{skill.rank}</span>
                        </div>
                        <div>
                          <div className="font-medium text-sm">{skill.name}</div>
                          <div className="text-xs text-gray-500">薪资溢价: {skill.premium}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-2 rounded-lg hover:from-green-600 hover:to-blue-600 transition-all font-medium">
                    💎 查看全部技能
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 职位精选区域 */}
        {(activeCategory === 'all' || activeCategory === 'job-selection') && (
          <section className="mb-16">
            <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl p-8 mb-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  💼 精选职位推荐
                </h2>
                <p className="text-gray-600 text-lg mb-6">
                  与知名招聘平台合作，为你筛选优质岗位
                </p>
                
                {/* 合作伙伴展示 */}
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 max-w-4xl mx-auto">
                  <div className="flex items-center justify-center gap-8 mb-4">
                    {partners.map((partner, index) => (
                      <div key={index} className="text-center">
                        <div className={`text-2xl font-bold ${partner.color === 'indigo' ? 'text-indigo-600' : partner.color === 'purple' ? 'text-purple-600' : partner.color === 'blue' ? 'text-blue-600' : 'text-green-600'}`}>
                          {partner.name}
                        </div>
                        <div className="text-xs text-gray-500">{partner.type}</div>
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-gray-600">
                    已为 <span className="font-bold text-indigo-600">10,000+</span> 学生提供优质岗位推荐
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 简历避雷区域 - 新增内容 */}
        {(activeCategory === 'all' || activeCategory === 'resume-tips') && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  ⚡ 简历避雷指南
                </h2>
                <p className="text-gray-600">避开这些雷区，让你的简历脱颖而出</p>
              </div>
              <div className="bg-red-100 text-red-600 px-4 py-2 rounded-full text-sm font-medium">
                🚨 必看避雷
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {resumeTips.map((tip) => (
                <div key={tip.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-bold text-gray-800">
                            {tip.title}
                          </h3>
                          {tip.isHot && (
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-600 animate-pulse">
                              🔥 热门
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                          {tip.description}
                        </p>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xs text-gray-500">{tip.readTime}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            tip.categoryColor === 'red' ? 'bg-red-100 text-red-600' :
                            tip.categoryColor === 'orange' ? 'bg-orange-100 text-orange-600' :
                            tip.categoryColor === 'blue' ? 'bg-blue-100 text-blue-600' :
                            'bg-green-100 text-green-600'
                          }`}>
                            {tip.category}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {tip.tags.map((tag, index) => (
                        <span key={index} className="px-2 py-1 rounded text-xs bg-gray-100 text-gray-600">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button className={`w-full text-white py-2 rounded-lg transition-all font-medium ${
                      tip.categoryColor === 'red' ? 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600' :
                      tip.categoryColor === 'orange' ? 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600' :
                      tip.categoryColor === 'blue' ? 'bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600' :
                      'bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600'
                    }`}>
                      ⚡ 立即避雷
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </section>
        )}


      </div>

      {/* 即将开放弹窗 */}
      {showComingSoon && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-8 max-w-md w-full text-center transform transition-all">
            <div className="mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🎭</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">模拟面试</h3>
              <p className="text-gray-600 mb-4">
                AI驱动的智能面试模拟系统
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6 mb-6">
              <div className="text-purple-600 font-semibold mb-3">🚀 即将推出的功能</div>
              <div className="text-sm text-gray-700 space-y-2 text-left">
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                  <span>AI面试官实时对话</span>
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                  <span>个性化面试题库</span>
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                  <span>表现分析与改进建议</span>
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                  <span>真实面试场景模拟</span>
                </div>
              </div>
            </div>

            <div className="text-center mb-6">
              <div className="text-lg font-bold text-gray-800 mb-2">暂未开放，敬请期待</div>
              <div className="text-sm text-gray-500">预计上线时间：2025年10月</div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowComingSoon(false)}
                className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition-colors font-medium"
              >
                关闭
              </button>
              <button
                onClick={() => setShowComingSoon(false)}
                className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all font-medium"
              >
                📧 通知我上线
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobNavigation;