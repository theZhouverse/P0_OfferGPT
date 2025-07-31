import React from 'react';
import { User } from '../../types';

interface TemplateSelectionProps {
  user: User | null;
  onTemplateSelect: (templateId: string) => void;
  onBack: () => void;
  hideBackButton?: boolean;
}

const TemplateSelection: React.FC<TemplateSelectionProps> = ({ user, onTemplateSelect, onBack, hideBackButton = false }) => {
  const templates = [
    {
      id: 'modern',
      name: '现代设计',
      subtitle: '现代简约模板',
      description: '简洁现代的设计风格，适合互联网和科技行业，突出个人技能和项目经验',
      icon: '🎨',
      color: 'from-blue-500 to-purple-600',
      features: ['适合各类专业', '突出技能和项目经验']
    },
    {
      id: 'classic',
      name: '经典布局',
      subtitle: '经典商务模板',
      description: '传统商务风格，适合金融、咨询等传统行业，注重教育背景和工作经历',
      icon: '📄',
      color: 'from-gray-600 to-gray-800',
      features: ['传统商务风格', '重视教育背景和经历']
    },
    {
      id: 'creative',
      name: '创意设计',
      subtitle: '创意个性模板',
      description: '富有创意的设计元素，适合设计、媒体等创意行业，展现个人创造力',
      icon: '✨',
      color: 'from-orange-500 to-pink-600',
      features: ['富有创意元素', '展现个人创造力']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* 主要内容 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 标题区域 */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <i className="fas fa-palette mr-2"></i>
            选择你的简历模板
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            选择你的简历模板
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            选择最适合你的简历模板，我们为不同行业和职位精心设计了多种风格
          </p>
        </div>

        {/* 提示信息 */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6 mb-8 max-w-4xl mx-auto">
          <div className="flex items-start">
            <div className="bg-blue-500 p-2 rounded-lg mr-4 flex-shrink-0">
              <i className="fas fa-lightbulb text-white"></i>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                让我们为你推荐一个适合你的简历模板
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                我们分析了数千份成功简历，为不同专业和行业设计了最优的模板。在你填写基本信息后，我们会根据你的专业和求职意向为你推荐最合适的模板。
              </p>
              <div className="mt-3 text-yellow-700 text-sm">
                <i className="fas fa-star mr-1"></i>
                选择合适的模板可以让你的简历脱颖而出，获得更多面试机会！
              </div>
            </div>
          </div>
        </div>

        {/* 模板选择网格 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {templates.map((template) => (
            <div
              key={template.id}
              className="group cursor-pointer transform hover:scale-105 hover:shadow-2xl transition-all duration-300"
              onClick={() => onTemplateSelect(template.id)}
            >
              {/* 模板卡片 */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden h-96">
                {/* 卡片头部 */}
                <div className={`h-32 bg-gradient-to-r ${template.color} relative`}>
                  <div className="absolute inset-0 bg-black/10"></div>
                  <div className="absolute top-6 left-6">
                    <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl">
                      <span className="text-3xl">{template.icon}</span>
                    </div>
                  </div>
                  
                  {/* 推荐标签 */}
                  {template.id === 'modern' && (
                    <div className="absolute top-4 right-4">
                      <div className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold">
                        推荐
                      </div>
                    </div>
                  )}
                </div>

                {/* 卡片内容 */}
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {template.name}
                    </h3>
                    <p className="text-sm text-gray-500 font-medium">
                      {template.subtitle}
                    </p>
                  </div>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {template.description}
                  </p>
                  
                  {/* 特性列表 */}
                  <div className="space-y-2">
                    {template.features.map((feature, index) => (
                      <div key={index} className="flex items-center text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  {/* 选择按钮 */}
                  <div className="mt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-blue-600 text-sm font-medium">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></div>
                        点击选择
                      </div>
                      <i className="fas fa-arrow-right text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all duration-300"></i>
                    </div>
                  </div>
                </div>
              </div>

              {/* 悬停效果 */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* 底部提示 */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center bg-gray-50 text-gray-700 px-6 py-3 rounded-full text-sm">
            <i className="fas fa-info-circle mr-2"></i>
            选择模板后，你可以随时在编辑器中更换其他模板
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