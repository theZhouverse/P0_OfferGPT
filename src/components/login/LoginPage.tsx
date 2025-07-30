import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: (status: boolean, userData?: any) => void;
  setUser: (user: any) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, setUser }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showVerification, setShowVerification] = useState(false);

  const handleAlipayLogin = () => {
    setIsLoading(true);
    setShowVerification(true);
    
    // 模拟验证进度
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 33;
      // 确保进度不超过100%
      if (currentProgress > 100) {
        currentProgress = 100;
      }
      setProgress(currentProgress);
      
      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          const userData = {
            name: '张同学',
            avatar: 'https://design.gemcoder.com/staticResource/echoAiSystemImages/8fdbad2fe57648d17e58ca1f582ac4f5.png',
            studentId: '2021001234',
            university: '清华大学'
          };
          setUser(userData);
          onLogin(true, userData);
        }, 1000);
      }
    }, 1500);
  };

  const handleGuestLogin = () => {
    const guestData = {
      name: '游客用户',
      avatar: 'https://design.gemcoder.com/staticResource/echoAiSystemImages/8fdbad2fe57648d17e58ca1f582ac4f5.png',
      university: '未知院校',
      isGuest: true
    };
    setUser(guestData);
    onLogin(true, guestData);
  };

  if (showVerification) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 p-4">
        <div className="text-center">
          {/* 品牌Logo */}
          <div className="inline-block bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-3 rounded-xl mb-8 shadow-lg animate-bounce">
            <i className="fas fa-graduation-cap text-white text-4xl"></i>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            正在为你准备专属服务...
          </h1>
          <p className="text-gray-600 mb-10">
            支付宝账号验证中
          </p>
          
          {/* 进度动画 */}
          <div className="relative w-64 h-64 mx-auto mb-10">
            <div className="absolute inset-0 rounded-full border-8 border-gray-200 border-t-blue-500 animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <div className="text-4xl text-blue-500 mb-2">
                <i className="fas fa-user-check"></i>
              </div>
              <span className="text-2xl font-bold text-gray-800">
                {progress}%
              </span>
            </div>
          </div>
          
          {/* 进度步骤 */}
          <div className="max-w-md mx-auto">
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">支付宝账号验证</span>
              <span className="text-sm font-medium text-gray-600">学生身份认证</span>
              <span className="text-sm font-medium text-gray-600">福利准备</span>
            </div>
            <div className="relative">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 z-0"></div>
              <div 
                className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 -translate-y-1/2 z-10 transition-all duration-1000"
                style={{ width: `${progress}%` }}
              ></div>
              <div className="flex justify-between relative z-20">
                <div className={`w-6 h-6 rounded-full ${progress >= 33 ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-500'} flex items-center justify-center text-xs`}>
                  {progress >= 33 ? <i className="fas fa-check"></i> : '1'}
                </div>
                <div className={`w-6 h-6 rounded-full ${progress >= 66 ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-500'} flex items-center justify-center text-xs`}>
                  {progress >= 66 ? <i className="fas fa-check"></i> : '2'}
                </div>
                <div className={`w-6 h-6 rounded-full ${progress >= 100 ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-500'} flex items-center justify-center text-xs`}>
                  {progress >= 100 ? <i className="fas fa-check"></i> : '3'}
                </div>
              </div>
            </div>
          </div>
          
          {/* AI助手提示 */}
          <div className="mt-10 max-w-md mx-auto">
            <div className="flex items-start">
              <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-full p-2 mr-3">
                <i className="fas fa-robot text-white"></i>
              </div>
              <div className="bg-gray-100 rounded-xl p-3 rounded-tl-none max-w-[85%]">
                <p className="text-sm text-gray-700">
                  {progress < 33 && "支付宝账号验证中，请稍候..."}
                  {progress >= 33 && progress < 66 && "支付宝账号验证成功！正在验证你的学生身份..."}
                  {progress >= 66 && progress < 100 && "学生身份验证完成！正在为你准备专属福利..."}
                  {progress >= 100 && "太棒了！所有验证完成，欢迎来到OfferGPT！"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="w-full max-w-md">
        {/* 品牌Logo */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="inline-block bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-3 rounded-xl mb-4 shadow-lg animate-bounce">
            <i className="fas fa-graduation-cap text-white text-4xl"></i>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            OfferGPT
          </h1>
          <p className="text-gray-600 text-lg">
            大学生求职简历AI助手
          </p>
        </div>
        
        {/* 登录卡片 */}
        <div className="bg-white rounded-2xl shadow-xl p-8 animate-slide-up">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              欢迎使用OfferGPT
            </h2>
            <p className="text-gray-500">
              提升你的简历质量，增强求职竞争力
            </p>
          </div>
          
          {/* 授权说明 */}
          <div className="bg-blue-50 rounded-xl p-4 mb-6">
            <h3 className="font-semibold text-blue-700 mb-2 flex items-center">
              <i className="fas fa-info-circle mr-2"></i>
              授权说明
            </h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li className="flex items-start">
                <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                <span>获取基本信息用于账号注册</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                <span>验证学生身份以提供专属服务</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                <span>同步必要信用信息（可选）</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-shield-alt text-blue-500 mt-1 mr-2"></i>
                <span>我们重视隐私保护，不会泄露您的信息</span>
              </li>
            </ul>
          </div>
          
          {/* 小O温馨提示 */}
          <div className="flex items-start mb-8">
            <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-full p-2 mr-3">
              <i className="fas fa-robot text-white"></i>
            </div>
            <div className="bg-gray-100 rounded-xl p-3 rounded-tl-none max-w-[85%]">
              <p className="text-sm text-gray-700 italic">
                嗨！我是你的AI助手小O，完成授权登录后，我将为你提供简历优化、项目实践等专属服务哦~
              </p>
            </div>
          </div>
          
          {/* 登录按钮 */}
          <div className="space-y-4">
            <button 
              onClick={handleAlipayLogin}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center disabled:opacity-50"
            >
              <i className="fab fa-alipay text-xl mr-2"></i>
              同意授权并登录
            </button>
            <button 
              onClick={handleGuestLogin}
              className="w-full bg-white border border-gray-300 text-gray-700 font-medium py-3 px-4 rounded-xl hover:bg-gray-50 transition-all duration-300 flex items-center justify-center"
            >
              <i className="fas fa-user-secret mr-2"></i>
              暂不登录，游客体验
            </button>
          </div>
        </div>
        
        {/* 底部说明 */}
        <p className="text-center text-xs text-gray-500 mt-8">
          登录即表示同意我们的
          <a href="#" className="text-blue-500 hover:underline">服务条款</a>
          和
          <a href="#" className="text-blue-500 hover:underline">隐私政策</a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;