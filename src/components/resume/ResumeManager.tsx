import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { resumeAPI } from '../../services/api';
import AiAvatar from '../assistant/AiAvatar';

interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  duration: string;
}

interface ResumeData {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    university: string;
    major: string;
  };
  projects: Project[];
  awards: string[];
}

interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  preview: string;
  style: 'modern' | 'classic' | 'creative';
}

interface ResumeManagerProps {
  onResumeUpdate?: (resumeData: ResumeData) => void;
}

type WorkflowStep = 'welcome' | 'template-selection' | 'resume-editing';

const ResumeManager: React.FC<ResumeManagerProps> = ({ onResumeUpdate }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<WorkflowStep>('welcome');
  const [selectedTemplate, setSelectedTemplate] = useState<ResumeTemplate | null>(null);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [templates, setTemplates] = useState<ResumeTemplate[]>([]);
  const [loading, setLoading] = useState(true);

  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      name: '张同学',
      email: '',
      phone: '',
      university: '清华大学',
      major: '计算机科学与技术'
    },
    projects: [
      {
        id: '1',
        name: '校园失物招领小程序',
        description: '基于微信小程序开发的校园失物招领平台，实现物品发布、搜索、认领等功能',
        technologies: ['微信小程序', 'JavaScript', 'CSS'],
        duration: '2023.09 - 2023.11'
      }
    ],
    awards: [
      '校级三好学生',
      '程序设计竞赛三等奖'
    ]
  });

  const [showUpdateNotification, setShowUpdateNotification] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // 默认简历模板数据（作为fallback）
  const defaultTemplates: ResumeTemplate[] = [
    {
      id: 'modern',
      name: '现代简约模板',
      description: '简洁现代的设计风格，适合技术类岗位，突出项目经验和技能',
      preview: '🎨 现代设计',
      style: 'modern'
    },
    {
      id: 'classic',
      name: '经典商务模板',
      description: '传统商务风格，适合正式场合，布局清晰专业',
      preview: '📋 经典布局',
      style: 'classic'
    },
    {
      id: 'creative',
      name: '创意个性模板',
      description: '富有创意的设计元素，适合设计类或创新型岗位',
      preview: '✨ 创意设计',
      style: 'creative'
    }
  ];

  // 从API获取简历模板数据
  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        setLoading(true);
        const templatesData = await resumeAPI.getTemplates();
        setTemplates(templatesData.templates || defaultTemplates);
      } catch (error) {
        console.error('Failed to fetch resume templates:', error);
        setTemplates(defaultTemplates);
      } finally {
        setLoading(false);
      }
    };
    fetchTemplates();
  }, []);

  // 处理步骤切换
  const handleStepChange = (step: WorkflowStep) => {
    setIsAiTyping(true);
    setTimeout(() => {
      setCurrentStep(step);
      setIsAiTyping(false);
    }, 1500);
  };

  // 处理模板选择
  const handleTemplateSelect = (template: ResumeTemplate) => {
    setSelectedTemplate(template);
    setIsAiTyping(true);
    setTimeout(() => {
      setCurrentStep('resume-editing');
      setIsAiTyping(false);
    }, 2000);
  };

  // 渲染第一步：欢迎界面
  const renderWelcomeStep = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">欢迎来到简历助手</h1>
          <p className="text-lg text-gray-600">让智能助手小O帮你打造完美简历</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-start space-x-6">
            <div className="flex-shrink-0">
              <AiAvatar isTyping={isAiTyping} />
            </div>
            <div className="flex-1">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                  <span className="text-2xl mr-2">👋</span>
                  你好！我是智能助手小O
                </h3>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    欢迎来到简历助手！我检测到你在手机端选择的是"无简历模板"，
                    这意味着你还没有一份完整的简历。
                  </p>
                  <p>
                    不用担心！我会一步步引导你创建一份专业的简历。
                    首先，让我们为你选择一个合适的简历模板吧！
                  </p>
                  <p className="text-purple-600 font-medium">
                    💡 选择合适的模板是制作优秀简历的第一步，不同的模板适合不同的行业和岗位。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={() => handleStepChange('template-selection')}
            disabled={isAiTyping}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAiTyping ? (
              <span className="flex items-center">
                <i className="fas fa-spinner fa-spin mr-2"></i>
                小O正在准备...
              </span>
            ) : (
              <span className="flex items-center">
                <i className="fas fa-arrow-right mr-2"></i>
                开始选择简历模板
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );

  // 渲染第二步：模板选择界面
  const renderTemplateSelectionStep = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">选择你的简历模板</h1>
          <p className="text-lg text-gray-600">选择最适合你的简历风格</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-start space-x-6 mb-8">
            <div className="flex-shrink-0">
              <AiAvatar isTyping={isAiTyping} />
            </div>
            <div className="flex-1">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                  <span className="text-2xl mr-2">🎨</span>
                  让我们选择一个适合你的简历模板
                </h3>
                <div className="space-y-3 text-gray-700 leading-relaxed">
                  <p>
                    我为你准备了三种不同风格的简历模板，每种都有其独特的优势：
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong>现代简约</strong>：适合技术类岗位，突出技能和项目经验</li>
                    <li><strong>经典商务</strong>：适合传统行业，专业正式的布局</li>
                    <li><strong>创意个性</strong>：适合设计类岗位，展现你的创意思维</li>
                  </ul>
                  <p className="text-purple-600 font-medium">
                    💡 选择符合你目标岗位风格的模板，会让HR对你留下更好的第一印象！
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {loading ? (
              <div className="col-span-3 text-center py-8">
                <i className="fas fa-spinner fa-spin text-2xl text-purple-500 mb-4"></i>
                <p className="text-gray-600">正在加载模板...</p>
              </div>
            ) : (
              templates.map((template) => (
              <div
                key={template.id}
                className="border-2 border-gray-200 rounded-xl p-6 hover:border-purple-400 hover:shadow-lg transition-all duration-300 cursor-pointer group"
                onClick={() => handleTemplateSelect(template)}
              >
                <div className="text-center mb-4">
                  <div className="text-6xl mb-4">{template.preview}</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{template.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{template.description}</p>
                </div>
                <div className="text-center">
                  <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    选择此模板
                  </button>
                </div>
              </div>
            ))
            )}
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={() => handleStepChange('welcome')}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <i className="fas fa-arrow-left mr-2"></i>
            返回上一步
          </button>
        </div>
      </div>
    </div>
  );

  // 智能检测项目完成并自动更新简历
  const detectProjectCompletion = () => {
    // 模拟检测到用户完成了Vue3项目
    const newProject: Project = {
      id: '2',
      name: '基于Vue3和Element-Plus的后台管理系统',
      description: '构建企业级后台管理系统，包含用户权限管理、数据表格操作、图表可视化等核心功能。采用Vue3 Composition API，结合Element-Plus组件库，实现响应式布局和路由守卫。项目涵盖前端工程化、状态管理、API接口调用等现代Web开发技术栈。',
      technologies: ['Vue3', 'Element-Plus', 'TypeScript', 'Axios', 'Vue Router', 'Pinia', 'Vite'],
      duration: '2024.01 - 2024.02'
    };

    const updatedResumeData = {
      ...resumeData,
      projects: [...resumeData.projects, newProject]
    };

    setResumeData(updatedResumeData);
    setShowUpdateNotification(true);
    
    if (onResumeUpdate) {
      onResumeUpdate(updatedResumeData);
    }

    // 3秒后隐藏通知
    setTimeout(() => {
      setShowUpdateNotification(false);
    }, 3000);
  };

  // 渲染第三步：简历编辑界面
  const renderResumeEditingStep = () => (
    <div className="space-y-6">
      {/* 更新通知 */}
      {showUpdateNotification && (
        <div className="fixed top-4 right-4 bg-green-500 text-white p-4 rounded-lg shadow-lg z-50 animate-slide-in-right">
          <div className="flex items-center">
            <i className="fas fa-check-circle mr-2"></i>
            <span>简历已自动更新！新增Vue3项目经历</span>
          </div>
        </div>
      )}

      {/* 智能助手小O的提示 */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6">
        <div className="flex items-start">
          <div className="flex-shrink-0 mr-4">
            <AiAvatar isTyping={false} />
          </div>
          <div className="flex-1">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                <span className="text-2xl mr-2">🎉</span>
                恭喜！你的简历模板已设置完成
              </h3>
              <p className="text-gray-700 mb-4">
                你选择了<strong className="text-purple-600">{selectedTemplate?.name}</strong>模板。
                现在我检测到你深度参与的实践项目是【基于Vue3和Element-Plus的后台管理系统项目】。
                一次完整的项目经历，不仅要会做，更要会说。为了将它完美地呈现在你的简历上，
                我已经为你准备了专业的项目描述。
              </p>
              <button
                onClick={detectProjectCompletion}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-300"
              >
                <i className="fas fa-magic mr-2"></i>
                一键更新简历
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 简历预览 */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-800">简历预览</h2>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span>当前模板：</span>
            <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded">
              {selectedTemplate?.name}
            </span>
            <button
              onClick={() => handleStepChange('template-selection')}
              className="text-purple-600 hover:text-purple-800 ml-2"
            >
              <i className="fas fa-edit mr-1"></i>
              更换模板
            </button>
          </div>
        </div>
        {renderResumePreview()}
      </div>
    </div>
  );

  const handleExport = async (format: 'pdf' | 'word' | 'image') => {
    setIsExporting(true);
    
    // 模拟导出过程
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // 创建下载链接（模拟）
    const fileName = `${resumeData.personalInfo.name}_简历.${format === 'word' ? 'docx' : format}`;
    
    // 实际项目中这里会调用真实的导出API
    console.log(`导出${format}格式简历: ${fileName}`);
    
    setIsExporting(false);
    
    // 显示成功提示
    alert(`简历已成功导出为${format.toUpperCase()}格式！`);
  };

  const renderResumePreview = () => (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
      {/* 个人信息 */}
      <div className="border-b border-gray-200 pb-6 mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{resumeData.personalInfo.name}</h1>
        <div className="grid grid-cols-2 gap-4 text-gray-600">
          <div className="flex items-center">
            <i className="fas fa-envelope mr-2 text-blue-500"></i>
            {resumeData.personalInfo.email || '待补充'}
          </div>
          <div className="flex items-center">
            <i className="fas fa-university mr-2 text-green-500"></i>
            {resumeData.personalInfo.university}
          </div>
          <div className="flex items-center">
            <i className="fas fa-phone mr-2 text-purple-500"></i>
            {resumeData.personalInfo.phone || '待补充'}
          </div>
          <div className="flex items-center">
            <i className="fas fa-graduation-cap mr-2 text-orange-500"></i>
            {resumeData.personalInfo.major}
          </div>
        </div>
      </div>

      {/* 项目经历 */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 border-l-4 border-blue-500 pl-3">
          项目经历
        </h2>
        <div className="space-y-4">
          {resumeData.projects.map((project, index) => (
            <div 
              key={project.id} 
              className={`border border-gray-200 rounded-lg p-4 ${
                index === resumeData.projects.length - 1 && showUpdateNotification 
                  ? 'border-green-400 bg-green-50 animate-pulse' 
                  : ''
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-gray-800">{project.name}</h3>
                <span className="text-sm text-gray-500">{project.duration}</span>
              </div>
              <p className="text-gray-700 mb-3 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, techIndex) => (
                  <span 
                    key={techIndex} 
                    className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 奖项荣誉 */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 border-l-4 border-green-500 pl-3">
          奖项荣誉
        </h2>
        <ul className="space-y-2">
          {resumeData.awards.map((award, index) => (
            <li key={index} className="flex items-center text-gray-700">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
              {award}
            </li>
          ))}
        </ul>
      </div>

      {/* 导出按钮 */}
      <div className="flex space-x-4 pt-6 border-t border-gray-200">
        <button 
          onClick={() => handleExport('pdf')}
          disabled={isExporting}
          className="flex-1 bg-red-500 text-white py-3 px-4 rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <i className="fas fa-file-pdf mr-2"></i>
          {isExporting ? '导出中...' : '导出PDF格式'}
        </button>
        <button 
          onClick={() => handleExport('word')}
          disabled={isExporting}
          className="flex-1 bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <i className="fas fa-file-word mr-2"></i>
          {isExporting ? '导出中...' : '导出Word格式'}
        </button>
        <button 
          onClick={() => handleExport('image')}
          disabled={isExporting}
          className="flex-1 bg-purple-500 text-white py-3 px-4 rounded-lg hover:bg-purple-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <i className="fas fa-image mr-2"></i>
          {isExporting ? '导出中...' : '导出图片格式'}
        </button>
      </div>
    </div>
  );

  return (
    <div>
      {currentStep === 'welcome' && renderWelcomeStep()}
      {currentStep === 'template-selection' && renderTemplateSelectionStep()}
      {currentStep === 'resume-editing' && renderResumeEditingStep()}
    </div>
  );
};

export default ResumeManager;