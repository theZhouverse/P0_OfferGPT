import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const ResumeAnalysis: React.FC = () => {
  const navigate = useNavigate();
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingItem, setEditingItem] = useState('');

  const analysisData = {
    score: 75,
    strengths: [
      '教育背景完整',
      '技能描述清晰'
    ],
    improvements: [
      { text: '项目经验描述过于简单', action: 'modify' },
      { text: '缺少量化成果', action: 'optimize' },
      { text: '格式不够专业', action: 'beautify' }
    ]
  };

  const handleAction = (action: string, text: string) => {
    setEditingItem(text);
    setShowEditModal(true);
  };

  const handleDownload = () => {
    // 模拟下载
    alert('简历下载中...');
  };

  const handleReanalyze = () => {
    navigate('/resume/upload');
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
        {analysisData.strengths.map((strength, index) => (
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
        {analysisData.improvements.map((item, index) => (
          <div key={index} className="flex items-center justify-between mb-3 last:mb-0">
            <div className="flex items-center flex-1">
              <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
              <span className="text-gray-700 flex-1">{item.text}</span>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleAction(item.action, item.text)}
              className="ml-2 px-3 py-1 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition-colors"
            >
              {item.action === 'modify' ? '修改' : 
               item.action === 'optimize' ? '优化' : '美化'}
            </motion.button>
          </div>
        ))}
      </motion.div>

      {/* 操作按钮 */}
      <div className="flex space-x-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleDownload}
          className="flex-1 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors"
        >
          📥 下载优化版
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleReanalyze}
          className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600 transition-colors"
        >
          🔄 重新分析
        </motion.button>
      </div>

      {/* 编辑模态框 */}
      {showEditModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setShowEditModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-xl p-6 w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-semibold mb-4">编辑建议</h3>
            <p className="text-gray-600 mb-4">{editingItem}</p>
            <textarea
              className="w-full p-3 border border-gray-300 rounded-lg mb-4 h-24 resize-none"
              placeholder="请输入修改内容..."
            />
            <div className="flex space-x-3">
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600 transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                保存
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default ResumeAnalysis;