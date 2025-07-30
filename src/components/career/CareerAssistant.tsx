import React, { useState, useEffect } from 'react';

interface User {
  name?: string;
  avatar?: string;
  university?: string;
  major?: string;
  projects?: string[];
}

interface CareerAssistantProps {
  user: User | null;
  onCareerSelect?: (career: string) => void;
}

interface CareerOption {
  id: string;
  title: string;
  type: 'strong' | 'potential' | 'related';
  match: string;
  description: string;
  requirements: string[];
  gaps: string[];
}

const CareerAssistant: React.FC<CareerAssistantProps> = ({ user, onCareerSelect }) => {
  const [selectedCareer, setSelectedCareer] = useState<string | null>(null);
  const [showAnalysis, setShowAnalysis] = useState(false);

  // 基于用户信息生成职业推荐
  const careerOptions: CareerOption[] = [
    {
      id: 'frontend',
      title: 'Web前端开发工程师',
      type: 'strong',
      match: '小程序前端经验',
      description: '负责网站和Web应用的用户界面开发，使用现代前端框架构建交互式用户体验。',
      requirements: ['HTML/CSS/JavaScript', 'Vue.js或React框架', '响应式设计', 'Git版本控制'],
      gaps: ['缺少现代前端框架（Vue.js/React）实践经验', '需要更多完整的Web项目案例']
    },
    {
      id: 'miniprogram',
      title: '小程序开发工程师',
      type: 'potential',
      match: '项目经历',
      description: '专注于微信小程序、支付宝小程序等移动端轻应用的开发和维护。',
      requirements: ['小程序开发框架', 'JavaScript/TypeScript', '移动端UI设计', '后端接口对接'],
      gaps: ['需要更多小程序框架深度应用', '缺少商业级小程序项目经验']
    },
    {
      id: 'testing',
      title: '软件测试工程师',
      type: 'related',
      match: '计算机专业背景',
      description: '负责软件产品的质量保证，包括功能测试、性能测试和自动化测试。',
      requirements: ['测试理论基础', '自动化测试工具', 'Bug管理流程', '编程基础'],
      gaps: ['缺少系统性测试理论学习', '需要掌握自动化测试工具']
    }
  ];

  const handleCareerSelect = (careerId: string) => {
    setSelectedCareer(careerId);
    setShowAnalysis(true);
    if (onCareerSelect) {
      onCareerSelect(careerId);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'strong': return '⭐';
      case 'potential': return '🌟';
      case 'related': return '💡';
      default: return '📋';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'strong': return '强力推荐';
      case 'potential': return '潜力推荐';
      case 'related': return '相关推荐';
      default: return '推荐';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'strong': return 'from-green-500 to-emerald-500';
      case 'potential': return 'from-blue-500 to-cyan-500';
      case 'related': return 'from-purple-500 to-pink-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const selectedCareerData = careerOptions.find(c => c.id === selectedCareer);

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* 页面标题 */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
          求职升学助手
        </h1>
        <p className="text-gray-600 text-lg">
          基于你的简历内容，为你精准推荐最适合的职业方向
        </p>
      </div>

      {!showAnalysis ? (
        <>
          {/* 用户信息概览 */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <i className="fas fa-user-graduate text-blue-500 mr-2"></i>
              个人信息概览
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center">
                <span className="text-gray-500 mr-2">姓名：</span>
                <span className="font-medium">{user?.name || '张同学'}</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-500 mr-2">学校：</span>
                <span className="font-medium">{user?.university || '清华大学'}</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-500 mr-2">专业：</span>
                <span className="font-medium">计算机科学与技术</span>
              </div>
            </div>
            <div className="mt-4">
              <span className="text-gray-500 mr-2">项目经历：</span>
              <span className="font-medium">校园失物招领小程序</span>
            </div>
          </div>

          {/* 职业推荐卡片 */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
              <i className="fas fa-bullseye text-purple-500 mr-2"></i>
              为你推荐的职业方向
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {careerOptions.map((career) => (
                <div
                  key={career.id}
                  onClick={() => handleCareerSelect(career.id)}
                  className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 border-2 border-transparent hover:border-blue-200"
                >
                  <div className={`bg-gradient-to-r ${getTypeColor(career.type)} p-4 rounded-t-xl`}>
                    <div className="flex items-center justify-between text-white">
                      <span className="text-lg font-semibold">
                        {getTypeIcon(career.type)} {getTypeLabel(career.type)}
                      </span>
                      <i className="fas fa-arrow-right"></i>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-3">
                      {career.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {career.description}
                    </p>
                    <div className="bg-blue-50 rounded-lg p-3">
                      <span className="text-xs text-blue-600 font-medium">匹配原因：</span>
                      <p className="text-sm text-blue-700 mt-1">{career.match}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        /* 职业分析结果 */
        <div className="space-y-6">
          {/* 选择确认 */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6">
            <div className="flex items-center mb-4">
              <div className="bg-green-500 rounded-full p-2 mr-3">
                <i className="fas fa-check text-white"></i>
              </div>
              <h2 className="text-xl font-bold text-green-800">
                优秀的选择！你选择了：{selectedCareerData?.title}
              </h2>
            </div>
            <p className="text-green-700">
              这是一个前景广阔的岗位，让我们以这个岗位的专业要求来重新审视你的简历。
            </p>
          </div>

          {/* 能力分析 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 优势分析 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <i className="fas fa-thumbs-up text-green-500 mr-2"></i>
                你的优势
              </h3>
              <div className="space-y-3">
                <div className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                  <span className="text-gray-700">基础素质扎实，计算机专业背景</span>
                </div>
                <div className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                  <span className="text-gray-700">有实际项目开发经验</span>
                </div>
                <div className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                  <span className="text-gray-700">具备前端开发基础认知</span>
                </div>
              </div>
            </div>

            {/* 待提升分析 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <i className="fas fa-exclamation-triangle text-orange-500 mr-2"></i>
                需要提升的地方
              </h3>
              <div className="space-y-3">
                {selectedCareerData?.gaps.map((gap, index) => (
                  <div key={index} className="flex items-start">
                    <i className="fas fa-arrow-up text-orange-500 mt-1 mr-2"></i>
                    <span className="text-gray-700">{gap}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 解决方案推荐 */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
              <i className="fas fa-lightbulb text-yellow-500 mr-2"></i>
              提升建议
            </h3>
            <p className="text-gray-700 mb-4">
              为了让你的简历在众多"Web前端"求职者中脱颖而出，我建议你立刻进入 
              <span className="font-bold text-blue-600"> [实践毕设助手]</span>，
              我已经为你筛选了几个能够完美弥补这项短板的实践项目。
            </p>
            <button
              onClick={() => window.location.href = '/project/recommend'}
              className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center"
            >
              <i className="fas fa-rocket mr-2"></i>
              进入实践毕设助手
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareerAssistant;