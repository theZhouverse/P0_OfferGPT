import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface HomePageProps {
  user: any;
}

interface Module {
  id: string;
  title: string;
  icon: string;
  description: string;
  progress: number;
  route: string;
  animation: string;
}

const HomePage: React.FC<HomePageProps> = ({ user }) => {
  const navigate = useNavigate();

  const modules: Module[] = useMemo(() => [
    {
      id: 'resume',
      title: '简历修改',
      icon: '📝',
      description: '优化简历内容和格式',
      progress: 60,
      route: '/resume/upload',
      animation: 'slide'
    },
    {
      id: 'project',
      title: '项目补充',
      icon: '🛠️',
      description: '实战项目经验积累',
      progress: 40,
      route: '/project/assessment',
      animation: 'scale'
    },
    {
      id: 'thesis',
      title: '论文设计',
      icon: '🎓',
      description: '毕业论文选题指导',
      progress: 0,
      route: '/thesis/direction',
      animation: 'flip'
    },
    {
      id: 'job',
      title: '岗位匹配',
      icon: '💼',
      description: '精准职位推荐',
      progress: 20,
      route: '/job/preference',
      animation: 'fade'
    }
  ], []);

  const getAnimationVariants = useMemo(() => (animationType: string) => {
    const variants = {
      slide: {
        hover: { x: 10, transition: { duration: 0.2 } }
      },
      scale: {
        hover: { scale: 1.05, transition: { duration: 0.2 } }
      },
      flip: {
        hover: { rotateY: 5, transition: { duration: 0.2 } }
      },
      fade: {
        hover: { opacity: 0.8, transition: { duration: 0.2 } }
      }
    };
    
    return variants[animationType as keyof typeof variants] || variants.scale;
  }, []);

  return (
    <div className="space-y-6">
      {/* 欢迎区域 */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-8 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              👋 你好，{user?.name || '同学'}！
            </h1>
            <p className="text-xl opacity-90">
              欢迎回到职业发展助手，继续你的学习之旅
            </p>
            <div className="mt-4 text-lg">
              📊 总体完成度：{Math.round((modules.reduce((sum, m) => sum + m.progress, 0) / modules.length))}%
            </div>
          </div>
          <div className="text-6xl opacity-20">
            🎯
          </div>
        </div>
      </motion.div>

      {/* 功能模块网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {modules.map((module, index) => (
          <motion.div
            key={module.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            variants={getAnimationVariants(module.animation)}
            whileHover="hover"
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(module.route)}
            className="bg-white rounded-xl p-6 shadow-md cursor-pointer border border-gray-100 hover:shadow-lg transition-shadow"
            role="button"
            tabIndex={0}
            aria-label={`${module.title}模块，完成度${module.progress}%`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                navigate(module.route);
              }
            }}
          >
            <div className="text-4xl mb-4">{module.icon}</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{module.title}</h3>
            <p className="text-gray-600 mb-4">{module.description}</p>
            
            {/* 进度条 */}
            <div className="w-full bg-gray-200 rounded-full h-3">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${module.progress}%` }}
                transition={{ delay: index * 0.1 + 0.5, duration: 0.8 }}
                className="bg-blue-500 h-3 rounded-full"
                aria-label={`${module.title}进度`}
              />
            </div>
            <div className="text-sm text-gray-500 mt-2 font-medium">{module.progress}%</div>
          </motion.div>
        ))}
      </div>

      {/* 下方内容区域 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 学习进度 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-white rounded-xl p-6 shadow-md"
        >
          <h2 className="text-xl font-semibold text-gray-800 mb-4">📚 学习进度详情</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">简历优化</span>
                <span className="text-gray-600 font-medium">60%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '60%' }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="bg-blue-500 h-3 rounded-full"
                  aria-label="简历优化进度"
                />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">项目实战</span>
                <span className="text-gray-600 font-medium">40%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '40%' }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className="bg-green-500 h-3 rounded-full"
                  aria-label="项目实战进度"
                />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">求职准备</span>
                <span className="text-gray-600 font-medium">20%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '20%' }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                  className="bg-purple-500 h-3 rounded-full"
                  aria-label="求职准备进度"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* 今日推荐 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-br from-orange-400 to-pink-500 rounded-xl p-6 text-white"
        >
          <h3 className="text-xl font-semibold mb-3">📈 今日推荐</h3>
          <div className="space-y-3">
            <div className="bg-white bg-opacity-20 rounded-lg p-3">
              <p className="font-medium">前端开发实战项目</p>
              <p className="text-sm opacity-90">React + TypeScript</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-3">
              <p className="font-medium">简历模板优化</p>
              <p className="text-sm opacity-90">技术岗位专用</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full mt-4 bg-white bg-opacity-20 py-2 rounded-lg font-medium"
            aria-label="查看更多推荐"
          >
            查看更多
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default HomePage;