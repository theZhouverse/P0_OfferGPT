import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

interface Project {
  id: string;
  title: string;
  icon: string;
  difficulty: number;
  duration: string;
  skills: string[];
  description: string;
}

const ProjectRecommend: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  
  const { position, skills } = location.state || {};

  const projects: Project[] = [
    {
      id: '1',
      title: 'React电商购物车系统',
      icon: '📱',
      difficulty: 3,
      duration: '2周',
      skills: ['React', 'Redux', 'API'],
      description: '构建一个完整的电商购物车系统，包含商品展示、购物车管理、订单处理等功能。'
    },
    {
      id: '2',
      title: 'Vue.js博客管理系统',
      icon: '🌐',
      difficulty: 2,
      duration: '1周',
      skills: ['Vue.js', 'Vuex', 'Element UI'],
      description: '开发一个现代化的博客管理系统，支持文章发布、分类管理、用户评论等功能。'
    },
    {
      id: '3',
      title: 'Node.js RESTful API',
      icon: '🔧',
      difficulty: 3,
      duration: '2周',
      skills: ['Node.js', 'Express', 'MongoDB'],
      description: '设计和实现一套完整的RESTful API，包含用户认证、数据CRUD、文件上传等功能。'
    }
  ];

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
    navigate('/project/environment', { state: { projectId } });
  };

  const toggleExpanded = (projectId: string) => {
    setExpandedProject(expandedProject === projectId ? null : projectId);
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      {/* 头部 */}
      <div className="flex items-center mb-6">
        <button 
          onClick={() => navigate('/project/assessment')}
          className="mr-3 p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          ←
        </button>
        <h1 className="text-xl font-semibold">推荐项目</h1>
      </div>

      {/* 推荐信息 */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 text-center"
      >
        <h2 className="text-lg font-medium text-gray-800">
          🔥 为你推荐 {projects.length} 个实战项目
        </h2>
        {position && (
          <p className="text-sm text-gray-600 mt-1">
            基于您选择的 <span className="font-medium text-blue-600">{position}</span> 岗位
          </p>
        )}
      </motion.div>

      {/* 项目列表 */}
      <div className="space-y-4">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-4 shadow-md border border-gray-100"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center">
                <span className="text-2xl mr-3">{project.icon}</span>
                <div>
                  <h3 className="font-semibold text-gray-800">{project.title}</h3>
                  <div className="flex items-center space-x-4 mt-1">
                    <div className="flex items-center">
                      <span className="text-sm text-gray-600">难度：</span>
                      {renderStars(project.difficulty)}
                    </div>
                    <span className="text-sm text-gray-600">周期：{project.duration}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-3">
              <span className="text-sm text-gray-600">技能：</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {project.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* 展开的描述 */}
            {expandedProject === project.id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-3 p-3 bg-gray-50 rounded-lg"
              >
                <p className="text-sm text-gray-700">{project.description}</p>
              </motion.div>
            )}

            <div className="flex space-x-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleExpanded(project.id)}
                className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm"
              >
                {expandedProject === project.id ? '收起详情' : '查看详情'}
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleStartProject(project.id)}
                className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm"
              >
                开始项目
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProjectRecommend;