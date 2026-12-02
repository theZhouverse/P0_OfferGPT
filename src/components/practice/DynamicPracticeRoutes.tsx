import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { practiceEnvironmentAPI } from '../../services/api';
import PracticeDetail from './PracticeDetail';
import PracticeSpace from './PracticeSpace';

const PracticeNotFound: React.FC = () => {
  const [projects, setProjects] = useState<{ id: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const fetchProjects = async () => {
      try {
        const projectList = await practiceEnvironmentAPI.getPracticeProjects(controller.signal);
        if (!controller.signal.aborted) setProjects(projectList);
      } catch {
        if (!controller.signal.aborted) setError(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchProjects();
    return () => controller.abort();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center">
        <div className="text-gray-400 text-6xl mb-4">📂</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">项目不存在</h2>
        <p className="text-gray-600 mb-4">找不到指定的项目，可能已被删除或ID错误</p>
        {loading && <p className="text-sm text-gray-500">加载可用项目中...</p>}
        {error && <p className="text-sm text-gray-500">无法加载项目列表</p>}
        {projects.length > 0 && (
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
        )}
      </div>
    </div>
  );
};

const DynamicPracticeRoutes: React.FC = () => (
  <Routes>
    <Route index element={<PracticeSpace />} />
    <Route path="detail/:projectId" element={<PracticeDetail />} />
    <Route path="detail/*" element={<PracticeNotFound />} />
  </Routes>
);

export default DynamicPracticeRoutes;
