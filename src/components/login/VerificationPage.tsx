import React, { useState, useEffect } from 'react';

interface VerificationPageProps {
  onComplete: () => void;
}

const VerificationPage: React.FC<VerificationPageProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(1);
  const [verificationStatus, setVerificationStatus] = useState('支付宝账号验证中');
  const [aiMessage, setAiMessage] = useState('支付宝账号验证成功！正在验证你的学生身份...');
  const [showAiAssistant, setShowAiAssistant] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + 1;
        
        // 步骤1：支付宝账号验证 (30%)
        if (newProgress === 30) {
          setCurrentStep(2);
          setVerificationStatus('学生身份认证中');
          setShowAiAssistant(true);
          setAiMessage('支付宝账号验证成功！正在验证你的学生身份...');
        }
        
        // 步骤2：学生身份认证 (70%)
        if (newProgress === 70) {
          setCurrentStep(3);
          setVerificationStatus('福利准备中');
          setAiMessage('学生身份验证成功！正在为你准备专属福利...');
        }
        
        // 完成验证 (100%)
        if (newProgress === 100) {
          clearInterval(interval);
          setVerificationStatus('验证成功！');
          setAiMessage('太棒了！你的学生身份已验证通过，所有功能已为你解锁。现在让我们开始优化你的简历吧！');
          
          // 延迟2秒后跳转到主应用
          setTimeout(() => {
            onComplete();
          }, 2000);
        }
        
        return newProgress;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [onComplete]);

  const getStepIcon = (step: number) => {
    if (step < currentStep) {
      return <i className="fas fa-check"></i>;
    } else if (step === currentStep && progress < 100) {
      return <i className="fas fa-spinner fa-spin"></i>;
    } else if (step === currentStep && progress === 100) {
      return <i className="fas fa-check"></i>;
    } else {
      return step;
    }
  };

  const getStepClass = (step: number) => {
    if (step <= currentStep) {
      return 'w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs';
    } else {
      return 'w-6 h-6 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center text-xs';
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="text-center">
        {/* 品牌Logo */}
        <div className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-xl mb-8 shadow-lg animate-bounce">
          <i className="fas fa-graduation-cap text-white text-4xl"></i>
        </div>
        
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          正在为你准备专属服务...
        </h1>
        
        <p className="text-gray-600 mb-10">
          {verificationStatus}
        </p>
        
        {/* 进度动画 */}
        <div className="relative w-64 h-64 mx-auto mb-10">
          <div className="absolute inset-0 rounded-full border-8 border-gray-200 border-t-blue-500 animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <div className={`text-4xl mb-2 ${progress === 100 ? 'text-green-500' : 'text-blue-500'}`}>
              {progress === 100 ? (
                <i className="fas fa-check-circle"></i>
              ) : (
                <i className="fas fa-user-check"></i>
              )}
            </div>
            <span className="text-2xl font-bold text-gray-800">
              {progress}%
            </span>
          </div>
        </div>
        
        {/* 进度步骤 */}
        <div className="max-w-md mx-auto">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              支付宝账号验证
            </span>
            <span className="text-sm font-medium text-gray-600">
              学生身份认证
            </span>
            <span className="text-sm font-medium text-gray-600">
              福利准备
            </span>
          </div>
          
          <div className="relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 z-0"></div>
            <div 
              className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 -translate-y-1/2 z-10 transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
            <div className="flex justify-between relative z-20">
              <div className={getStepClass(1)}>
                {getStepIcon(1)}
              </div>
              <div className={getStepClass(2)}>
                {getStepIcon(2)}
              </div>
              <div className={getStepClass(3)}>
                {getStepIcon(3)}
              </div>
            </div>
          </div>
        </div>
        
        {/* AI助手提示 */}
        {showAiAssistant && (
          <div className="mt-10 max-w-md mx-auto">
            <div className="flex items-start">
              <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-full p-2 mr-3 flex-shrink-0">
                <i className="fas fa-robot text-white"></i>
              </div>
              <div className="bg-gray-100 rounded-xl p-3 rounded-tl-none max-w-[85%]">
                <p className="text-sm text-gray-700">
                  {aiMessage}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerificationPage;