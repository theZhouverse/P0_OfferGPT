import React, { useState } from 'react';
import { User, Project, ResumeData } from '../../types';

interface ResumeManagerProps {
  user: User;
  onResumeUpdate?: (resumeData: ResumeData) => void;
}

const ResumeManager: React.FC<ResumeManagerProps> = ({ user, onResumeUpdate }) => {
  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      name: user.name,
      university: user.university,
      email: user.email || '',
      phone: '',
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
          <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-full p-3 mr-4">
            <i className="fas fa-robot text-white text-lg"></i>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-800 mb-2">智能助手小O</h3>
            <p className="text-gray-700 mb-4">
              检测到你深度参与的实践项目是【基于Vue3和Element-Plus的后台管理系统项目】。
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

      {/* 简历预览 */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">简历预览</h2>
        {renderResumePreview()}
      </div>
    </div>
  );
};

export default ResumeManager;