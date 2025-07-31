import React, { useState, useEffect } from 'react';
import ResumeOptimization from './ResumeOptimization';

interface AnalysisReportProps {
  score: number;
  user: any;
  onUnlockPractice: () => void;
}

const AnalysisReport: React.FC<AnalysisReportProps> = ({ score, user, onUnlockPractice }) => {
  const [showScore, setShowScore] = useState(false);
  const [animatedScore, setAnimatedScore] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showUnlock, setShowUnlock] = useState(false);
  const [showOptimization, setShowOptimization] = useState(false);

  useEffect(() => {
    // 延迟显示分数动画
    const timer1 = setTimeout(() => {
      setShowScore(true);
      
      // 分数递增动画
      let currentScore = 0;
      const increment = score / 50; // 50步完成动画
      const scoreTimer = setInterval(() => {
        currentScore += increment;
        if (currentScore >= score) {
          currentScore = score;
          clearInterval(scoreTimer);
          
          // 如果是高分，显示庆祝动画
          if (score >= 90) {
            setShowCelebration(true);
            setTimeout(() => {
              setShowUnlock(true);
            }, 2000);
          }
        }
        setAnimatedScore(Math.round(currentScore));
      }, 50);
    }, 1000);

    return () => clearTimeout(timer1);
  }, [score]);

  const handleUnlockPractice = () => {
    onUnlockPractice();
  };

  // 如果显示优化视图，渲染优化组件
  if (showOptimization) {
    return <ResumeOptimization user={user} onBack={() => setShowOptimization(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* 顶部导航 */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-xl mr-4">
              <i className="fas fa-chart-line text-white text-xl"></i>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">AI简历分析报告</h1>
              <p className="text-gray-600">为 {user?.name} 生成的专业分析</p>
            </div>
          </div>
        </div>

        {/* 分数展示区域 */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 text-center relative overflow-hidden">
          {/* 庆祝动画背景 */}
          {showCelebration && (
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute animate-bounce"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    animationDuration: `${1 + Math.random()}s`
                  }}
                >
                  {['🎉', '🎊', '⭐', '🏆', '💎'][Math.floor(Math.random() * 5)]}
                </div>
              ))}
            </div>
          )}

          <div className="relative z-10">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">简历综合评分</h2>
            
            {showScore && (
              <div className="mb-8">
                <div className={`text-8xl font-bold mb-4 ${
                  animatedScore >= 90 ? 'text-green-500' : 
                  animatedScore >= 80 ? 'text-blue-500' : 
                  animatedScore >= 70 ? 'text-yellow-500' : 'text-red-500'
                } ${showCelebration ? 'animate-pulse' : ''}`}>
                  {animatedScore}
                </div>
                <div className="text-2xl text-gray-600 mb-4">分</div>
                
                {/* 分数等级 */}
                <div className={`inline-block px-6 py-2 rounded-full text-white font-semibold ${
                  animatedScore >= 90 ? 'bg-green-500' : 
                  animatedScore >= 80 ? 'bg-blue-500' : 
                  animatedScore >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                }`}>
                  {animatedScore >= 90 ? '优秀' : 
                   animatedScore >= 80 ? '良好' : 
                   animatedScore >= 70 ? '中等' : '需要改进'}
                </div>
              </div>
            )}

            {/* 95分特殊庆祝 */}
            {showCelebration && score >= 95 && (
              <div className="bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 text-white p-6 rounded-xl mb-6 animate-pulse">
                <div className="text-2xl font-bold mb-2">🏆 恭喜！达到专业级水准！</div>
                <p className="text-lg">你的简历已经达到了95分的优秀水平，超越了90%的求职者！</p>
              </div>
            )}
          </div>
        </div>

        {/* 详细分析 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* 优势分析 */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-green-600 mb-4 flex items-center">
              <i className="fas fa-check-circle mr-2"></i>
              优势亮点
            </h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                <div>
                  <div className="font-medium text-gray-800">教育背景优秀</div>
                  <div className="text-sm text-gray-600">{user?.university}的学历为你加分不少</div>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                <div>
                  <div className="font-medium text-gray-800">内容结构清晰</div>
                  <div className="text-sm text-gray-600">各模块信息完整，逻辑性强</div>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                <div>
                  <div className="font-medium text-gray-800">专业技能突出</div>
                  <div className="text-sm text-gray-600">技术栈描述详细，匹配度高</div>
                </div>
              </div>
            </div>
          </div>

          {/* 改进建议 */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-orange-600 mb-4 flex items-center">
              <i className="fas fa-lightbulb mr-2"></i>
              AI挑战建议
            </h3>
            <div className="space-y-3 mb-4">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3"></div>
                <div>
                  <div className="font-medium text-gray-800">项目经历可以更具体</div>
                  <div className="text-sm text-gray-600">建议加入具体的数据和成果展示</div>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3"></div>
                <div>
                  <div className="font-medium text-gray-800">缺少实践项目经历</div>
                  <div className="text-sm text-gray-600">实际项目经验能大幅提升竞争力</div>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3"></div>
                <div>
                  <div className="font-medium text-gray-800">可以结合毕设内容</div>
                  <div className="text-sm text-gray-600">毕业设计与求职方向的结合度有待提升</div>
                </div>
              </div>
            </div>
            
            {/* 查看详细优化建议按钮 */}
            <button
              onClick={() => setShowOptimization(true)}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-4 rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 font-medium flex items-center justify-center"
            >
              <i className="fas fa-magic mr-2"></i>
              🎯 查看详细分析与优化建议
              <i className="fas fa-arrow-right ml-2"></i>
            </button>
          </div>
        </div>

        {/* 实践助手解锁 */}
        {showUnlock && (
          <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 rounded-2xl shadow-2xl p-8 text-white text-center animate-pulse">
            <div className="mb-6">
              <div className="inline-block bg-white/20 p-4 rounded-full mb-4 animate-bounce">
                <i className="fas fa-rocket text-4xl"></i>
              </div>
              <h2 className="text-3xl font-bold mb-2">🎉 恭喜解锁实践助手！</h2>
              <p className="text-xl opacity-90">
                你的简历已达到{score}分优秀水平，现在可以访问我们的核心功能了！
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-3xl mb-3">🚀</div>
                <h3 className="font-semibold mb-2">实践项目库</h3>
                <p className="text-sm opacity-80">精选项目，提升实战经验</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-3xl mb-3">📚</div>
                <h3 className="font-semibold mb-2">毕设灵感</h3>
                <p className="text-sm opacity-80">求职与毕设完美结合</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-3xl mb-3">🎯</div>
                <h3 className="font-semibold mb-2">职业导航</h3>
                <p className="text-sm opacity-80">AI时代的求职指南</p>
              </div>
            </div>

            <button
              onClick={handleUnlockPractice}
              className="bg-white text-purple-600 font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 text-lg"
            >
              <i className="fas fa-arrow-right mr-2"></i>
              立即体验实践助手
            </button>

            {/* AI助手提示 */}
            <div className="mt-8 flex items-start justify-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 mr-4">
                <i className="fas fa-robot text-xl"></i>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 rounded-tl-none max-w-md text-left">
                <p className="text-sm">
                  太棒了{user?.name}！你的简历质量已经超越了大多数求职者。现在让我们通过实践项目来进一步提升你的竞争力，让简历不仅仅是一张纸，而是你能力的真实体现！
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 分数不够的提示 */}
        {showScore && score < 90 && (
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-yellow-500 text-4xl mb-4">
              <i className="fas fa-star"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">继续优化，解锁更多功能</h3>
            <p className="text-gray-600 mb-4">
              当简历评分达到90分以上时，你将解锁我们的核心功能：实践助手、毕设灵感和职业导航
            </p>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">距离解锁还需要</span>
                <span className="font-semibold text-blue-600">{90 - score} 分</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${(score / 90) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalysisReport;