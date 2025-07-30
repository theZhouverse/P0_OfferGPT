import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const ResearchDirection: React.FC = () => {
  const navigate = useNavigate();
  const [selectedMajor, setSelectedMajor] = useState('');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedPreference, setSelectedPreference] = useState('');

  const majors = [
    '计算机科学', '软件工程', '数据科学',
    '人工智能', '网络安全', '物联网'
  ];

  const interests = [
    '机器学习', '区块链', '大数据',
    '移动开发', '云计算', '图像处理'
  ];

  const preferences = [
    { key: 'theory', label: '理论研究' },
    { key: 'application', label: '应用开发' },
    { key: 'hybrid', label: '混合型' }
  ];

  const handleInterestToggle = (interest: string) => {
    setSelectedInterests(prev => 
      prev.includes(interest)
        ? prev.filter(item => item !== interest)
        : [...prev, interest]
    );
  };

  const handleGenerateTopics = () => {
    if (selectedMajor && selectedInterests.length > 0 && selectedPreference) {
      navigate('/thesis/recommend', {
        state: {
          major: selectedMajor,
          interests: selectedInterests,
          preference: selectedPreference
        }
      });
    }
  };

  const canGenerate = selectedMajor && selectedInterests.length > 0 && selectedPreference;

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
        <h1 className="text-xl font-semibold">论文设计</h1>
      </div>

      {/* 专业领域选择 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h2 className="text-lg font-medium mb-3">🎓 选择你的专业领域</h2>
        <div className="grid grid-cols-2 gap-2">
          {majors.map((major) => (
            <motion.button
              key={major}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedMajor(major)}
              className={`p-3 rounded-lg border transition-colors text-sm ${
                selectedMajor === major
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300'
              }`}
            >
              {major}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* 研究兴趣 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <h2 className="text-lg font-medium mb-3">🔬 研究兴趣 (多选)</h2>
        <div className="grid grid-cols-2 gap-2">
          {interests.map((interest) => (
            <motion.button
              key={interest}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleInterestToggle(interest)}
              className={`p-3 rounded-lg border transition-colors text-sm flex items-center ${
                selectedInterests.includes(interest)
                  ? 'bg-green-500 text-white border-green-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-green-300'
              }`}
            >
              <span className="mr-2">
                {selectedInterests.includes(interest) ? '☑️' : '☐'}
              </span>
              {interest}
            </motion.button>
          ))}
        </div>
        {selectedInterests.length > 0 && (
          <div className="mt-2 text-sm text-gray-600">
            已选择 {selectedInterests.length} 个兴趣方向
          </div>
        )}
      </motion.div>

      {/* 技术偏好 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-8"
      >
        <h2 className="text-lg font-medium mb-3">📊 技术偏好</h2>
        <div className="space-y-2">
          {preferences.map((preference) => (
            <motion.button
              key={preference.key}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => setSelectedPreference(preference.key)}
              className={`w-full p-3 rounded-lg border transition-colors text-left flex items-center ${
                selectedPreference === preference.key
                  ? 'bg-purple-500 text-white border-purple-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-purple-300'
              }`}
            >
              <span className="mr-3">
                {selectedPreference === preference.key ? '●' : '○'}
              </span>
              {preference.label}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* 生成题目按钮 */}
      <motion.button
        whileHover={{ scale: canGenerate ? 1.02 : 1 }}
        whileTap={{ scale: canGenerate ? 0.98 : 1 }}
        onClick={handleGenerateTopics}
        disabled={!canGenerate}
        className={`w-full py-3 rounded-lg font-medium transition-colors ${
          canGenerate
            ? 'bg-blue-500 text-white hover:bg-blue-600'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        生成论文题目
      </motion.button>

      {!canGenerate && (
        <p className="text-sm text-gray-500 text-center mt-2">
          请完成所有选择后生成题目
        </p>
      )}
    </div>
  );
};

export default ResearchDirection;