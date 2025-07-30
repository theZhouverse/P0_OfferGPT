import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const ResumeUpload: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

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
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          // 模拟上传完成后的处理
          setTimeout(() => {
            setIsUploading(false);
            navigate('/resume/analysis');
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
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
          {!isUploading ? (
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