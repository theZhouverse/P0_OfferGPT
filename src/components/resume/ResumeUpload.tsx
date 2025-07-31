import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const ResumeUpload: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [error, setError] = useState('');
  const [parsingStep, setParsingStep] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [currentParsingText, setCurrentParsingText] = useState('');

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // 验证文件类型
      const validTypes = ['application/pdf', 'application/msword', 
                         'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                         'image/jpeg', 'image/png'];
      if (!validTypes.includes(file.type)) {
        setError('请上传PDF、Word或图片格式的文件');
        return;
      }
      
      // 验证文件大小（最大10MB）
      if (file.size > 10 * 1024 * 1024) {
        setError('文件大小不能超过10MB');
        return;
      }
      
      setError('');
      uploadFile(file);
    }
  };

  const uploadFile = (file: File) => {
    setIsUploading(true);
    setUploadProgress(0);
    setError('');
    
    // 模拟上传进度
    const uploadInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(uploadInterval);
          // 上传完成后开始AI解析
          setTimeout(() => {
            setIsUploading(false);
            startAiAnalysis();
          }, 500);
          return 100;
        }
        return prev + 15;
      });
    }, 150);
  };

  const startAiAnalysis = () => {
    setIsAnalyzing(true);
    setParsingStep(0);
    setAnalysisProgress(0);
    
    const parsingSteps = [
      { text: '📄 正在读取文件内容...', duration: 1000 },
      { text: '🔍 AI正在分析简历结构...', duration: 1500 },
      { text: '🧠 智能提取个人信息...', duration: 1200 },
      { text: '💼 解析工作经历和项目...', duration: 1800 },
      { text: '🎓 识别教育背景和技能...', duration: 1000 },
      { text: '✨ 生成优化建议...', duration: 1500 },
      { text: '📊 准备分析报告...', duration: 800 }
    ];

    let currentStep = 0;
    let totalProgress = 0;

    const processStep = () => {
      if (currentStep < parsingSteps.length) {
        const step = parsingSteps[currentStep];
        setCurrentParsingText(step.text);
        setParsingStep(currentStep + 1);
        
        // 模拟该步骤的进度
        const stepProgress = 100 / parsingSteps.length;
        const stepInterval = setInterval(() => {
          totalProgress += stepProgress / (step.duration / 50);
          setAnalysisProgress(Math.min(totalProgress, (currentStep + 1) * stepProgress));
        }, 50);

        setTimeout(() => {
          clearInterval(stepInterval);
          currentStep++;
          if (currentStep >= parsingSteps.length) {
            // 所有步骤完成
            setAnalysisProgress(100);
            setTimeout(() => {
              setIsAnalyzing(false);
              setShowCelebration(true);
            }, 500);
          } else {
            processStep();
          }
        }, step.duration);
      }
    };

    processStep();
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      // 验证文件类型
      const validTypes = ['application/pdf', 'application/msword', 
                         'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                         'image/jpeg', 'image/png'];
      if (!validTypes.includes(file.type)) {
        setError('请上传PDF、Word或图片格式的文件');
        return;
      }
      
      // 验证文件大小（最大10MB）
      if (file.size > 10 * 1024 * 1024) {
        setError('文件大小不能超过10MB');
        return;
      }
      
      setError('');
      uploadFile(file);
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      {/* 头部 */}
      <div className="flex items-center mb-8">
        <button 
          onClick={() => navigate('/')}
          className="mr-3 p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          ←
        </button>
        <h1 className="text-2xl font-bold text-gray-800">简历修改</h1>
      </div>

      {/* 主要内容区域 */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            {showCelebration ? (
              /* 庆祝动画界面 */
              <motion.div
                key="celebration"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="text-center"
              >
                {/* 庆祝动画 */}
                <motion.div
                  initial={{ y: -50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="mb-8"
                >
                  <div className="text-8xl mb-4">🎉</div>
                  <motion.div
                    animate={{ 
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                    className="text-6xl mb-4"
                  >
                    🤖
                  </motion.div>
                  <h2 className="text-3xl font-bold text-green-600 mb-2">太棒了！</h2>
                  <p className="text-xl text-gray-700 mb-8">
                    AI小O已经成功解析了你的简历，并为你准备了详细的分析报告
                  </p>
                </motion.div>

                {/* 巨大的查看报告按钮 */}
                <motion.button
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/resume/analysis')}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-8 px-12 rounded-2xl text-2xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 transform"
                >
                  <div className="flex items-center justify-center space-x-4">
                    <span className="text-4xl">📊</span>
                    <span>立即查看我的简历分析报告</span>
                    <span className="text-4xl">✨</span>
                  </div>
                </motion.button>

                {/* 装饰性元素 */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="mt-8 flex justify-center space-x-8 text-4xl"
                >
                  <motion.span
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                  >
                    ⭐
                  </motion.span>
                  <motion.span
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                  >
                    🚀
                  </motion.span>
                  <motion.span
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                  >
                    💎
                  </motion.span>
                </motion.div>
              </motion.div>
            ) : isAnalyzing ? (
              /* AI解析界面 */
              <motion.div
                key="analyzing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center"
              >
                <motion.div
                  animate={{ 
                    rotate: 360,
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                    scale: { duration: 2, repeat: Infinity }
                  }}
                  className="text-8xl mb-6"
                >
                  🤖
                </motion.div>
                
                <h3 className="text-2xl font-medium mb-2">AI小O正在智能解析你的简历</h3>
                <p className="text-gray-600 mb-8 text-lg">请稍等，这个过程通常需要10-15秒</p>
                
                {/* 解析步骤 */}
                <div className="mb-8 space-y-4">
                  {[
                    '📄 读取文件内容',
                    '🔍 分析简历结构', 
                    '🧠 提取个人信息',
                    '💼 解析工作经历',
                    '🎓 识别教育背景',
                    '✨ 生成优化建议',
                    '📊 准备分析报告'
                  ].map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0.3, x: -20 }}
                      animate={{ 
                        opacity: parsingStep > index ? 1 : 0.3,
                        x: parsingStep > index ? 0 : -20,
                        scale: parsingStep === index + 1 ? 1.05 : 1
                      }}
                      className={`flex items-center justify-center space-x-3 p-3 rounded-lg transition-all ${
                        parsingStep > index ? 'bg-green-50 text-green-700' : 
                        parsingStep === index + 1 ? 'bg-blue-50 text-blue-700' : 'text-gray-400'
                      }`}
                    >
                      <span className="text-xl">{step.split(' ')[0]}</span>
                      <span className="font-medium">{step.substring(step.indexOf(' ') + 1)}</span>
                      {parsingStep > index && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="text-green-500"
                        >
                          ✓
                        </motion.span>
                      )}
                    </motion.div>
                  ))}
                </div>

                {/* 当前解析状态 */}
                <motion.div
                  key={currentParsingText}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6"
                >
                  <p className="text-lg font-medium text-blue-600">{currentParsingText}</p>
                </motion.div>
                
                {/* 进度条 */}
                <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${analysisProgress}%` }}
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-300"
                  />
                </div>
                
                <p className="text-gray-600">{Math.round(analysisProgress)}% 完成</p>
              </motion.div>
            ) : !isUploading ? (
            <>
              {/* 拖拽上传区域 */}
              <motion.div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-12 text-center mb-8 transition-colors ${
                  isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
                }`}
              >
                <div className="text-8xl mb-6">📄</div>
                <h3 className="text-2xl font-medium mb-4">拖拽或点击上传简历</h3>
                <p className="text-gray-600 mb-6 text-lg">支持格式：PDF、Word、图片（最大10MB）</p>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleFileSelect}
                  className="bg-blue-500 text-white px-8 py-4 rounded-lg hover:bg-blue-600 transition-colors text-lg font-medium"
                >
                  📁 选择文件
                </motion.button>
                
                {error && (
                  <p className="text-red-500 text-sm mt-4">{error}</p>
                )}
              </motion.div>

              <div className="text-center text-gray-500 mb-8 text-lg">或者</div>

              {/* 在线编辑按钮 */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/resume/analysis')}
                className="w-full bg-green-500 text-white py-4 rounded-lg hover:bg-green-600 transition-colors text-lg font-medium"
              >
                ✏️ 在线编辑简历
              </motion.button>
            </>
          ) : (
            /* 上传进度 */
            <motion.div
              key="uploading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center"
            >
              <div className="text-8xl mb-6">📤</div>
              <h3 className="text-2xl font-medium mb-6">正在上传简历...</h3>
              
              <div className="w-full bg-gray-200 rounded-full h-4 mb-6">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${uploadProgress}%` }}
                  className="bg-blue-500 h-4 rounded-full transition-all duration-300"
                />
              </div>
              
              <p className="text-gray-600 text-lg">{uploadProgress}%</p>
              
              {error && (
                <p className="text-red-500 text-sm mt-4">{error}</p>
              )}
            </motion.div>
          )}
          </AnimatePresence>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
};

export default ResumeUpload;