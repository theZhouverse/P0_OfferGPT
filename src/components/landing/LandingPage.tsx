import React from 'react';

interface LandingPageProps {
  onEnterResumeWorkshop: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onEnterResumeWorkshop }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800">
      {/* 顶部导航栏 */}
      <nav className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <i className="fas fa-graduation-cap text-white text-xl"></i>
              </div>
              <span className="text-white text-xl font-bold">OfferGPT</span>
              <span className="text-white/70 text-sm">AI驱动的求职平台</span>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-white/80 hover:text-white px-4 py-2 rounded-lg transition-colors">
                帮助
              </button>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors">
                登录
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {/* 主横幅区域 */}
        <section className="relative py-20 px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <span className="bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium">
                AI驱动的智能求职平台
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              心中所想，世界可见
            </h1>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              从简历优化到技能提升，从求职指导到职业规划，OfferGPT提供全方位的AI智能服务
            </p>
            <button 
              onClick={onEnterResumeWorkshop}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              开始优化简历
              <i className="fas fa-arrow-right ml-2"></i>
            </button>
          </div>
          
          {/* 装饰性背景元素 */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-xl"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-purple-500/20 rounded-full blur-xl"></div>
        </section>

        {/* 功能介绍区域 */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                AI赋能你的求职之路
              </h2>
              <p className="text-xl text-white/70 max-w-2xl mx-auto">
                让AI助手为你提供专业的求职指导，从简历优化到面试准备，全程陪伴你的求职旅程
              </p>
            </div>

            {/* 功能卡片网格 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* 简历工坊 */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 transform hover:scale-105 transition-all duration-300 cursor-pointer" onClick={onEnterResumeWorkshop}>
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6">
                  <i className="fas fa-file-alt text-white text-2xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">简历工坊</h3>
                <p className="text-white/70 mb-4">AI智能分析简历与优化</p>
                <p className="text-white/60 text-sm mb-6">
                  智能分析简历内容，提供个性化优化建议，让你的简历在众多候选人中脱颖而出
                </p>
                <div className="flex items-center justify-between">
                  <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm">
                    ✓ 立即体验
                  </span>
                  <button className="text-white hover:text-blue-300 transition-colors">
                    <i className="fas fa-arrow-right"></i>
                  </button>
                </div>
              </div>

              {/* 实践空间 */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 transform hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6">
                  <i className="fas fa-code text-white text-2xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">实践空间</h3>
                <p className="text-white/70 mb-4">项目实战技能提升</p>
                <p className="text-white/60 text-sm mb-6">
                  通过真实项目实践提升专业技能，积累项目经验，为简历增添亮点
                </p>
                <div className="flex items-center justify-between">
                  <span className="bg-gray-500/20 text-gray-300 px-3 py-1 rounded-full text-sm">
                    🔒 暂未开放
                  </span>
                  <button className="text-gray-400 cursor-not-allowed">
                    <i className="fas fa-lock"></i>
                  </button>
                </div>
              </div>

              {/* 求职导航 */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 transform hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mb-6">
                  <i className="fas fa-compass text-white text-2xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">求职导航</h3>
                <p className="text-white/70 mb-4">职业规划与求职指导</p>
                <p className="text-white/60 text-sm mb-6">
                  个性化职业规划建议，求职策略指导，帮你找到最适合的职业发展路径
                </p>
                <div className="flex items-center justify-between">
                  <span className="bg-gray-500/20 text-gray-300 px-3 py-1 rounded-full text-sm">
                    🔒 暂未开放
                  </span>
                  <button className="text-gray-400 cursor-not-allowed">
                    <i className="fas fa-lock"></i>
                  </button>
                </div>
              </div>

              {/* 毕设灵感 */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 transform hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6">
                  <i className="fas fa-lightbulb text-white text-2xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">毕设灵感</h3>
                <p className="text-white/70 mb-4">毕业设计创意与指导</p>
                <p className="text-white/60 text-sm mb-6">
                  AI生成创新毕设想法，提供技术实现指导，让你的毕业设计与众不同
                </p>
                <div className="flex items-center justify-between">
                  <span className="bg-gray-500/20 text-gray-300 px-3 py-1 rounded-full text-sm">
                    🔒 暂未开放
                  </span>
                  <button className="text-gray-400 cursor-not-allowed">
                    <i className="fas fa-lock"></i>
                  </button>
                </div>
              </div>

              {/* AI面试练习 */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 transform hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6">
                  <i className="fas fa-microphone text-white text-2xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">AI面试练习</h3>
                <p className="text-white/70 mb-4">智能面试模拟训练</p>
                <p className="text-white/60 text-sm mb-6">
                  AI模拟真实面试场景，提供个性化面试题目和反馈，提升面试表现
                </p>
                <div className="flex items-center justify-between">
                  <span className="bg-gray-500/20 text-gray-300 px-3 py-1 rounded-full text-sm">
                    🔒 暂未开放
                  </span>
                  <button className="text-gray-400 cursor-not-allowed">
                    <i className="fas fa-lock"></i>
                  </button>
                </div>
              </div>

              {/* 职业分析 */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 transform hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6">
                  <i className="fas fa-chart-line text-white text-2xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">职业分析</h3>
                <p className="text-white/70 mb-4">行业趋势与薪资分析</p>
                <p className="text-white/60 text-sm mb-6">
                  深度分析行业发展趋势，提供薪资水平参考，助你做出明智的职业选择
                </p>
                <div className="flex items-center justify-between">
                  <span className="bg-gray-500/20 text-gray-300 px-3 py-1 rounded-full text-sm">
                    🔒 暂未开放
                  </span>
                  <button className="text-gray-400 cursor-not-allowed">
                    <i className="fas fa-lock"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 产品介绍区域 */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  想明白什么，让AI帮你实现出来
                </h2>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <i className="fas fa-check text-white text-sm"></i>
                    </div>
                    <span className="text-white/80">智能简历分析与优化建议</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <i className="fas fa-check text-white text-sm"></i>
                    </div>
                    <span className="text-white/80">个性化职业规划指导</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <i className="fas fa-check text-white text-sm"></i>
                    </div>
                    <span className="text-white/80">AI面试模拟与反馈</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <i className="fas fa-check text-white text-sm"></i>
                    </div>
                    <span className="text-white/80">实时行业趋势分析</span>
                  </div>
                </div>
                <button 
                  onClick={onEnterResumeWorkshop}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all transform hover:scale-105"
                >
                  立即开始
                  <i className="fas fa-arrow-right ml-2"></i>
                </button>
              </div>

              <div className="relative">
                {/* AI助手可视化 */}
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <i className="fas fa-robot text-white"></i>
                    </div>
                    <div>
                      <div className="text-white font-semibold">AI助手</div>
                      <div className="text-white/60 text-sm">正在分析你的简历...</div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/10 rounded-lg p-4">
                      <div className="text-white/80 text-sm mb-2">简历分析结果</div>
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 bg-white/20 rounded-full h-2">
                          <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full" style={{width: '85%'}}></div>
                        </div>
                        <span className="text-white text-sm">85%</span>
                      </div>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4">
                      <div className="text-white/80 text-sm">💡 优化建议</div>
                      <div className="text-white/60 text-sm mt-1">
                        建议在项目经历中添加更多量化数据...
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 装饰性背景元素 */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-3/4 left-1/2 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default LandingPage;