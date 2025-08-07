import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface ResumeUploadProps {
  onUploadComplete?: () => void; // 新增回调
  showBackButton?: boolean; // 是否显示返回按钮
  onBack?: () => void; // 返回回调
}

const ResumeUpload: React.FC<ResumeUploadProps> = ({ 
  onUploadComplete,
  showBackButton = true, // 改为默认显示
  onBack
}) => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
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
            // 所有步骤完成，直接跳转到优化页面
            setAnalysisProgress(100);
            setTimeout(() => {
              handleContinueToOptimization();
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

  const handleContinueToOptimization = () => {
    if (onUploadComplete) {
      onUploadComplete();
    } else {
      navigate('/resume/analysis');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* PC端导航栏 */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={onBack || (() => navigate(-1))}
                className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200 font-medium border border-gray-200 hover:border-gray-300 bg-white shadow-sm"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                
              </button>
              <div className="h-8 w-px bg-gray-300"></div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">简历上传</h1>
                <p className="text-sm text-gray-600">上传你的简历，让AI为你进行智能优化</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>安全上传</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>AI智能分析</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 主要内容区域 - PC端布局 */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* 左侧信息面板 */}
          <div className="lg:col-span-1 space-y-6">
            {/* 功能介绍 */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                AI智能优化
              </h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>智能识别简历结构和内容</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>提供个性化优化建议</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>生成多种专业模板</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>实时预览优化效果</span>
                </li>
              </ul>
            </div>

            {/* 支持格式 */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                支持格式
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <div className="w-6 h-6 bg-red-100 rounded flex items-center justify-center">
                    <span className="text-xs font-medium text-red-600">PDF</span>
                  </div>
                  <span>PDF文档</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
                    <span className="text-xs font-medium text-blue-600">DOC</span>
                  </div>
                  <span>Word文档</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <div className="w-6 h-6 bg-purple-100 rounded flex items-center justify-center">
                    <span className="text-xs font-medium text-purple-600">JPG</span>
                  </div>
                  <span>图片格式</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <div className="w-6 h-6 bg-orange-100 rounded flex items-center justify-center">
                    <span className="text-xs font-medium text-orange-600">PNG</span>
                  </div>
                  <span>图片格式</span>
                </div>
              </div>
              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500">文件大小限制：最大 10MB</p>
              </div>
            </div>

            {/* 隐私保护 */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                隐私保护
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                你的个人信息将被严格保护，仅用于AI模板推荐和简历生成。
              </p>
              <div className="grid grid-cols-1 gap-2">
                <div className="flex items-center space-x-2 text-xs text-gray-500">
                  <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>数据加密传输</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-gray-500">
                  <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>隐私信息保护</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-gray-500">
                  <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>可随时删除数据</span>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧主要上传区域 */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {isAnalyzing ? (
                /* AI解析界面 - PC优化版 */
                <motion.div
                  key="analyzing"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-3xl shadow-lg border border-gray-100 p-12"
                >
                  <div className="text-center">
                    <motion.div
                      animate={{ 
                        rotate: 360,
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ 
                        rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                        scale: { duration: 2, repeat: Infinity }
                      }}
                      className="text-6xl mb-8"
                    >
                      🤖
                    </motion.div>
                    
                    <h3 className="text-3xl font-bold text-gray-900 mb-3">AI正在智能解析你的简历</h3>
                    <p className="text-gray-600 mb-12 text-lg">请稍等，这个过程通常需要10-15秒</p>
                    
                    {/* 解析步骤 - PC优化布局 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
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
                            scale: parsingStep === index + 1 ? 1.02 : 1
                          }}
                          className={`flex items-center space-x-3 p-4 rounded-xl transition-all ${
                            parsingStep > index ? 'bg-green-50 text-green-700 border border-green-200' : 
                            parsingStep === index + 1 ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'text-gray-400 border border-gray-100'
                          }`}
                        >
                          <span className="text-2xl">{step.split(' ')[0]}</span>
                          <span className="font-medium text-sm">{step.substring(step.indexOf(' ') + 1)}</span>
                          {parsingStep > index && (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="text-green-500 ml-auto"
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
                      className="mb-8"
                    >
                      <p className="text-xl font-medium text-blue-600">{currentParsingText}</p>
                    </motion.div>
                    
                    {/* 进度条 */}
                    <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${analysisProgress}%` }}
                        className="bg-gradient-to-r from-blue-500 to-indigo-500 h-3 rounded-full transition-all duration-300"
                      />
                    </div>
                    
                    <p className="text-gray-600 text-lg font-medium">{Math.round(analysisProgress)}% 完成</p>
                  </div>
                </motion.div>
              ) : !isUploading ? (
                /* 上传界面 - PC优化版 */
                <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-12">
                  {/* 拖拽上传区域 */}
                  <motion.div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-16 text-center mb-8 transition-all duration-300 ${
                      isDragging ? 'border-blue-500 bg-blue-50 scale-105' : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div className="text-6xl mb-8">📄</div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">拖拽或点击上传简历</h3>
                    <p className="text-gray-600 mb-8 text-lg">支持格式：PDF、Word、图片（最大10MB）</p>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleFileSelect}
                      className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-12 py-4 rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 text-lg font-semibold shadow-lg hover:shadow-xl"
                    >
                      <span className="flex items-center space-x-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        <span>选择文件上传</span>
                      </span>
                    </motion.button>
                    
                    {error && (
                      <motion.p 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-sm mt-6 bg-red-50 border border-red-200 rounded-lg p-3"
                      >
                        {error}
                      </motion.p>
                    )}
                  </motion.div>

                  {/* 上传提示 - PC优化版 */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6">
                    <div className="flex items-start">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </div>
                      <div className="ml-4 flex-1">
                        <h4 className="font-semibold text-blue-900 mb-3 text-lg">上传提示</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="flex items-center space-x-2 text-sm text-blue-700">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                            <span>确保简历内容清晰完整</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-blue-700">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                            <span>支持中英文简历</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-blue-700">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                            <span>AI将自动识别并优化格式</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-blue-700">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                            <span>个人信息将被严格保护</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
              ) : (
                /* 上传进度 - PC优化版 */
                <motion.div
                  key="uploading"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-3xl shadow-lg border border-gray-100 p-12 text-center"
                >
                  <div className="text-6xl mb-8">📤</div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-8">正在上传简历...</h3>
                  
                  <div className="w-full bg-gray-200 rounded-full h-4 mb-8">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${uploadProgress}%` }}
                      className="bg-gradient-to-r from-blue-500 to-indigo-500 h-4 rounded-full transition-all duration-300"
                    />
                  </div>
                  
                  <p className="text-gray-600 text-xl font-medium">{uploadProgress}%</p>
                  
                  {error && (
                    <motion.p 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-500 text-sm mt-6 bg-red-50 border border-red-200 rounded-lg p-3"
                    >
                      {error}
                    </motion.p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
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