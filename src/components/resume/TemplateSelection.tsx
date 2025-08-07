import React, { useState } from 'react';
import { User } from '../../types';

interface TemplateSelectionProps {
  user: User | null;
  onTemplateSelect: (templateId: string, userInfo: UserInfo) => void;
  onBack: () => void;
  hideBackButton?: boolean;
  showDownloadPrompt?: boolean; // 新增属性
}

export interface UserInfo {
  name: string;
  major: string;
  phone: string;
  email: string;
  university: string;
  targetPosition: string;
}

const TemplateSelection: React.FC<TemplateSelectionProps> = ({ 
  user, 
  onTemplateSelect, 
  onBack, 
  hideBackButton = false,
  showDownloadPrompt = false 
}) => {
  const [userInfo, setUserInfo] = useState<UserInfo>({
    name: user?.name || '',
    major: '',
    phone: '',
    email: '',
    university: user?.university || '',
    targetPosition: ''
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [showTemplateDownload, setShowTemplateDownload] = useState(false);
  const [recommendedTemplate, setRecommendedTemplate] = useState('');

  const handleInputChange = (field: keyof UserInfo, value: string) => {
    setUserInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleGenerateTemplate = async () => {
    // 验证必填字段
    if (!userInfo.name || !userInfo.major || !userInfo.phone || !userInfo.email || !userInfo.targetPosition) {
      alert('请填写所有必填信息');
      return;
    }

    setIsGenerating(true);
    
    // 模拟AI生成过程
    setTimeout(() => {
      // 根据专业推荐模板
      let template = 'modern';
      const major = userInfo.major.toLowerCase();
      
      if (major.includes('设计') || major.includes('艺术') || major.includes('创意')) {
        template = 'creative';
      } else if (major.includes('金融') || major.includes('会计') || major.includes('法律') || major.includes('管理')) {
        template = 'classic';
      }
      
      setRecommendedTemplate(template);
      setIsGenerating(false);
      
      if (showDownloadPrompt) {
        // 显示模板下载界面
        setShowTemplateDownload(true);
      } else {
        // 直接跳转到编辑器
        onTemplateSelect(template, userInfo);
      }
    }, 2000);
  };

  const handleDownloadTemplate = () => {
    // 模拟下载模板
    alert(`正在下载${getTemplateName(recommendedTemplate)}模板...`);
    // 下载完成后跳转到上传页面
    setTimeout(() => {
      onTemplateSelect(recommendedTemplate, userInfo);
    }, 1000);
  };

  const getTemplateName = (templateId: string) => {
    const names: { [key: string]: string } = {
      'modern': '现代简约',
      'creative': '创意设计',
      'classic': '经典商务'
    };
    return names[templateId] || '现代简约';
  };

  const getTemplateDescription = (templateId: string) => {
    const descriptions: { [key: string]: string } = {
      'modern': '简洁现代的设计风格，适合技术类和互联网行业',
      'creative': '富有创意的视觉设计，适合设计师和创意工作者',
      'classic': '传统商务风格，适合金融、法律、管理等传统行业'
    };
    return descriptions[templateId] || '简洁现代的设计风格';
  };

  const isFormValid = userInfo.name && userInfo.major && userInfo.phone && userInfo.email && userInfo.targetPosition;

  if (showTemplateDownload) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* PC端左右分栏布局 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* 左侧：AI推荐说明和优势展示 */}
            <div className="space-y-8">
              {/* 标题区域 */}
              <div>
                <div className="text-6xl mb-6">🎯</div>
                <h1 className="text-4xl font-bold text-gray-800 mb-6 leading-tight">
                  为你推荐
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> 专属模板</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  基于你的专业背景，AI为你推荐了最适合的简历模板
                </p>
              </div>

              {/* AI推荐原理说明 */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-8">
                <div className="flex items-start">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 rounded-2xl mr-6 flex-shrink-0">
                    <i className="fas fa-brain text-white text-2xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                      <span className="text-2xl mr-3">🧠</span>
                      AI智能推荐原理
                    </h3>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      我们的AI系统分析了你的专业背景、目标职位和行业特点，
                      从数万份成功简历中筛选出最适合你的模板风格。
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center text-sm text-blue-700">
                        <i className="fas fa-check-circle mr-3"></i>
                        <span>专业背景匹配度分析</span>
                      </div>
                      <div className="flex items-center text-sm text-blue-700">
                        <i className="fas fa-check-circle mr-3"></i>
                        <span>行业招聘偏好研究</span>
                      </div>
                      <div className="flex items-center text-sm text-blue-700">
                        <i className="fas fa-check-circle mr-3"></i>
                        <span>ATS系统兼容性优化</span>
                      </div>
                      <div className="flex items-center text-sm text-blue-700">
                        <i className="fas fa-check-circle mr-3"></i>
                        <span>视觉效果与内容平衡</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 使用指南 */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-8">
                <div className="flex items-start">
                  <div className="text-yellow-500 mr-4 mt-1">
                    <i className="fas fa-lightbulb text-2xl"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-yellow-800 mb-4">使用指南</h3>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <div className="bg-yellow-200 text-yellow-800 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 flex-shrink-0">1</div>
                        <div>
                          <h4 className="font-semibold text-yellow-800 mb-1">下载专属模板</h4>
                          <p className="text-sm text-yellow-700">点击下载按钮，获取为你定制的简历模板文件</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="bg-yellow-200 text-yellow-800 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 flex-shrink-0">2</div>
                        <div>
                          <h4 className="font-semibold text-yellow-800 mb-1">编辑个人信息</h4>
                          <p className="text-sm text-yellow-700">使用Word/WPS打开模板，根据格式填写你的信息</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="bg-yellow-200 text-yellow-800 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 flex-shrink-0">3</div>
                        <div>
                          <h4 className="font-semibold text-yellow-800 mb-1">上传获取优化</h4>
                          <p className="text-sm text-yellow-700">保存后重新上传，获得AI深度优化建议</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>


            </div>

            {/* 右侧：模板展示和下载 */}
            <div className="bg-white rounded-3xl shadow-2xl p-8">
              {/* 推荐模板展示 */}
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  {getTemplateName(recommendedTemplate)}
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {getTemplateDescription(recommendedTemplate)}
                </p>
              </div>
              
              {/* 模板预览 - 增强版 */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 mb-8">
                <div className="bg-white rounded-xl p-8 border-2 border-dashed border-blue-300 mb-6">
                  <div className="text-center text-gray-500">
                    <div className="text-6xl mb-4">📄</div>
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">模板预览</h3>
                    <p className="text-gray-600 mb-4">专业设计，完美适配你的专业背景</p>
                    <div className="bg-gray-100 rounded-lg p-4 text-sm text-gray-500">
                      下载后可在Word/WPS中编辑
                    </div>
                  </div>
                </div>

                {/* 模板特点 - 网格布局 */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-4 flex items-center">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-green-600 font-bold">✓</span>
                    </div>
                    <span className="text-gray-700 font-medium">专业设计</span>
                  </div>
                  <div className="bg-white rounded-lg p-4 flex items-center">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-green-600 font-bold">✓</span>
                    </div>
                    <span className="text-gray-700 font-medium">ATS友好</span>
                  </div>
                  <div className="bg-white rounded-lg p-4 flex items-center">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-green-600 font-bold">✓</span>
                    </div>
                    <span className="text-gray-700 font-medium">易于编辑</span>
                  </div>
                  <div className="bg-white rounded-lg p-4 flex items-center">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-green-600 font-bold">✓</span>
                    </div>
                    <span className="text-gray-700 font-medium">行业适配</span>
                  </div>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="space-y-4">
                <button
                  onClick={handleDownloadTemplate}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-xl text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <span className="flex items-center justify-center">
                    <i className="fas fa-download mr-3"></i>
                    下载我的专属模板
                  </span>
                </button>
                
                <button
                  onClick={() => setShowTemplateDownload(false)}
                  className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl hover:bg-gray-200 transition-colors font-medium"
                >
                  <span className="flex items-center justify-center">
                    <i className="fas fa-redo mr-2"></i>
                    重新选择模板
                  </span>
                </button>
              </div>

              {/* 下载提示 */}
              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center text-blue-700">
                  <i className="fas fa-info-circle mr-2"></i>
                  <span className="text-sm font-medium">下载后即可开始编辑，完成后可重新上传获取AI优化建议</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* 返回按钮 */}
      {!hideBackButton && (
        <div className="p-6">
          <button 
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-gray-800 transition-colors bg-white px-4 py-2 rounded-lg shadow-sm hover:shadow-md">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>
      )}

      {/* 主要内容 */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* 标题区域 */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {showDownloadPrompt ? '填写基础信息，获取专属模板' : '让AI为你生成专属简历模板'}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {showDownloadPrompt 
              ? '填写你的基本信息，我们将为你推荐最适合的简历模板并提供下载'
              : '填写你的基本信息，我们的AI将根据你的专业背景为你推荐最适合的简历模板'
            }
          </p>
        </div>

        {/* AI助手提示 */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6 mb-6">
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
                {showDownloadPrompt ? '填写信息后，即可下载专属模板' : '填写信息后，AI将为你生成专属模板'}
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
                目标职位 <span className="text-red-500">*</span>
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
                  {showDownloadPrompt ? '生成并下载我的专属模板' : '生成我的专属简历模板'}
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