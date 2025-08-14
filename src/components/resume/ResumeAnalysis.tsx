import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { resumeAPI } from '../../services/api';

interface OptimizationVersion {
  id: string;
  title: string;
  description: string;
  changes: string[];
  score: number;
}

interface ImprovementItem {
  text: string;
  action: string;
}

interface AnalysisData {
  score: number;
  strengths: string[];
  improvements: ImprovementItem[];
}

const ResumeAnalysis: React.FC = () => {
  const navigate = useNavigate();
  const [showOptimizations, setShowOptimizations] = useState(false);
  const [selectedVersion, setSelectedVersion] = useState<string | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);
  const [optimizationVersions, setOptimizationVersions] = useState<OptimizationVersion[]>([]);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 获取简历分析数据
  useEffect(() => {
    const fetchAnalysisData = async () => {
      try {
        setLoading(true);
        
        // 获取简历分析结果
        const analysisResult = await resumeAPI.analyzeResume({ resume: 'sample resume content' });
        if (analysisResult) {
          setAnalysisData({
            score: analysisResult.score || 0,
            strengths: analysisResult.strengths || [],
            improvements: (analysisResult.improvements || []).map((item: any) => ({
              text: item.text || item.description || '',
              action: item.action || 'modify'
            }))
          });
        } else {
          throw new Error('Invalid analysis result');
        }
        
        // 获取简历版本
        const versionsData = await resumeAPI.getVersions();
        if (versionsData && Array.isArray(versionsData)) {
          setOptimizationVersions(versionsData.map((v: any) => ({
            id: v.id,
            title: v.title,
            description: v.description,
            changes: v.highlights || v.changes || [],
            score: v.score || 0
          })));
        } else {
          throw new Error('Invalid versions data');
        }
        
        // 获取优化建议
        const suggestionsData = await resumeAPI.getOptimization();
        if (suggestionsData && Array.isArray(suggestionsData)) {
          setSuggestions(suggestionsData.map((s: any) => ({
            id: s.id,
            title: s.title,
            description: s.description,
            needsPractice: s.priority === 'high' || s.needsPractice
          })));
        } else {
          throw new Error('Invalid suggestions data');
        }
        
      } catch (error) {
        console.error('获取简历分析数据失败:', error);
        setError('无法加载简历分析数据，请检查网络连接或联系技术支持');
      } finally {
        setLoading(false);
      }
    };
    
    fetchAnalysisData();
  }, []);

  const handleGetOptimizations = () => {
    setIsOptimizing(true);
    setTimeout(() => {
      setIsOptimizing(false);
      setShowOptimizations(true);
    }, 2000);
  };

  // 加载状态处理
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">正在分析简历...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">加载失败</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            重新加载
          </button>
        </div>
      </div>
    );
  }

  if (!analysisData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">无法加载简历分析数据</p>
        </div>
      </div>
    );
  }

  const handleSelectVersion = (versionId: string) => {
    setSelectedVersion(versionId);
  };

  const handleDownload = () => {
    if (selectedVersion) {
      alert(`正在下载${optimizationVersions.find(v => v.id === selectedVersion)?.title}...`);
    } else {
      alert('请先选择一个优化版本');
    }
  };

  const handleNotSatisfied = () => {
    setShowSuggestions(true);
  };

  const handleAcceptSuggestion = (suggestion: any) => {
    if (suggestion.needsPractice) {
      // 跳转到实践空间
      navigate('/practice', { state: { projectType: suggestion.id } });
    } else {
      // AI直接优化
      setIsOptimizing(true);
      setTimeout(() => {
        setIsOptimizing(false);
        alert('优化完成！');
      }, 1500);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      {/* 头部 */}
      <div className="flex items-center mb-6">
        <button 
          onClick={() => navigate('/resume/upload')}
          className="mr-3 p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          ←
        </button>
        <h1 className="text-xl font-semibold">分析结果</h1>
      </div>

      {/* 评分 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl p-6 shadow-md mb-6"
      >
        <div className="text-center mb-4">
          <div className="text-3xl font-bold text-blue-500 mb-2">
            {analysisData.score}/100
          </div>
          <div className="text-gray-600">📊 综合评分</div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-3">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${analysisData.score}%` }}
            transition={{ delay: 0.5, duration: 1 }}
            className="bg-blue-500 h-3 rounded-full"
          />
        </div>
      </motion.div>

      {/* 优点 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl p-4 shadow-md mb-4"
      >
        <h3 className="font-semibold text-green-600 mb-3">✅ 优点：</h3>
        {analysisData.strengths.map((strength: string, index: number) => (
          <div key={index} className="flex items-center mb-2">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
            <span className="text-gray-700">{strength}</span>
          </div>
        ))}
      </motion.div>

      {/* 待改进 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl p-4 shadow-md mb-6"
      >
        <h3 className="font-semibold text-orange-600 mb-3">⚠️ 待改进：</h3>
        {analysisData.improvements.map((item: ImprovementItem, index: number) => (
          <div key={index} className="flex items-center mb-3 last:mb-0">
            <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
            <span className="text-gray-700 flex-1">{item.text}</span>
          </div>
        ))}
      </motion.div>

      {/* AI优化按钮 */}
      {!showOptimizations && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleGetOptimizations}
          disabled={isOptimizing}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-lg hover:shadow-lg transition-all mb-4"
        >
          {isOptimizing ? (
            <span className="flex items-center justify-center">
              <i className="fas fa-spinner fa-spin mr-2"></i>
              AI正在生成优化版本...
            </span>
          ) : (
            <span className="flex items-center justify-center">
              <i className="fas fa-magic mr-2"></i>
              🤖 让AI帮我优化简历
            </span>
          )}
        </motion.button>
      )}

      {/* 优化版本选择 */}
      {showOptimizations && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-4 shadow-md mb-6"
        >
          <h3 className="font-semibold text-purple-600 mb-4">🎯 AI为你生成了3个优化版本：</h3>
          
          {optimizationVersions.map((version) => (
            <div
              key={version.id}
              onClick={() => handleSelectVersion(version.id)}
              className={`border-2 rounded-lg p-4 mb-3 cursor-pointer transition-all ${
                selectedVersion === version.id 
                  ? 'border-purple-500 bg-purple-50' 
                  : 'border-gray-200 hover:border-purple-300'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-semibold text-gray-800">{version.title}</h4>
                <span className="text-sm font-bold text-green-600">{version.score}/100</span>
              </div>
              <p className="text-gray-600 text-sm mb-2">{version.description}</p>
              <div className="flex flex-wrap gap-1">
                {version.changes.map((change, index) => (
                  <span key={index} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                    {change}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {/* 操作按钮 */}
      {showOptimizations && (
        <div className="space-y-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleDownload}
            className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors"
          >
            📥 下载选中版本
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleNotSatisfied}
            className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors"
          >
            😕 不满意，继续优化
          </motion.button>
        </div>
      )}

      {/* 优化建议 */}
      {showSuggestions && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-4 shadow-md mt-6"
        >
          <h3 className="font-semibold text-blue-600 mb-4">💡 AI建议你完成以下提升：</h3>
          
          {suggestions.map((suggestion) => (
            <div key={suggestion.id} className="border border-gray-200 rounded-lg p-3 mb-3">
              <h4 className="font-semibold text-gray-800 mb-1">{suggestion.title}</h4>
              <p className="text-gray-600 text-sm mb-3">{suggestion.description}</p>
              <button
                onClick={() => handleAcceptSuggestion(suggestion)}
                className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
                  suggestion.needsPractice 
                    ? 'bg-purple-500 text-white hover:bg-purple-600' 
                    : 'bg-blue-500 text-white hover:bg-blue-600'
                }`}
              >
                {suggestion.needsPractice ? '🚀 去实践空间完成' : '✨ 立即优化'}
              </button>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default ResumeAnalysis;