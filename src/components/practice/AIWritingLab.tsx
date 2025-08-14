import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { writingAPI } from '../../services/api';

interface WritingStyle {
  id: string;
  name: string;
  author: string;
  description: string;
  characteristics: string[];
  icon: string;
  color: string;
  example: string;
}

interface GeneratedContent {
  style: string;
  content: string;
  analysis: string[];
}

const AIWritingLab: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedStyle, setSelectedStyle] = useState<WritingStyle | null>(null);
  const [userPrompt, setUserPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [writingStyles, setWritingStyles] = useState<WritingStyle[]>([]);
  const [loading, setLoading] = useState(true);

  // 从API获取写作风格数据
  useEffect(() => {
    const fetchWritingStyles = async () => {
      try {
        setLoading(true);
        const stylesData = await writingAPI.getStyles();
        if (stylesData && Array.isArray(stylesData)) {
          setWritingStyles(stylesData);
        } else {
          throw new Error('Invalid writing styles data format');
        }
      } catch (error) {
        console.error('Failed to fetch writing styles:', error);
        throw new Error('无法加载写作风格数据，请检查网络连接或联系技术支持');
      } finally {
        setLoading(false);
      }
    };
    fetchWritingStyles();
  }, []);

  const handleStyleSelect = (style: WritingStyle) => {
    setSelectedStyle(style);
    setGeneratedContent(null);
    setShowAnalysis(false);
  };

  const handleGenerate = async () => {
    if (!selectedStyle || !userPrompt.trim()) return;

    setIsGenerating(true);
    
    try {
      const result = await writingAPI.generateContent({
        style: selectedStyle.id,
        prompt: userPrompt
      });
      
      if (result) {
        setGeneratedContent({
          style: result.style,
          content: result.content,
          analysis: result.analysis || []
        });
      } else {
        throw new Error('Failed to generate content');
      }
    } catch (error) {
      console.error('Failed to generate content:', error);
      throw new Error('内容生成失败，请重试或联系技术支持');
    } finally {
      setIsGenerating(false);
    }
  };

  // 移除硬编码的内容生成函数，现在通过API获取

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">加载写作风格数据中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/practice')}
              className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              ← 返回实践空间
            </button>
            <h1 className="text-2xl font-bold text-gray-800">AI写作风格实验室</h1>
          </div>
        </div>
      </div>

      {/* 主要内容 */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* 介绍区域 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            🎭 体验不同作家的写作风格
          </h2>
          <p className="text-gray-700 mb-4">
            选择一位作家的风格，输入你的创作主题，AI将模仿该作家的风格为你创作内容。
            通过对比分析，你将深入理解不同作家的写作特色，打破"AI写作都有AI味道"的偏见。
          </p>
          <div className="bg-white rounded-lg p-4 border-l-4 border-purple-500">
            <p className="text-sm text-purple-700 font-medium">
              💡 提示：每种风格都有其独特的语言特色和表达方式，仔细观察AI是如何模仿的！
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧：风格选择 */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold text-gray-800 mb-4">选择写作风格</h3>
            <div className="space-y-3">
              {writingStyles.map((style) => (
                <motion.div
                  key={style.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleStyleSelect(style)}
                  className={`p-4 rounded-xl cursor-pointer transition-all ${
                    selectedStyle?.id === style.id
                      ? `bg-${style.color}-100 border-2 border-${style.color}-500`
                      : 'bg-white border-2 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start">
                    <span className="text-2xl mr-3">{style.icon}</span>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800">{style.name}</h4>
                      <p className="text-sm text-gray-600 mb-2">{style.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {style.characteristics.slice(0, 3).map((char, index) => (
                          <span
                            key={index}
                            className={`px-2 py-1 text-xs rounded-full ${
                              selectedStyle?.id === style.id
                                ? `bg-${style.color}-200 text-${style.color}-800`
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {char}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 右侧：创作区域 */}
          <div className="lg:col-span-2">
            {selectedStyle ? (
              <div className="space-y-6">
                {/* 风格详情 */}
                <div className={`bg-${selectedStyle.color}-50 border border-${selectedStyle.color}-200 rounded-xl p-6`}>
                  <div className="flex items-center mb-4">
                    <span className="text-3xl mr-3">{selectedStyle.icon}</span>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{selectedStyle.name}</h3>
                      <p className="text-gray-600">作者：{selectedStyle.author}</p>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">风格特点：</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedStyle.characteristics.map((char, index) => (
                        <span
                          key={index}
                          className={`px-3 py-1 bg-${selectedStyle.color}-200 text-${selectedStyle.color}-800 text-sm rounded-full`}
                        >
                          {char}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">经典示例：</h4>
                    <p className="text-gray-700 italic bg-white p-3 rounded-lg border">
                      "{selectedStyle.example}"
                    </p>
                  </div>
                </div>

                {/* 创作输入 */}
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">输入创作主题</h3>
                  <textarea
                    value={userPrompt}
                    onChange={(e) => setUserPrompt(e.target.value)}
                    placeholder="例如：一个关于友谊的故事、描述春天的景色、一次奇妙的冒险..."
                    className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                  <button
                    onClick={handleGenerate}
                    disabled={!userPrompt.trim() || isGenerating}
                    className={`mt-4 px-6 py-3 rounded-lg font-semibold transition-all ${
                      !userPrompt.trim() || isGenerating
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : `bg-gradient-to-r from-${selectedStyle.color}-500 to-${selectedStyle.color}-600 text-white hover:shadow-lg`
                    }`}
                  >
                    {isGenerating ? (
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        AI正在创作中...
                      </div>
                    ) : (
                      `用${selectedStyle.name}创作`
                    )}
                  </button>
                </div>

                {/* 生成结果 */}
                <AnimatePresence>
                  {generatedContent && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="bg-white rounded-xl p-6 shadow-sm"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-800">
                          {generatedContent.style}风格作品
                        </h3>
                        <button
                          onClick={() => setShowAnalysis(!showAnalysis)}
                          className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                        >
                          {showAnalysis ? '隐藏分析' : '查看分析'}
                        </button>
                      </div>
                      
                      <div className="bg-gray-50 p-4 rounded-lg mb-4">
                        <p className="text-gray-800 leading-relaxed">{generatedContent.content}</p>
                      </div>

                      <AnimatePresence>
                        {showAnalysis && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="border-t pt-4"
                          >
                            <h4 className="font-semibold text-gray-800 mb-3">🔍 风格分析：</h4>
                            <div className="space-y-2">
                              {generatedContent.analysis.map((point, index) => (
                                <div key={index} className="flex items-start">
                                  <span className="text-blue-500 mr-2">•</span>
                                  <span className="text-gray-700">{point}</span>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="flex gap-3 mt-4">
                        <button className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
                          保存作品
                        </button>
                        <button className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors">
                          分享给朋友
                        </button>
                        <button 
                          onClick={handleGenerate}
                          className="px-4 py-2 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-colors"
                        >
                          重新生成
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="bg-white rounded-xl p-12 text-center shadow-sm">
                <span className="text-6xl mb-4 block">🎭</span>
                <h3 className="text-xl font-bold text-gray-800 mb-2">选择一种写作风格开始体验</h3>
                <p className="text-gray-600">
                  从左侧选择你感兴趣的作家风格，开始你的AI写作之旅
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIWritingLab;