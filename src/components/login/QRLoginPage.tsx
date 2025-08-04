import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';

interface QRLoginPageProps {
  onLogin: (status: boolean, userData?: any) => void;
  setUser: (user: any) => void;
}

const QRLoginPage: React.FC<QRLoginPageProps> = ({ onLogin, setUser }) => {
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showProgress, setShowProgress] = useState(false);

  useEffect(() => {
    // 生成二维码
    const generateQRCode = async () => {
      try {
        const url = await QRCode.toDataURL('https://offergpt.com/mobile-auth?token=demo123', {
          width: 200,
          margin: 2,
          color: {
            dark: '#1f2937',
            light: '#ffffff'
          }
        });
        setQrCodeUrl(url);
      } catch (err) {
        console.error('生成二维码失败:', err);
      }
    };

    generateQRCode();
  }, []);

  const handleQRScan = () => {
    setIsScanning(true);
    setShowProgress(true);
    
    // 模拟扫码验证进度 - 保留原有的1-100%动画
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 33;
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

  if (showProgress) {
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
            扫码登录验证中
          </p>
          
          {/* 进度动画 */}
          <div className="relative w-64 h-64 mx-auto mb-10">
            <div className="absolute inset-0 rounded-full border-8 border-gray-200 border-t-blue-500 animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <div className="text-4xl text-blue-500 mb-2">
                <i className="fas fa-qrcode"></i>
              </div>
              <span className="text-2xl font-bold text-gray-800">
                {progress}%
              </span>
            </div>
          </div>
          
          {/* 进度步骤 */}
          <div className="max-w-md mx-auto">
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">扫码验证</span>
              <span className="text-sm font-medium text-gray-600">身份确认</span>
              <span className="text-sm font-medium text-gray-600">登录成功</span>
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
                  {progress < 33 && "正在验证扫码信息..."}
                  {progress >= 33 && progress < 66 && "扫码成功！正在确认你的身份..."}
                  {progress >= 66 && progress < 100 && "身份确认完成！正在登录系统..."}
                  {progress >= 100 && "登录成功！欢迎来到OfferGPT专业简历编辑器！"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* 左侧：品牌介绍 */}
          <div className="text-center lg:text-left">
            <div className="inline-block bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-4 rounded-2xl mb-8 shadow-lg animate-bounce">
              <i className="fas fa-graduation-cap text-white text-5xl"></i>
            </div>
            
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
              OfferGPT
            </h1>
            
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              专业简历编辑器
            </h2>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              从小程序到PC端，无缝体验升级<br/>
              AI驱动的简历优化，让你的求职之路更顺畅
            </p>
            
            {/* 特色功能展示 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-blue-500 text-2xl mb-2">
                  <i className="fas fa-magic"></i>
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">AI智能优化</h3>
                <p className="text-sm text-gray-600">专业算法提升简历质量</p>
              </div>
              
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-purple-500 text-2xl mb-2">
                  <i className="fas fa-eye"></i>
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">实时预览</h3>
                <p className="text-sm text-gray-600">所见即所得的编辑体验</p>
              </div>
              
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-green-500 text-2xl mb-2">
                  <i className="fas fa-rocket"></i>
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">项目实践</h3>
                <p className="text-sm text-gray-600">一键注入实践项目经历</p>
              </div>
              
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-orange-500 text-2xl mb-2">
                  <i className="fas fa-graduation-cap"></i>
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">毕设统一</h3>
                <p className="text-sm text-gray-600">求职与毕设完美结合</p>
              </div>
            </div>
          </div>
          
          {/* 右侧：扫码登录 */}
          <div className="flex justify-center">
            <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  扫码登录
                </h3>
                <p className="text-gray-600">
                  使用手机小程序扫描二维码
                </p>
              </div>
              
              {/* 二维码区域 */}
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 mb-6">
                <div className="text-center">
                  {qrCodeUrl ? (
                    <div className="relative">
                      <img 
                        src={qrCodeUrl} 
                        alt="登录二维码" 
                        className="mx-auto rounded-xl shadow-lg"
                      />
                      {!isScanning && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="bg-blue-500/10 rounded-full p-4 animate-pulse">
                            <i className="fas fa-qrcode text-blue-500 text-3xl"></i>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="w-48 h-48 mx-auto bg-gray-200 rounded-xl flex items-center justify-center">
                      <div className="text-gray-400">
                        <i className="fas fa-spinner fa-spin text-3xl"></i>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              {/* 操作说明 */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm text-gray-600">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mr-3 text-xs font-bold">1</div>
                  <span>打开支付宝搜索"OfferGPT"</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mr-3 text-xs font-bold">2</div>
                  <span>进入小程序，点击"扫码登录"</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mr-3 text-xs font-bold">3</div>
                  <span>扫描上方二维码完成登录</span>
                </div>
              </div>
              
              {/* 模拟扫码按钮（用于demo演示） */}
              <button
                onClick={handleQRScan}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center"
              >
                <i className="fas fa-mobile-alt mr-2"></i>
                模拟扫码登录 (Demo)
              </button>
              
              {/* AI助手提示 */}
              <div className="mt-6">
                <div className="flex items-start">
                  <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-full p-2 mr-3 flex-shrink-0">
                    <i className="fas fa-robot text-white text-sm"></i>
                  </div>
                  <div className="bg-gray-100 rounded-xl p-3 rounded-tl-none">
                    <p className="text-sm text-gray-700">
                      嗨！我是你的AI助手小O。扫码登录后，我将在PC端为你提供专业的简历编辑服务，让我们一起打造一份出色的简历吧！
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRLoginPage;
