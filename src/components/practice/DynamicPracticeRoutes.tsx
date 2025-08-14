import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { practiceEnvironmentAPI } from '../../services/api';
import PracticeDetail from './PracticeDetail';
import PracticeSpace from './PracticeSpace';

interface PracticeProject {
  id: string;
  title: string;
  type: string;
  category: string;
  difficulty: string;
  provider: string;
  description: string;
  icon: string;
  isFree: boolean;
  isNew: boolean;
  isHot: boolean;
}

const DynamicPracticeRoutes: React.FC = () => {
  const [projects, setProjects] = useState<PracticeProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError(null);
        const projectList = await practiceEnvironmentAPI.getPracticeProjects();
        setProjects(projectList);
      } catch (error) {
        console.error('Failed to fetch practice projects:', error);
        setError('无法加载项目列表');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">加载项目路由中...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">路由加载失败</h2>
          <p className="text-gray-600 mb-4">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      {/* 实践空间主页 */}
      <Route index element={<PracticeSpace />} />
      
      {/* 通用项目详情路由 - 使用参数匹配 */}
      <Route path="detail/:projectId" element={<PracticeDetail />} />
      
      {/* 兜底路由 - 如果项目ID不存在，显示项目不存在页面 */}
      <Route 
        path="detail/*" 
        element={
          <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
            <div className="text-center">
              <div className="text-gray-400 text-6xl mb-4">📂</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">项目不存在</h2>
              <p className="text-gray-600 mb-4">找不到指定的项目，可能已被删除或ID错误</p>
              <div className="text-sm text-gray-500 mb-4">
                <p>当前可用的项目：</p>
                <div className="mt-2 flex flex-wrap gap-2 justify-center">
                  {projects.slice(0, 5).map((project) => (
                    <span key={project.id} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                      {project.id}
                    </span>
                  ))}
                  {projects.length > 5 && (
                    <span className="text-gray-400 text-xs">等 {projects.length} 个项目</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        } 
      />
    </Routes>
  );
};

export default DynamicPracticeRoutes;