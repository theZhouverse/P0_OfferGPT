import React, { useState } from 'react';
import TemplateSelection, { UserInfo } from './TemplateSelection';
import ResumeEditor from './ResumeEditor';
import ResumeUpload from './ResumeUpload';
import { User } from '../../types';

interface ResumeWorkshopProps {
  user: User | null;
  onAnalysisComplete: (score: number) => void;
  onUnlockFeatures: () => void;
}

const ResumeWorkshop: React.FC<ResumeWorkshopProps> = ({ user, onAnalysisComplete, onUnlockFeatures }) => {
  const [currentView, setCurrentView] = useState<'choice' | 'template' | 'upload' | 'editor'>('choice');
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [hasResume, setHasResume] = useState<boolean | null>(null);

  const handleResumeChoice = (hasExistingResume: boolean) => {
    setHasResume(hasExistingResume);
    if (hasExistingResume) {
      // 有简历：直接跳转到上传页面
      setCurrentView('upload');
    } else {
      // 无简历：跳转到基础信息填写（模板选择页面）
      setCurrentView('template');
    }
  };

  const handleTemplateSelect = (templateId: string, userInfo: UserInfo) => {
    setSelectedTemplate(templateId);
    setUserInfo(userInfo);
    // 模板选择完成后，跳转到上传页面（用户需要根据模板制作简历后上传）
    setCurrentView('upload');
  };

  const handleUploadComplete = () => {
    // 上传完成后跳转到简历优化页面
    setCurrentView('editor');
  };

  const handleBackToChoice = () => {
    setCurrentView('choice');
    setHasResume(null);
  };

  const handleBackToTemplate = () => {
    setCurrentView('template');
  };

  const handleBackToUpload = () => {
    setCurrentView('upload');
  };

  const renderChoiceView = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* PC端左右分栏布局 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* 左侧：介绍和特色 */}
          <div className="space-y-8">
            <div>
              <div className="text-6xl mb-6">📄</div>
              <h1 className="text-5xl font-bold text-gray-800 mb-6 leading-tight">
                欢迎来到
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> 简历工坊</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                让AI助手帮你打造完美简历，从模板选择到内容优化，全程智能指导
              </p>
            </div>

            {/* 特色功能展示 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-white/50">
                <div className="text-2xl mb-2">🤖</div>
                <h3 className="font-semibold text-gray-800 mb-1">AI智能分析</h3>
                <p className="text-sm text-gray-600">深度解析简历结构和内容</p>
              </div>
              <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-white/50">
                <div className="text-2xl mb-2">📊</div>
                <h3 className="font-semibold text-gray-800 mb-1">多版本优化</h3>
                <p className="text-sm text-gray-600">生成多个专业优化版本</p>
              </div>
              <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-white/50">
                <div className="text-2xl mb-2">🎯</div>
                <h3 className="font-semibold text-gray-800 mb-1">精准匹配</h3>
                <p className="text-sm text-gray-600">根据岗位需求定制内容</p>
              </div>
              <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-white/50">
                <div className="text-2xl mb-2">⚡</div>
                <h3 className="font-semibold text-gray-800 mb-1">实时预览</h3>
                <p className="text-sm text-gray-600">即时查看优化效果</p>
              </div>
            </div>
          </div>

          {/* 右侧：选择卡片 */}
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">请选择你的情况</h2>
              <p className="text-gray-600">选择最适合你的简历优化路径</p>
            </div>

            <div className="space-y-6">
              <button
                onClick={() => handleResumeChoice(false)}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white p-8 rounded-2xl hover:shadow-xl transition-all duration-300 group transform hover:scale-105"
              >
                <div className="flex items-center justify-between">
                  <div className="text-left">
                    <div className="text-2xl font-bold mb-3 flex items-center">
                      🆕 我还没有简历
                    </div>
                    <div className="text-blue-100 text-sm leading-relaxed">
                      填写基础信息 → 获取专属模板 → 制作简历 → AI优化
                    </div>
                    <div className="mt-3 text-xs text-blue-200">
                      适合应届生和初次求职者
                    </div>
                  </div>
                  <div className="text-3xl group-hover:translate-x-2 transition-transform duration-300">→</div>
                </div>
              </button>

              <button
                onClick={() => handleResumeChoice(true)}
                className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white p-8 rounded-2xl hover:shadow-xl transition-all duration-300 group transform hover:scale-105"
              >
                <div className="flex items-center justify-between">
                  <div className="text-left">
                    <div className="text-2xl font-bold mb-3 flex items-center">
                      📋 我已经有简历了
                    </div>
                    <div className="text-green-100 text-sm leading-relaxed">
                      上传现有简历 → AI智能优化 → 获取多个优化版本
                    </div>
                    <div className="mt-3 text-xs text-green-200">
                      适合有工作经验的求职者
                    </div>
                  </div>
                  <div className="text-3xl group-hover:translate-x-2 transition-transform duration-300">→</div>
                </div>
              </button>
            </div>

            {/* 底部统计信息 */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600">10K+</div>
                  <div className="text-xs text-gray-500">成功案例</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">95%</div>
                  <div className="text-xs text-gray-500">满意度</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-600">24h</div>
                  <div className="text-xs text-gray-500">快速响应</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 overflow-hidden">
      {currentView === 'choice' && renderChoiceView()}
      
      {currentView === 'template' && (
        <TemplateSelection 
          user={user} 
          onTemplateSelect={handleTemplateSelect} 
          onBack={handleBackToChoice}
          hideBackButton={false}
          showDownloadPrompt={true} // 新增属性，显示下载模板提示
        />
      )}

      {currentView === 'upload' && (
        <div className="relative">
          <button 
            onClick={hasResume ? handleBackToChoice : handleBackToTemplate}
            className="absolute top-6 left-6 z-10 p-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            ← 返回
          </button>
          <ResumeUpload onUploadComplete={handleUploadComplete} />
        </div>
      )}

      {currentView === 'editor' && (
        <ResumeEditor 
          user={user} 
          onAnalysisComplete={onAnalysisComplete} 
          selectedTemplate={selectedTemplate}
          onUnlockFeatures={onUnlockFeatures}
          userInfo={userInfo}
          onBack={handleBackToUpload}
        />
      )}
    </div>
  );
};

export default ResumeWorkshop;