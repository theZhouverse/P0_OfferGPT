import React from 'react';
import { useNavigate } from 'react-router-dom';

interface HomePageProps {
  user: any;
}

const HomePage: React.FC<HomePageProps> = ({ user }) => {
  const navigate = useNavigate();

  const mainFeatures = [
    {
      id: 'resume',
      title: '简历优化',
      subtitle: 'AI智能简历分析与优化',
      description: '上传简历，获得专业的AI分析和优化建议',
      icon: 'fas fa-file-alt',
      gradient: 'from-blue-500 to-purple-600',
      path: '/resume/upload',
      available: true
    },
    {
      id: 'practice',
      title: '项目实践',
      subtitle: '实战项目推荐与指导',
      description: '根据你的专业和兴趣推荐合适的实践项目',
      icon: 'fas fa-code',
      gradient: 'from-purple-500 to-pink-600',
      path: '/practice',
      available: false
    }
  ];

  const progressData = {
    overall: 65,
    resume: 80,
    skills: 45,
    projects: 30,
    interview: 70
  };

  const skillsData = [
    { name: '前端开发', level: 75 },
    { name: '后端开发', level: 60 },
    { name: '数据分析', level: 40 },
    { name: '项目管理', level: 55 },
    { name: '沟通表达', level: 80 },
    { name: '团队协作', level: 85 }
  ];

  const recommendations = [
    {
      type: '简历优化',
      title: '技能描述需要更具体',
      description: '建议在技能部分添加具体的项目经验和成果',
      priority: 'high',
      icon: 'fas fa-exclamation-triangle'
    },
    {
      type: '项目经验',
      title: '推荐参与开源项目',
      description: '参与GitHub开源项目可以提升你的技术影响力',
      priority: 'medium',
      icon: 'fas fa-lightbulb'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* 欢迎区域 */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <img 
              src={user?.avatar || 'https://design.gemcoder.com/staticResource/echoAiSystemImages/8fdbad2fe57648d17e58ca1f582ac4f5.png'} 
              alt="用户头像" 
              className="w-16 h-16 rounded-full border-4 border-white shadow-lg mr-4"
            />
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                你好，{user?.name || '同学'}！
              </h1>
              <p className="text-gray-600 text-lg">
                今天也要加油提升自己哦 ✨
              </p>
            </div>
          </div>
        </div>

        {/* 主要功能卡片 */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {mainFeatures.map((feature) => (
            <div
              key={feature.id}
              className={`relative bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                feature.available ? 'cursor-pointer' : 'cursor-not-allowed opacity-75'
              }`}
              onClick={() => feature.available && navigate(feature.path)}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-10`}></div>
              <div className="relative p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className={`p-4 rounded-xl bg-gradient-to-br ${feature.gradient} shadow-lg`}>
                    <i className={`${feature.icon} text-white text-3xl`}></i>
                  </div>
                  {!feature.available && (
                    <div className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-sm font-medium">
                      <i className="fas fa-lock mr-1"></i>
                      即将开放
                    </div>
                  )}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-blue-600 font-medium mb-3">
                  {feature.subtitle}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
                {feature.available && (
                  <div className="mt-6 flex items-center text-blue-600 font-medium">
                    <span>立即体验</span>
                    <i className="fas fa-arrow-right ml-2"></i>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* 我的成长 */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <i className="fas fa-chart-line text-blue-500 mr-3"></i>
            我的成长
          </h2>
          
          {/* 求职准备进度 */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-700">求职准备进度</h3>
              <span className="text-2xl font-bold text-blue-600">{progressData.overall}%</span>
            </div>
            <div className="relative">
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-1000"
                  style={{ width: `${progressData.overall}%` }}
                ></div>
              </div>
            </div>
            
            {/* 详细进度 */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              {[
                { label: '简历完善', value: progressData.resume, icon: 'fas fa-file-alt' },
                { label: '技能提升', value: progressData.skills, icon: 'fas fa-cogs' },
                { label: '项目经验', value: progressData.projects, icon: 'fas fa-project-diagram' },
                { label: '面试准备', value: progressData.interview, icon: 'fas fa-comments' }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="mb-2">
                    <i className={`${item.icon} text-gray-400 text-xl`}></i>
                  </div>
                  <div className="text-sm text-gray-600 mb-1">{item.label}</div>
                  <div className="text-lg font-bold text-gray-800">{item.value}%</div>
                </div>
              ))}
            </div>
          </div>

          {/* 技能雷达图 */}
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-4">技能分析</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {skillsData.map((skill, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-20 text-sm text-gray-600 mr-3">{skill.name}</div>
                  <div className="flex-1 bg-gray-200 rounded-full h-2 mr-3">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  <div className="w-10 text-sm font-medium text-gray-700">{skill.level}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 推荐内容 */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <i className="fas fa-lightbulb text-yellow-500 mr-3"></i>
            推荐内容
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {recommendations.map((rec, index) => (
              <div key={index} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start">
                  <div className={`p-3 rounded-lg mr-4 ${
                    rec.priority === 'high' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                  }`}>
                    <i className={rec.icon}></i>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full mr-2">
                        {rec.type}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        rec.priority === 'high' 
                          ? 'bg-red-100 text-red-600' 
                          : 'bg-blue-100 text-blue-600'
                      }`}>
                        {rec.priority === 'high' ? '高优先级' : '中优先级'}
                      </span>
                    </div>
                    <h4 className="font-semibold text-gray-800 mb-2">{rec.title}</h4>
                    <p className="text-gray-600 text-sm">{rec.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;