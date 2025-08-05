import React from 'react';
import { User } from '../../types';

interface UserHomePageProps {
  user: User | null;
  onEnterResumeWorkshop: () => void;
  onLogout: () => void;
  unlockedFeatures: string[];
}

const UserHomePage: React.FC<UserHomePageProps> = ({ user, onEnterResumeWorkshop, onLogout, unlockedFeatures }) => {
  const features = [
    {
      id: 'resume-workshop',
      title: 'AI简历优化',
      subtitle: '让简历脱颖而出',
      description: 'AI智能分析与优化，提升简历竞争力',
      icon: '📄',
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'bg-gradient-to-br from-blue-50 to-indigo-100',
      available: true,
      onClick: onEnterResumeWorkshop
    },
    {
      id: 'practice-space',
      title: '实践空间',
      subtitle: '项目实战训练',
      description: '真实项目场景，提升实战能力',
      icon: '💻',
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-gradient-to-br from-green-50 to-emerald-100',
      available: unlockedFeatures.includes('practice-space'),
      onClick: () => {
        if (unlockedFeatures.includes('practice-space')) {
          window.open('/practice', '_blank');
        }
      }
    },
    {
      id: 'job-navigation',
      title: '求职导航',
      subtitle: '职业规划指导',
      description: '个性化职业路径规划与求职策略',
      icon: '🧭',
      color: 'from-purple-500 to-violet-600',
      bgColor: 'bg-gradient-to-br from-purple-50 to-violet-100',
      available: unlockedFeatures.includes('job-navigation'),
      onClick: () => {
        if (unlockedFeatures.includes('job-navigation')) {
          window.open('/job-navigation', '_blank');
        }
      }
    },
    {
      id: 'thesis-inspiration',
      title: '毕设灵感',
      subtitle: '创意与指导',
      description: '毕业设计创意启发与技术指导',
      icon: '💡',
      color: 'from-orange-500 to-red-600',
      bgColor: 'bg-gradient-to-br from-orange-50 to-red-100',
      available: unlockedFeatures.includes('thesis-inspiration'),
      onClick: () => {
        if (unlockedFeatures.includes('thesis-inspiration')) {
          window.open('/thesis', '_blank');
        }
      }
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800">
      <main className="pt-16">

      {/* 主横幅区域 */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              心中所想，
              <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                世界可见
              </span>
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8 leading-relaxed">
              让OfferGPT为您的求职之路保驾护航，从简历优化到面试准备，全方位提升您的竞争力
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onEnterResumeWorkshop}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                开始优化简历
              </button>
              <button className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold border border-white/30 hover:bg-white/30 transition-all duration-300">
                了解更多
              </button>
            </div>
          </div>
        </div>
        
        {/* 装饰性背景元素 */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-pink-400/20 to-orange-600/20 rounded-full blur-3xl"></div>
      </div>

      {/* 功能介绍区域 */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              AI深度赋能，让简历与众不同的智能解决方案
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              从简历优化到职业规划，我们为您提供全方位的求职支持
            </p>
          </div>

          {/* 功能卡片网格 - 1-2-1布局 */}
          <div className="space-y-8 max-w-6xl mx-auto">
            {/* 第一行：简历工坊 - 长卡片 */}
            <div 
              className="relative group cursor-pointer transform hover:scale-105 hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 rounded-2xl overflow-hidden"
              onClick={features[0].onClick}
            >
              <div className="p-8 h-64 relative">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-2">
                      {features[0].title}
                    </h3>
                    <p className="text-purple-200 font-medium text-lg">
                      {features[0].subtitle}
                    </p>
                  </div>
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full p-3">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="relative z-10 bg-white/10 backdrop-blur-sm rounded-xl p-4 w-2/3 h-24">
                    <div className="flex gap-2 mb-2">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-1/4 h-12 bg-white/20 rounded-lg"></div>
                      <div className="w-3/4 space-y-1">
                        <div className="h-2 bg-white/20 rounded w-full"></div>
                        <div className="h-2 bg-white/20 rounded w-5/6"></div>
                        <div className="h-2 bg-white/20 rounded w-4/6"></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end space-y-4">
                    <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium">
                      立即体验
                      <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <div className="flex items-center text-purple-200 text-sm">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      AI智能分析
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 第二行：实践空间 + 求职导航 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* 实践空间 - 小卡片 */}
              <div className="relative group cursor-not-allowed transition-all duration-300 bg-gradient-to-br from-purple-800 via-indigo-800 to-purple-900 rounded-2xl overflow-hidden">
                <div className="p-6 h-80 relative">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">
                        {features[1].title}
                      </h3>
                      <p className="text-purple-200 font-medium text-sm">
                        {features[1].subtitle}
                      </p>
                    </div>
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-full p-2">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                      </svg>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="bg-white/10 rounded-lg p-2 aspect-[3/4] flex flex-col">
                        <div className="h-1/3 bg-white/20 rounded mb-1"></div>
                        <div className="space-y-1 flex-grow">
                          <div className="h-1 bg-white/20 rounded w-full"></div>
                          <div className="h-1 bg-white/20 rounded w-5/6"></div>
                          <div className="h-1 bg-white/20 rounded w-4/6"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center px-3 py-2 rounded-full bg-purple-700/50 text-purple-200 text-xs font-medium">
                      <svg className="mr-1 w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      即将开放
                    </div>
                    <div className="flex items-center text-purple-200 text-xs">
                      <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                      300+模板
                    </div>
                  </div>
                  
                  {/* 锁定遮罩 */}
                  <div className="absolute inset-0 bg-purple-900/70 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-purple-700 rounded-full flex items-center justify-center mb-3 mx-auto">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                      <p className="text-white font-medium">敬请期待</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* 求职导航 - 大卡片 */}
              <div className="relative group cursor-not-allowed transition-all duration-300 bg-gradient-to-br from-indigo-900 via-purple-900 to-purple-800 rounded-2xl overflow-hidden">
                <div className="p-6 h-80 relative">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">
                        {features[2].title}
                      </h3>
                      <p className="text-purple-200 font-medium text-sm">
                        {features[2].subtitle}
                      </p>
                    </div>
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-2">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                      </svg>
                    </div>
                  </div>
                  
                  <div className="relative z-10 flex items-center justify-center h-40 mb-4">
                    <div className="relative w-24 h-24">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full blur-xl opacity-50"></div>
                      <div className="absolute inset-2 bg-purple-800 rounded-full"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <svg className="w-12 h-12 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center px-3 py-2 rounded-full bg-purple-700/50 text-purple-200 text-xs font-medium">
                      <svg className="mr-1 w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      即将开放
                    </div>
                    <div className="flex items-center text-purple-200 text-xs">
                      <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      智能规划
                    </div>
                  </div>
                  
                  {/* 锁定遮罩 */}
                  <div className="absolute inset-0 bg-purple-900/70 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-purple-700 rounded-full flex items-center justify-center mb-3 mx-auto">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                      <p className="text-white font-medium">敬请期待</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 第三行：毕设灵感 - 长卡片 */}
            <div className="relative group cursor-not-allowed transition-all duration-300 bg-gradient-to-br from-indigo-900 via-purple-900 to-purple-800 rounded-2xl overflow-hidden">
              <div className="p-8 h-64 relative">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-2">
                      {features[3].title}
                    </h3>
                    <p className="text-purple-200 font-medium text-lg">
                      {features[3].subtitle}
                    </p>
                  </div>
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-full p-3">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex h-24 w-2/3">
                    <div className="w-1/3 bg-white/10 rounded-l-lg p-2 space-y-1">
                      <div className="h-4 bg-white/20 rounded w-full"></div>
                      <div className="h-2 bg-white/20 rounded w-5/6"></div>
                      <div className="h-2 bg-white/20 rounded w-4/6"></div>
                      <div className="h-2 bg-white/20 rounded w-full"></div>
                    </div>
                    <div className="w-2/3 bg-white/5 rounded-r-lg p-2">
                      <div className="flex justify-end mb-1">
                        <div className="flex space-x-1">
                          <div className="w-3 h-3 bg-white/10 rounded"></div>
                          <div className="w-3 h-3 bg-white/10 rounded"></div>
                          <div className="w-3 h-3 bg-white/10 rounded"></div>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="h-2 bg-white/10 rounded w-full"></div>
                        <div className="h-2 bg-white/10 rounded w-5/6"></div>
                        <div className="h-2 bg-white/10 rounded w-full"></div>
                        <div className="h-2 bg-white/10 rounded w-4/6"></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end space-y-4">
                    <div className="inline-flex items-center px-6 py-3 rounded-full bg-purple-700/50 text-purple-200 text-sm font-medium">
                      <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      即将开放
                    </div>
                    <div className="flex items-center text-purple-200 text-sm">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                      创意生成
                    </div>
                  </div>
                </div>
                
                {/* 锁定遮罩 */}
                <div className="absolute inset-0 bg-purple-900/70 backdrop-blur-sm flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-purple-700 rounded-full flex items-center justify-center mb-4 mx-auto">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <p className="text-white font-medium text-lg">敬请期待</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 企业服务区域 */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              企业级的一站式智能内容解决方案
            </h2>
            <p className="text-xl text-gray-600">
              为企业提供专业的AI内容生成和管理服务
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">智能内容生成</h3>
              <p className="text-gray-600">基于先进AI技术，快速生成高质量的营销内容、产品描述等</p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">效率提升</h3>
              <p className="text-gray-600">显著提高内容创作效率，降低人力成本，提升工作质量</p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">定制化服务</h3>
              <p className="text-gray-600">根据企业需求提供个性化解决方案，满足不同行业特点</p>
            </div>
          </div>

          <div className="text-center">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg transition-all duration-300">
              了解企业服务
            </button>
          </div>
        </div>
      </div>

      {/* 产品介绍区域 */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                想明白什么，让AI帮你做出来
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                无论是简历优化、职业规划还是面试准备，我们的AI助手都能为您提供专业的指导和建议。
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg text-gray-700">智能简历分析与优化建议</span>
                </div>
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg text-gray-700">个性化职业发展路径规划</span>
                </div>
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg text-gray-700">模拟面试与实时反馈</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">AI智能助手</h3>
                  <p className="text-gray-600">24/7在线为您服务</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </main>

      {/* 页脚 */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* 产品 */}
            <div>
              <h3 className="text-lg font-semibold mb-6">产品</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">简历工坊</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">AI面试</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">职业分析</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">实践空间</a></li>
              </ul>
            </div>

            {/* 解决方案 */}
            <div>
              <h3 className="text-lg font-semibold mb-6">解决方案</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">企业服务</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">教育机构</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">个人用户</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">API接口</a></li>
              </ul>
            </div>

            {/* 资源 */}
            <div>
              <h3 className="text-lg font-semibold mb-6">资源</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">帮助中心</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">开发文档</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">博客</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">社区</a></li>
              </ul>
            </div>

            {/* 公司 */}
            <div>
              <h3 className="text-lg font-semibold mb-6">公司</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">关于我们</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">联系我们</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">隐私政策</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">服务条款</a></li>
              </ul>
            </div>
          </div>

          {/* 底部版权信息 */}
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center mb-4 md:mb-0">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-sm">O</span>
                </div>
                <span className="text-xl font-bold">OfferGPT</span>
              </div>
              
              <div className="flex items-center space-x-6">
                <span className="text-gray-400 text-sm">© 2024 OfferGPT. 保留所有权利.</span>
                <div className="flex space-x-4">
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                    </svg>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                    </svg>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* 装饰性背景元素 */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
        <div className="absolute top-3/4 left-1/3 w-48 h-48 bg-pink-200/20 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default UserHomePage;