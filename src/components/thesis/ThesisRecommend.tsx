import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

interface ThesisTopic {
  id: string;
  title: string;
  popularity: number;
  innovation: number;
  difficulty: number;
  description: string;
  outline: string[];
  techStack: string[];
}

const ThesisRecommend: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { major, interests, preference } = location.state || {};
  
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);
  const [customTopic, setCustomTopic] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  const topics: ThesisTopic[] = [
    {
      id: '1',
      title: '基于深度学习的图像识别系统',
      popularity: 5,
      innovation: 4,
      difficulty: 3,
      description: '设计并实现一个基于深度学习的图像识别系统，能够准确识别多种物体类别。',
      outline: [
        '第一章：绪论',
        '第二章：相关技术研究',
        '第三章：系统设计与架构',
        '第四章：算法实现与优化',
        '第五章：实验结果与分析',
        '第六章：总结与展望'
      ],
      techStack: ['Python', 'TensorFlow', 'OpenCV', 'Flask']
    },
    {
      id: '2',
      title: '区块链技术在供应链管理中的应用研究',
      popularity: 4,
      innovation: 5,
      difficulty: 4,
      description: '研究区块链技术如何提高供应链管理的透明度和可追溯性。',
      outline: [
        '第一章：研究背景与意义',
        '第二章：区块链技术原理',
        '第三章：供应链管理现状分析',
        '第四章：基于区块链的供应链系统设计',
        '第五章：系统实现与测试',
        '第六章：结论与建议'
      ],
      techStack: ['Solidity', 'Web3.js', 'Node.js', 'React']
    },
    {
      id: '3',
      title: '智能推荐系统的设计与实现',
      popularity: 4,
      innovation: 3,
      difficulty: 3,
      description: '基于协同过滤和内容过滤的混合推荐算法研究与应用。',
      outline: [
        '第一章：引言',
        '第二章：推荐系统理论基础',
        '第三章：算法设计与改进',
        '第四章：系统架构与实现',
        '第五章：性能评估与优化',
        '第六章：总结与未来工作'
      ],
      techStack: ['Python', 'Pandas', 'Scikit-learn', 'Django']
    }
  ];

  const renderStars = (count: number, color: string = 'yellow') => {
    const colors = {
      yellow: 'text-yellow-400',
      blue: 'text-blue-400',
      green: 'text-green-400'
    };
    
    return (
      <div className="flex">
        {[...Array(5)].map((_, index) => (
          <span key={index} className={index < count ? colors[color as keyof typeof colors] : 'text-gray-300'}>
            ⭐
          </span>
        ))}
      </div>
    );
  };

  const handleSelectTopic = (topicId: string) => {
    // 这里可以跳转到环境配置页面
    alert(`已选择题目 ${topicId}，即将配置实验环境...`);
  };

  const toggleExpanded = (topicId: string) => {
    setExpandedTopic(expandedTopic === topicId ? null : topicId);
  };

  const handleCustomTopic = () => {
    if (customTopic.trim()) {
      alert(`自定义题目：${customTopic}`);
      setCustomTopic('');
      setShowCustomInput(false);
    }
  };

  const handleRefresh = () => {
    // 重新生成题目
    alert('正在生成新的题目推荐...');
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      {/* 头部 */}
      <div className="flex items-center mb-6">
        <button 
          onClick={() => navigate('/thesis/direction')}
          className="mr-3 p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          ←
        </button>
        <h1 className="text-xl font-semibold">推荐题目</h1>
      </div>

      {/* 推荐信息 */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 text-center"
      >
        <h2 className="text-lg font-medium text-gray-800">
          🎯 为你推荐 {topics.length} 个论文题目
        </h2>
        {major && (
          <p className="text-sm text-gray-600 mt-1">
            基于您的专业：<span className="font-medium text-blue-600">{major}</span>
          </p>
        )}
      </motion.div>

      {/* 题目列表 */}
      <div className="space-y-4 mb-6">
        {topics.map((topic, index) => (
          <motion.div
            key={topic.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-4 shadow-md border border-gray-100"
          >
            <h3 className="font-semibold text-gray-800 mb-3">{topic.title}</h3>
            
            <div className="grid grid-cols-3 gap-4 mb-3">
              <div>
                <div className="text-xs text-gray-600 mb-1">🔥 热度：</div>
                {renderStars(topic.popularity, 'yellow')}
              </div>
              <div>
                <div className="text-xs text-gray-600 mb-1">💡 创新性：</div>
                {renderStars(topic.innovation, 'blue')}
              </div>
              <div>
                <div className="text-xs text-gray-600 mb-1">⚡ 实现难度：</div>
                {renderStars(topic.difficulty, 'green')}
              </div>
            </div>

            {/* 展开的详细信息 */}
            {expandedTopic === topic.id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-3"
              >
                <div className="p-3 bg-gray-50 rounded-lg mb-3">
                  <p className="text-sm text-gray-700 mb-3">{topic.description}</p>
                  
                  <div className="mb-3">
                    <h4 className="font-medium text-gray-800 mb-2">论文大纲：</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {topic.outline.map((chapter, chapterIndex) => (
                        <li key={chapterIndex} className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>{chapter}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">技术栈：</h4>
                    <div className="flex flex-wrap gap-1">
                      {topic.techStack.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="flex space-x-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleExpanded(topic.id)}
                className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm"
              >
                {expandedTopic === topic.id ? '收起大纲' : '查看大纲'}
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelectTopic(topic.id)}
                className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm"
              >
                选择此题目
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 操作按钮 */}
      <div className="flex space-x-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleRefresh}
          className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600 transition-colors"
        >
          🔄 换一批
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowCustomInput(true)}
          className="flex-1 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors"
        >
          ✏️ 自定义题目
        </motion.button>
      </div>

      {/* 自定义题目模态框 */}
      {showCustomInput && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setShowCustomInput(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-xl p-6 w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-semibold mb-4">✏️ 自定义论文题目</h3>
            <textarea
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg mb-4 h-24 resize-none"
              placeholder="请输入您的论文题目..."
            />
            <div className="flex space-x-3">
              <button
                onClick={() => setShowCustomInput(false)}
                className="flex-1 bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleCustomTopic}
                className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                确认
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default ThesisRecommend;