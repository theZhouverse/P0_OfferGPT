import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface OptimizationSuggestion {
  id: string;
  type: 'problem' | 'suggestion';
  title: string;
  description: string;
  originalText: string;
  optimizedText: string;
  category: string;
  impact: 'high' | 'medium' | 'low';
  position: { top: number; left: number };
}

interface ResumeOptimizationProps {
  user: any;
  onBack: () => void;
}

const ResumeOptimization: React.FC<ResumeOptimizationProps> = ({ user, onBack }) => {
  const [selectedSuggestion, setSelectedSuggestion] = useState<string | null>(null);
  const [appliedSuggestions, setAppliedSuggestions] = useState<Set<string>>(new Set());
  const [showOptimizedResume, setShowOptimizedResume] = useState(false);
  const [animationStep, setAnimationStep] = useState(0);

  // 模拟的优化建议数据
  const suggestions = [
    {
      id: '1',
      type: 'problem',
      title: '缺乏量化成果',
      description: '项目描述过于抽象，缺少具体的数据和成果展示',
      originalText: '参与开发了一个电商网站项目',
      optimizedText: '独立开发电商网站，实现用户注册转化率提升35%，日活跃用户达到2000+',
      category: '项目经历',
      impact: 'high',
      position: { top: 72, left: 85 }
    },
    {
      id: '2',
      type: 'suggestion',
      title: '技能描述可以更具体',
      description: '建议添加具体的技术栈版本和熟练程度',
      originalText: '熟悉前端开发',
      optimizedText: '精通React 18.x、TypeScript 4.x，熟练使用Webpack、Vite等构建工具',
      category: '技能特长',
      impact: 'medium',
      position: { top: 85, left: 85 }
    },
    {
      id: '3',
      type: 'problem',
      title: '教育经历信息不完整',
      description: '缺少GPA、主要课程或学术成就',
      originalText: '清华大学 计算机科学与技术',
      optimizedText: '清华大学 计算机科学与技术 | GPA: 3.8/4.0 | 核心课程：数据结构、算法设计、软件工程',
      category: '教育经历',
      impact: 'medium',
      position: { top: 45, left: 85 }
    },
    {
      id: '4',
      type: 'suggestion',
      title: '添加实习经历',
      description: '建议补充相关的实习或工作经验',
      originalText: '',
      optimizedText: '字节跳动 前端开发实习生 | 2023.06-2023.09\n负责抖音创作者平台功能开发，优化页面加载速度30%',
      category: '实习经历',
      impact: 'high',
      position: { top: 58, left: 85 }
    }
  ];

  useEffect(() => {
    // 动画序列
    const timer = setTimeout(() => {
      setAnimationStep(1);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleApplySuggestion = (suggestionId: string) => {
    setAppliedSuggestions(prev => new Set([...Array.from(prev), suggestionId]));
    
    // 模拟实时更新效果
    setTimeout(() => {
      if (appliedSuggestions.size + 1 === suggestions.length) {
        setShowOptimizedResume(true);
      }
    }, 500);
  };

  const handleApplyAll = () => {
    const allIds = suggestions.map(s => s.id);
    setAppliedSuggestions(new Set(allIds));
    setShowOptimizedResume(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* 顶部导航 */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <button
                onClick={onBack}
                className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <i className="fas fa-arrow-left text-gray-600"></i>
              </button>
              <div className="flex items-center">
                <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-3 rounded-xl mr-4">
                  <i className="fas fa-magic text-white text-xl"></i>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">AI简历分析与优化</h1>
                  <p className="text-gray-600">智能识别问题点，一键优化简历内容</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                已优化: {appliedSuggestions.size}/{suggestions.length}
              </div>
              <button
                onClick={handleApplyAll}
                className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-300 font-medium"
              >
                <i className="fas fa-magic mr-2"></i>
                一键采纳全部
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 简历预览区域 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                  <i className="fas fa-file-alt mr-2 text-blue-500"></i>
                  简历预览
                  {showOptimizedResume && (
                    <span className="ml-2 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                      已优化
                    </span>
                  )}
                </h2>
              </div>
              
              <div className="p-6 relative">
                {/* 简历内容 */}
                <div className="space-y-6 relative">
                  {/* 个人信息 */}
                  <div className="text-center border-b pb-4">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">{user?.name || '张同学'}</h1>
                    <div className="text-gray-600 space-y-1">
                      <p>📧 {user?.email || 'zhang@example.com'} | 📱 {user?.phone || '138****8888'}</p>
                      <p>🎓 {user?.university || '清华大学'} | 📍 北京市</p>
                    </div>
                  </div>

                  {/* 教育经历 */}
                  <motion.div 
                    className="relative"
                    animate={appliedSuggestions.has('3') ? { backgroundColor: '#f0fdf4' } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                      🎓 教育经历
                    </h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      {appliedSuggestions.has('3') ? (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-gray-700"
                        >
                          清华大学 计算机科学与技术 | GPA: 3.8/4.0 | 核心课程：数据结构、算法设计、软件工程
                        </motion.div>
                      ) : (
                        <div className="text-gray-700">清华大学 计算机科学与技术</div>
                      )}
                    </div>
                  </motion.div>

                  {/* 实习经历 */}
                  {appliedSuggestions.has('4') && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="relative bg-green-50 p-4 rounded-lg border border-green-200"
                    >
                      <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                        💼 实习经历
                        <span className="ml-2 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                          新增
                        </span>
                      </h3>
                      <div className="text-gray-700">
                        字节跳动 前端开发实习生 | 2023.06-2023.09<br/>
                        负责抖音创作者平台功能开发，优化页面加载速度30%
                      </div>
                    </motion.div>
                  )}

                  {/* 项目经历 */}
                  <motion.div 
                    className="relative"
                    animate={appliedSuggestions.has('1') ? { backgroundColor: '#f0fdf4' } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                      🚀 项目经历
                    </h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      {appliedSuggestions.has('1') ? (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-gray-700"
                        >
                          独立开发电商网站，实现用户注册转化率提升35%，日活跃用户达到2000+
                        </motion.div>
                      ) : (
                        <div className="text-gray-700">参与开发了一个电商网站项目</div>
                      )}
                    </div>
                  </motion.div>

                  {/* 技能特长 */}
                  <motion.div 
                    className="relative"
                    animate={appliedSuggestions.has('2') ? { backgroundColor: '#f0fdf4' } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                      💻 技能特长
                    </h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      {appliedSuggestions.has('2') ? (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-gray-700"
                        >
                          精通React 18.x、TypeScript 4.x，熟练使用Webpack、Vite等构建工具
                        </motion.div>
                      ) : (
                        <div className="text-gray-700">熟悉前端开发</div>
                      )}
                    </div>
                  </motion.div>
                </div>

                {/* 高亮标注 */}
                <AnimatePresence>
                  {suggestions.map((suggestion) => (
                    !appliedSuggestions.has(suggestion.id) && (
                      <motion.div
                        key={suggestion.id}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        className={`absolute w-6 h-6 rounded-full cursor-pointer z-10 ${
                          suggestion.type === 'problem' ? 'bg-red-500' : 'bg-orange-500'
                        } ${selectedSuggestion === suggestion.id ? 'ring-4 ring-white shadow-lg' : ''}`}
                        style={{
                          top: `${suggestion.position.top}%`,
                          left: `${suggestion.position.left}%`,
                        }}
                        onClick={() => setSelectedSuggestion(
                          selectedSuggestion === suggestion.id ? null : suggestion.id
                        )}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <div className="w-full h-full flex items-center justify-center text-white text-xs font-bold">
                          {suggestion.type === 'problem' ? '!' : '?'}
                        </div>
                        
                        {/* 脉冲动画 */}
                        <div className={`absolute inset-0 rounded-full animate-ping ${
                          suggestion.type === 'problem' ? 'bg-red-500' : 'bg-orange-500'
                        } opacity-75`}></div>
                      </motion.div>
                    )
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* 优化建议面板 */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <i className="fas fa-lightbulb mr-2 text-yellow-500"></i>
                AI优化建议
              </h3>
              
              <div className="space-y-3">
                {suggestions.map((suggestion) => (
                  <motion.div
                    key={suggestion.id}
                    layout
                    className={`border rounded-lg p-4 cursor-pointer transition-all duration-300 ${
                      appliedSuggestions.has(suggestion.id)
                        ? 'bg-green-50 border-green-200'
                        : selectedSuggestion === suggestion.id
                        ? 'border-blue-300 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedSuggestion(
                      selectedSuggestion === suggestion.id ? null : suggestion.id
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <span className={`w-3 h-3 rounded-full mr-2 ${
                            suggestion.type === 'problem' ? 'bg-red-500' : 'bg-orange-500'
                          }`}></span>
                          <span className="font-medium text-gray-800">{suggestion.title}</span>
                          <span className={`ml-2 text-xs px-2 py-1 rounded-full ${
                            suggestion.impact === 'high' ? 'bg-red-100 text-red-800' :
                            suggestion.impact === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {suggestion.impact === 'high' ? '高影响' : 
                             suggestion.impact === 'medium' ? '中影响' : '低影响'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{suggestion.description}</p>
                        <div className="text-xs text-gray-500">{suggestion.category}</div>
                      </div>
                      
                      {appliedSuggestions.has(suggestion.id) ? (
                        <div className="text-green-500">
                          <i className="fas fa-check-circle"></i>
                        </div>
                      ) : (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleApplySuggestion(suggestion.id);
                          }}
                          className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 transition-colors"
                        >
                          采纳
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* 详细建议卡片 */}
            <AnimatePresence>
              {selectedSuggestion && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white rounded-xl shadow-lg p-6"
                >
                  {(() => {
                    const suggestion = suggestions.find(s => s.id === selectedSuggestion);
                    if (!suggestion) return null;
                    
                    return (
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-3">{suggestion.title}</h4>
                        
                        {suggestion.originalText && (
                          <div className="mb-4">
                            <div className="text-sm text-gray-600 mb-1">原文：</div>
                            <div className="bg-red-50 border border-red-200 p-3 rounded text-sm text-gray-700">
                              {suggestion.originalText}
                            </div>
                          </div>
                        )}
                        
                        <div className="mb-4">
                          <div className="text-sm text-gray-600 mb-1">优化后：</div>
                          <div className="bg-green-50 border border-green-200 p-3 rounded text-sm text-gray-700">
                            {suggestion.optimizedText}
                          </div>
                        </div>
                        
                        {!appliedSuggestions.has(suggestion.id) && (
                          <button
                            onClick={() => handleApplySuggestion(suggestion.id)}
                            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-2 rounded-lg hover:shadow-lg transition-all duration-300 font-medium"
                          >
                            <i className="fas fa-magic mr-2"></i>
                            立即采纳此建议
                          </button>
                        )}
                      </div>
                    );
                  })()}
                </motion.div>
              )}
            </AnimatePresence>

            {/* 优化完成提示 */}
            <AnimatePresence>
              {showOptimizedResume && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl p-6 text-center"
                >
                  <div className="text-3xl mb-3">🎉</div>
                  <h3 className="text-lg font-bold mb-2">优化完成！</h3>
                  <p className="text-sm opacity-90 mb-4">
                    你的简历已经变得更加专业和具有竞争力
                  </p>
                  <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-300">
                    下载优化后的简历
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeOptimization;