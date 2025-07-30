import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const SkillAssessment: React.FC = () => {
  const navigate = useNavigate();
  const [selectedPosition, setSelectedPosition] = useState('');
  const [skills, setSkills] = useState({
    javascript: 3,
    react: 2,
    nodejs: 1,
    python: 4
  });

  const positions = [
    '前端开发', '后端开发', '全栈',
    '移动开发', '数据分析', 'AI/ML'
  ];

  const skillList = [
    { key: 'javascript', name: 'JavaScript', max: 5 },
    { key: 'react', name: 'React', max: 5 },
    { key: 'nodejs', name: 'Node.js', max: 5 },
    { key: 'python', name: 'Python', max: 5 }
  ];

  const handleSkillChange = (skillKey: string, value: number) => {
    // 限制技能等级在1-5之间
    const clampedValue = Math.max(1, Math.min(5, value));
    setSkills(prev => ({ ...prev, [skillKey]: clampedValue }));
  };

  const handleStartRecommendation = () => {
    if (selectedPosition) {
      navigate('/project/recommend', { 
        state: { position: selectedPosition, skills } 
      });
    }
  };

  const renderStars = (current: number, max: number, onChange: (value: number) => void) => {
    return (
      <div className="flex space-x-1">
        {[...Array(max)].map((_, index) => (
          <motion.button
            key={index}
            whileTap={{ scale: 0.9 }}
            onClick={() => onChange(index + 1)}
            className={`w-6 h-6 rounded-full ${
              index < current ? 'bg-blue-500' : 'bg-gray-300'
            }`}
          >
            ●
          </motion.button>
        ))}
      </div>
    );
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      {/* 头部 */}
      <div className="flex items-center mb-6">
        <button 
          onClick={() => navigate('/')}
          className="mr-3 p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          ←
        </button>
        <h1 className="text-xl font-semibold">项目补充</h1>
      </div>

      {/* 目标岗位选择 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h2 className="text-lg font-medium mb-3">🎯 目标岗位选择</h2>
        <div className="grid grid-cols-3 gap-2">
          {positions.map((position) => (
            <motion.button
              key={position}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedPosition(position)}
              className={`p-3 rounded-lg border transition-colors ${
                selectedPosition === position
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300'
              }`}
            >
              {position}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* 技能水平 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <h2 className="text-lg font-medium mb-4">💪 当前技能水平</h2>
        <div className="space-y-4">
          {skillList.map((skill) => (
            <div key={skill.key} className="flex items-center justify-between">
              <span className="text-gray-700 font-medium">{skill.name}</span>
              {renderStars(
                skills[skill.key as keyof typeof skills],
                skill.max,
                (value) => handleSkillChange(skill.key, value)
              )}
            </div>
          ))}
        </div>
        
        {/* 技能说明 */}
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-700">
            💡 请根据您的实际技能水平进行评估，这将帮助我们为您推荐更合适的项目
          </p>
        </div>
      </motion.div>

      {/* 开始推荐按钮 */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleStartRecommendation}
        disabled={!selectedPosition}
        className={`w-full py-3 rounded-lg font-medium transition-colors ${
          selectedPosition
            ? 'bg-blue-500 text-white hover:bg-blue-600'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        开始项目推荐
      </motion.button>
    </div>
  );
};

export default SkillAssessment;