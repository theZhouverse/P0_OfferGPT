import React from 'react';
import ResumeUpload from '../resume/ResumeUpload';

const UploadTest: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h1 className="text-3xl font-bold text-center mb-4">简历上传功能演示</h1>
            <p className="text-gray-600 text-center mb-8">
              这是一个前端演示版本，展示了完整的AI简历解析流程
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-3xl mb-2">📄</div>
                <h3 className="font-semibold mb-2">文件上传</h3>
                <p className="text-sm text-gray-600">支持拖拽上传，多种格式</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-3xl mb-2">🤖</div>
                <h3 className="font-semibold mb-2">AI解析</h3>
                <p className="text-sm text-gray-600">智能识别简历内容结构</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-3xl mb-2">📊</div>
                <h3 className="font-semibold mb-2">分析报告</h3>
                <p className="text-sm text-gray-600">生成详细优化建议</p>
              </div>
            </div>
          </div>
          
          <ResumeUpload />
        </div>
      </div>
    </div>
  );
};

export default UploadTest;