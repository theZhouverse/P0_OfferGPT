import React from 'react';

interface LandingPageProps {
  onEnterResumeWorkshop: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onEnterResumeWorkshop }) => {
  const features = [
    {
      id: 'resume-workshop',
      title: '简历工坊',
      subtitle: 'Resume Workshop',
      description: 'AI智能简历分析与优化',
      icon: 'fas fa-file-alt',
      color: 'from-blue-500 to-purple-600',
      available: true,
      onClick: onEnterResumeWorkshop
    },
    {
      id: 'practice-space',
      title: '实践空间',
      subtitle: 'Practice Space',
      description: '项目实战与技能提升',
      icon: 'fas fa-code',
      color: 'from-green-500 to-teal-600',
      available: false,
      onClick: () => {}
    },
    {
      id: 'job-navigation',
      title: '求职导航',
      subtitle: 'Job Navigation',
      description: '职业规划与求职指导',
      icon: 'fas fa-compass',
      color: 'from-orange-500 to-red-600',
      available: false,
      onClick: () => {}
    },
    {
      id: 'thesis-inspiration',
      title: '毕设灵感',
      subtitle: 'Thesis Inspiration',
      description: '毕业设计创意与指导',
      icon: 'fas fa-lightbulb',
      color: 'from-purple-500 to-pink-600',
      available: false,
      onClick: () => {}
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* 顶部导航 */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-xl mr-3">
                <i className="fas fa-graduation-cap text-white text-xl"></i>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">OfferGPT</h1>
                <p className="text-xs text-gray-600">AI驱动的求职助手</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-gray-900 transition-colors">
                <i className="fas fa-question-circle mr-1"></i>
                帮助
              </button>
              <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300">
                登录
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* 主要内容 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 欢迎区域 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <i className="fas fa-sparkles mr-2"></i>
            AI驱动的智能求职平台
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            点亮你职场的
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              第一道光
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            从简历优化到技能提升，从求职指导到毕设创意，OfferGPT提供全方位的AI智能服务
          </p>
        </div>

        {/* 功能卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {features.map((feature) => (
            <div
              key={feature.id}
              className={`relative group ${
                feature.available 
                  ? 'cursor-pointer transform hover:scale-105 hover:shadow-2xl' 
                  : 'cursor-not-allowed opacity-75'
              } transition-all duration-300`}
              onClick={feature.available ? feature.onClick : undefined}
            >
              {/* 卡片主体 */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden h-64">
                {/* 卡片头部渐变 */}
                <div className={`h-24 bg-gradient-to-r ${feature.color} relative`}>
                  <div className="absolute inset-0 bg-black/10"></div>
                  <div className="absolute top-4 left-6">
                    <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                      <i className={`${feature.icon} text-white text-2xl`}></i>
                    </div>
                  </div>
                  
                  {/* 锁定图标 */}
                  {!feature.available && (
                    <div className="absolute top-4 right-6">
                      <div className="bg-gray-800/80 backdrop-blur-sm p-2 rounded-lg">
                        <i className="fas fa-lock text-white text-sm"></i>
                      </div>
                    </div>
                  )}
                </div>

                {/* 卡片内容 */}
                <div className="p-6">
                  <div className="mb-3">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-500 font-medium">
                      {feature.subtitle}
                    </p>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {feature.description}
                  </p>
                  
                  {/* 状态指示 */}
                  <div className="flex items-center justify-between">
                    {feature.available ? (
                      <div className="flex items-center text-green-600 text-sm font-medium">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                        立即体验
                      </div>
                    ) : (
                      <div className="flex items-center text-gray-400 text-sm">
                        <div className="w-2 h-2 bg-gray-400 rounded-full mr-2"></div>
                        暂未解锁
                      </div>
                    )}
                    
                    {feature.available && (
                      <i className="fas fa-arrow-right text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all duration-300"></i>
                    )}
                  </div>
                </div>
              </div>

              {/* 悬停效果 */}
              {feature.available && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              )}
            </div>
          ))}
        </div>

        {/* 底部提示 */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center bg-yellow-50 text-yellow-800 px-6 py-3 rounded-full text-sm">
            <i className="fas fa-info-circle mr-2"></i>
            目前仅开放简历工坊功能，更多功能登录后开放
          </div>
        </div>
      </main>

      {/* 装饰性背景元素 */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
        <div className="absolute top-3/4 left-1/3 w-48 h-48 bg-pink-200/20 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default LandingPage;