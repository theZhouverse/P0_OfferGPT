import React, { useState } from 'react';
import { User } from '../../types';

interface TemplateSelectionProps {
  user: User | null;
  onTemplateSelect: (templateId: string, userInfo: UserInfo) => void;
  onBack: () => void;
  hideBackButton?: boolean;
}

export interface UserInfo {
  name: string;
  major: string;
  phone: string;
  email: string;
  university: string;
  targetPosition: string;
}

const TemplateSelection: React.FC<TemplateSelectionProps> = ({ user, onTemplateSelect, onBack, hideBackButton = false }) => {
  const [userInfo, setUserInfo] = useState<UserInfo>({
    name: user?.name || '',
    major: '',
    phone: '',
    email: '',
    university: user?.university || '',
    targetPosition: ''
  });

  const [isGenerating, setIsGenerating] = useState(false);

  const handleInputChange = (field: keyof UserInfo, value: string) => {
    setUserInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleGenerateTemplate = async () => {
    // 验证必填字段
    if (!userInfo.name || !userInfo.major || !userInfo.phone || !userInfo.email) {
      alert('请填写所有必填信息');
      return;
    }

    setIsGenerating(true);
    
    // 模拟AI生成过程
    setTimeout(() => {
      // 根据专业推荐模板
      let recommendedTemplate = 'modern';
      const major = userInfo.major.toLowerCase();
      
      if (major.includes('设计') || major.includes('艺术') || major.includes('创意')) {
        recommendedTemplate = 'creative';
      } else if (major.includes('金融') || major.includes('会计') || major.includes('法律') || major.includes('管理')) {
        recommendedTemplate = 'classic';
      }
      
      setIsGenerating(false);
      onTemplateSelect(recommendedTemplate, userInfo);
    }, 2000);
  };

  const isFormValid = userInfo.name && userInfo.major && userInfo.phone && userInfo.email;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* 主要内容 */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 标题区域 */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <i className="fas fa-user-edit mr-2"></i>
            完善你的基本信息
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            让AI为你生成专属简历模板
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            填写你的基本信息，我们的AI将根据你的专业背景为你推荐最适合的简历模板
          </p>
        </div>

        {/* AI助手提示 */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6 mb-8">
          <div className="flex items-start">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-xl mr-4 flex-shrink-0">
              <i className="fas fa-robot text-white text-lg"></i>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                <span className="text-xl mr-2">🎯</span>
                AI智能模板推荐
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed mb-3">
                我们的AI分析了数万份成功简历，能够根据你的专业背景、求职意向智能推荐最适合的模板风格。
                不同专业有不同的简历重点，让我们为你量身定制！
              </p>
              <div className="flex items-center text-sm text-purple-600 font-medium">
                <i className="fas fa-magic mr-2"></i>
                填写信息后，AI将为你生成专属模板
              </div>
            </div>
          </div>
        </div>

        {/* 用户信息表单 */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200/50 p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 姓名 */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <i className="fas fa-user mr-2 text-blue-500"></i>
                姓名 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={userInfo.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="请输入你的姓名"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* 专业 */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <i className="fas fa-graduation-cap mr-2 text-purple-500"></i>
                专业 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={userInfo.major}
                onChange={(e) => handleInputChange('major', e.target.value)}
                placeholder="如：计算机科学与技术"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* 手机号 */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <i className="fas fa-phone mr-2 text-green-500"></i>
                手机号 <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                value={userInfo.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="请输入手机号"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* 邮箱 */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <i className="fas fa-envelope mr-2 text-orange-500"></i>
                邮箱 <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={userInfo.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="请输入邮箱地址"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* 学校 */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <i className="fas fa-university mr-2 text-indigo-500"></i>
                学校
              </label>
              <input
                type="text"
                value={userInfo.university}
                onChange={(e) => handleInputChange('university', e.target.value)}
                placeholder="请输入学校名称"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* 目标职位 */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <i className="fas fa-bullseye mr-2 text-pink-500"></i>
                目标职位
              </label>
              <input
                type="text"
                value={userInfo.targetPosition}
                onChange={(e) => handleInputChange('targetPosition', e.target.value)}
                placeholder="如：前端开发工程师"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          {/* 生成按钮 */}
          <div className="mt-8 text-center">
            <button
              onClick={handleGenerateTemplate}
              disabled={!isFormValid || isGenerating}
              className={`px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 transform ${
                isFormValid && !isGenerating
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg hover:scale-105'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isGenerating ? (
                <span className="flex items-center justify-center">
                  <i className="fas fa-spinner fa-spin mr-3"></i>
                  AI正在为你生成专属模板...
                </span>
              ) : (
                <span className="flex items-center justify-center">
                  <i className="fas fa-magic mr-3"></i>
                  生成我的专属简历模板
                </span>
              )}
            </button>
            
            {!isFormValid && (
              <p className="mt-3 text-sm text-gray-500">
                <i className="fas fa-info-circle mr-1"></i>
                请填写所有必填信息（标有 * 的字段）
              </p>
            )}
          </div>
        </div>

        {/* 底部提示 */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 border border-gray-200 rounded-xl p-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-center mb-3">
              <div className="bg-blue-100 p-2 rounded-full mr-3">
                <i className="fas fa-shield-alt text-blue-600"></i>
              </div>
              <h4 className="font-semibold text-gray-800">隐私保护承诺</h4>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              你的个人信息将被严格保护，仅用于AI模板推荐和简历生成。
              我们承诺不会泄露或滥用你的任何个人信息。
            </p>
            <div className="flex items-center justify-center mt-4 space-x-6 text-xs text-gray-500">
              <div className="flex items-center">
                <i className="fas fa-lock mr-1 text-green-500"></i>
                数据加密
              </div>
              <div className="flex items-center">
                <i className="fas fa-user-shield mr-1 text-blue-500"></i>
                隐私保护
              </div>
              <div className="flex items-center">
                <i className="fas fa-trash mr-1 text-purple-500"></i>
                可随时删除
              </div>
            </div>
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

export default TemplateSelection;