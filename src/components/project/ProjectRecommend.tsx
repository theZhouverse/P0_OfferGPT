import React, { useState } from 'react';

interface Project {
  id: string;
  title: string;
  icon: string;
  difficulty: number;
  duration: string;
  skills: string[];
  description: string;
  target: string;
  type: 'core' | 'expand' | 'basic';
  features: string[];
}

interface ProjectRecommendProps {
  careerDirection?: string;
}

const ProjectRecommend: React.FC<ProjectRecommendProps> = ({ careerDirection = 'frontend' }) => {
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  
  // 根据职业方向定制项目推荐
  const getProjectsByCareer = (career: string): Project[] => {
    const frontendProjects: Project[] = [
      {
        id: 'vue-admin',
        title: '基于Vue3和Element-Plus的后台管理系统项目',
        icon: '🎯',
        difficulty: 4,
        duration: '2-3周',
        skills: ['Vue3', 'Element-Plus', 'TypeScript', 'Axios', 'Vue Router'],
        description: '构建一个完整的企业级后台管理系统，包含用户管理、权限控制、数据可视化等核心功能。',
        target: '快速掌握主流框架',
        type: 'core',
        features: ['用户权限管理', '数据表格操作', '图表可视化', '响应式布局', '路由守卫']
      },
      {
        id: 'react-dashboard',
        title: 'React驱动的数据可视化大屏应用',
        icon: '📊',
        difficulty: 4,
        duration: '2-3周',
        skills: ['React', 'ECharts', 'Ant Design', 'Redux', 'WebSocket'],
        description: '开发一个实时数据监控大屏，展示业务数据的动态变化和趋势分析。',
        target: '提升数据处理与展现能力',
        type: 'expand',
        features: ['实时数据更新', '多种图表类型', '大屏适配', '数据钻取', '告警系统']
      },
      {
        id: 'js-tetris',
        title: '原生JavaScript实现的网页版俄罗斯方块',
        icon: '🎮',
        difficulty: 3,
        duration: '1-2周',
        skills: ['JavaScript', 'Canvas', 'CSS3', 'HTML5', '算法逻辑'],
        description: '使用原生JavaScript和Canvas实现经典的俄罗斯方块游戏，巩固基础编程能力。',
        target: '夯实底层逻辑',
        type: 'basic',
        features: ['游戏逻辑实现', 'Canvas绘图', '键盘事件处理', '计分系统', '动画效果']
      }
    ];

    return frontendProjects;
  };

  const projects = getProjectsByCareer(careerDirection);

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'core': return '🎯 核心推荐';
      case 'expand': return '🚀 拓展推荐';
      case 'basic': return '🔧 基础巩固';
      default: return '📋 推荐';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'core': return 'from-red-500 to-pink-500';
      case 'expand': return 'from-blue-500 to-cyan-500';
      case 'basic': return 'from-green-500 to-emerald-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const renderStars = (count: number) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, index) => (
          <span key={index} className={index < count ? 'text-yellow-400' : 'text-gray-300'}>
            ⭐
          </span>
        ))}
      </div>
    );
  };

  const handleStartProject = (projectId: string) => {
    // 这里可以添加项目开始的逻辑
    alert(`开始项目：${projects.find(p => p.id === projectId)?.title}`);
  };

  const toggleExpanded = (projectId: string) => {
    setExpandedProject(expandedProject === projectId ? null : projectId);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* 页面标题 */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
          实践毕设助手
        </h1>
        <p className="text-gray-600 text-lg">
          为你精心筛选的定制化实践项目，快速补强技能短板
        </p>
      </div>

      {/* 推荐说明 */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6 mb-8">
        <div className="flex items-start">
          <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-full p-2 mr-3">
            <i className="fas fa-robot text-white"></i>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-800 mb-2">小O为你推荐</h3>
            <p className="text-gray-700 mb-3">
              基于你选择的"Web前端开发工程师"方向，我为你筛选了以下项目。
              这些项目能够完美弥补你在现代前端框架方面的短板，让你的简历更具竞争力！
            </p>
            <div className="bg-white rounded-lg p-3 border-l-4 border-blue-500">
              <p className="text-sm text-blue-700 font-medium">
                💡 建议按照"核心推荐 → 拓展推荐 → 基础巩固"的顺序进行学习
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 项目列表 */}
      <div className="space-y-6">
        {projects.map((project, index) => (
          <div
            key={project.id}
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
          >
            {/* 项目类型标签 */}
            <div className={`bg-gradient-to-r ${getTypeColor(project.type)} p-4 rounded-t-xl`}>
              <div className="flex items-center justify-between text-white">
                <span className="text-lg font-semibold">
                  {getTypeLabel(project.type)}
                </span>
                <span className="text-sm opacity-90">
                  目标：{project.target}
                </span>
              </div>
            </div>

            <div className="p-6">
              {/* 项目基本信息 */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center flex-1">
                  <span className="text-3xl mr-4">{project.icon}</span>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
                    <div className="flex items-center space-x-6">
                      <div className="flex items-center">
                        <span className="text-sm text-gray-600 mr-2">难度：</span>
                        {renderStars(project.difficulty)}
                      </div>
                      <div className="flex items-center">
                        <i className="fas fa-clock text-gray-400 mr-1"></i>
                        <span className="text-sm text-gray-600">{project.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 技能标签 */}
              <div className="mb-4">
                <span className="text-sm text-gray-600 font-medium mb-2 block">核心技能：</span>
                <div className="flex flex-wrap gap-2">
                  {project.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* 项目描述 */}
              <p className="text-gray-700 mb-4">{project.description}</p>

              {/* 展开的详细信息 */}
              {expandedProject === project.id && (
                <div className="bg-gray-50 rounded-lg p-4 mb-4 animate-fade-in">
                  <h4 className="font-semibold text-gray-800 mb-3">项目特色功能：</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {project.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center">
                        <i className="fas fa-check-circle text-green-500 mr-2"></i>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 操作按钮 */}
              <div className="flex space-x-3">
                <button
                  onClick={() => toggleExpanded(project.id)}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                >
                  {expandedProject === project.id ? (
                    <>
                      <i className="fas fa-chevron-up mr-2"></i>
                      收起详情
                    </>
                  ) : (
                    <>
                      <i className="fas fa-chevron-down mr-2"></i>
                      查看详情
                    </>
                  )}
                </button>
                
                <button
                  onClick={() => handleStartProject(project.id)}
                  className={`flex-1 text-white py-3 px-4 rounded-lg font-medium transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg ${
                    project.type === 'core' 
                      ? 'bg-gradient-to-r from-red-500 to-pink-500' 
                      : project.type === 'expand'
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500'
                      : 'bg-gradient-to-r from-green-500 to-emerald-500'
                  }`}
                >
                  <i className="fas fa-play mr-2"></i>
                  开始项目
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 底部提示 */}
      <div className="mt-8 text-center">
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 inline-block">
          <div className="flex items-center">
            <i className="fas fa-lightbulb text-yellow-500 mr-2"></i>
            <span className="text-yellow-700 font-medium">
              完成任一项目后，你的简历将自动更新相关项目经历！
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectRecommend;