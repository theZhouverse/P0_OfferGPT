import React, { useState } from 'react';
import SmartAssistant from '../assistant/SmartAssistant';
import CareerAssistant from '../career/CareerAssistant';
import ProjectRecommend from '../project/ProjectRecommend';
import ResumeManager from '../resume/ResumeManager';
import { User, ResumeData } from '../../types';

interface HomePageProps {
  user: User;
  onLogout: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('resume');
  const [selectedCareer, setSelectedCareer] = useState<string>('');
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

  const tabs = [
    { id: 'resume', name: '简历助手', icon: '📄' },
    { id: 'career', name: '求职升学助手', icon: '🎯' },
    { id: 'project', name: '实践毕设助手', icon: '💻' },
    { id: 'interview', name: '面试助手', icon: '🗣️' }
  ];

  const handleAssistantAction = (action: string, data?: any) => {
    switch (action) {
      case 'select_template':
        // 处理模板选择
        console.log('选择模板');
        break;
      case 'view_careers':
        setActiveTab('career');
        break;
      case 'view_projects':
        setActiveTab('project');
        break;
      case 'update_resume':
        // 自动更新简历功能已移至ResumeManager组件
        console.log('简历更新功能已移至ResumeManager组件');
        break;
      case 'preview_resume':
        // 预览简历
        console.log('预览简历');
        break;
      default:
        console.log('执行动作:', action, data);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'resume':
        return (
          <div className="p-6">
            <ResumeManager 
              user={user}
              onResumeUpdate={(updatedResumeData) => {
                setResumeData(updatedResumeData);
              }}
            />
          </div>
        );
      case 'career':
        return (
          <div className="p-6">
            <CareerAssistant 
              user={user} 
              onCareerSelect={(career) => {
                setSelectedCareer(career);
                setActiveTab('project');
              }}
            />
          </div>
        );
      case 'project':
        return (
          <div className="p-6">
            <ProjectRecommend careerDirection={selectedCareer || 'frontend'} />
          </div>
        );
      case 'interview':
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-6">面试助手</h2>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-center py-12">
                <i className="fas fa-microphone text-6xl text-gray-300 mb-4"></i>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">面试辅导功能</h3>
                <p className="text-gray-500">AI模拟面试、问题解析、技巧指导</p>
                <button className="mt-4 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                  即将上线
                </button>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* 左侧智能助手 */}
      <div className="w-80 bg-white shadow-lg">
        <SmartAssistant 
          onAction={handleAssistantAction}
          currentPage={activeTab}
          userInfo={user}
        />
      </div>

      {/* 主内容区域 */}
      <div className="flex-1 flex flex-col">
        {/* 标签导航 */}
        <div className="bg-white border-b">
          <div className="px-6">
            <nav className="flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-1 py-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* 主内容 */}
        <div className="flex-1 overflow-y-auto">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default HomePage;