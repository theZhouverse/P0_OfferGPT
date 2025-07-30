import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';

interface LoginPageProps {
  onLogin: (status: boolean, userData?: any) => void;
  setUser: (user: any) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, setUser }) => {
  const [showPhoneLogin, setShowPhoneLogin] = useState(false);
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleWechatLogin = useCallback(() => {
    setLoading(true);
    // 模拟微信登录
    setTimeout(() => {
      const userData = { name: '张同学', email: 'zhang@example.com' };
      setUser(userData);
      onLogin(true, userData);
      setLoading(false);
    }, 1000);
  }, [onLogin, setUser]);

  const handlePhoneLogin = useCallback(() => {
    if (phone && code) {
      setLoading(true);
      // 模拟手机号登录
      setTimeout(() => {
        const userData = { name: '张同学', email: 'zhang@example.com' };
        setUser(userData);
        onLogin(true, userData);
        setLoading(false);
      }, 1000);
    }
  }, [phone, code, onLogin, setUser]);

  const handleGuestMode = useCallback(() => {
    setLoading(true);
    // 模拟游客模式
    setTimeout(() => {
      const userData = { name: '游客', email: '' };
      setUser(userData);
      onLogin(true, userData);
      setLoading(false);
    }, 500);
  }, [onLogin, setUser]);

  const handleGetCode = useCallback(() => {
    if (phone) {
      alert(`验证码已发送至 ${phone}`);
    } else {
      alert('请输入手机号');
    }
  }, [phone]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            职业发展助手 🚀
          </h1>
          <p className="text-gray-600">助力您的职业发展之路</p>
        </div>

        {!showPhoneLogin ? (
          <div className="space-y-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleWechatLogin}
              disabled={loading}
              className={`w-full bg-green-500 text-white py-3 rounded-lg font-medium transition-colors ${
                loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-green-600'
              }`}
              aria-busy={loading}
            >
              {loading ? '登录中...' : '微信登录'}
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowPhoneLogin(true)}
              disabled={loading}
              className={`w-full bg-blue-500 text-white py-3 rounded-lg font-medium transition-colors ${
                loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-blue-600'
              }`}
              aria-disabled={loading}
            >
              手机号登录
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleGuestMode}
              disabled={loading}
              className={`w-full bg-gray-500 text-white py-3 rounded-lg font-medium transition-colors ${
                loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-gray-600'
              }`}
              aria-busy={loading}
            >
              {loading ? '进入中...' : '游客体验模式'}
            </motion.button>
          </div>
        ) : (
          <div className="space-y-4">
            <input
              type="tel"
              placeholder="请输入手机号"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              aria-label="手机号"
            />
            
            <div className="flex space-x-2">
              <input
                type="text"
                placeholder="验证码"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                aria-label="验证码"
              />
              <button 
                onClick={handleGetCode}
                className="px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                aria-label="获取验证码"
              >
                获取验证码
              </button>
            </div>
            
            <button
              onClick={handlePhoneLogin}
              disabled={loading || !phone || !code}
              className={`w-full py-3 rounded-lg font-medium transition-colors ${
                loading || !phone || !code
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-blue-500 text-white hover:bg-blue-600'
              }`}
              aria-disabled={loading || !phone || !code}
              aria-busy={loading}
            >
              {loading ? '登录中...' : '登录'}
            </button>
            
            <button
              onClick={() => setShowPhoneLogin(false)}
              disabled={loading}
              className={`w-full py-2 transition-colors ${
                loading ? 'text-gray-400 cursor-not-allowed' : 'text-gray-600 hover:text-gray-800'
              }`}
              aria-disabled={loading}
            >
              返回
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default LoginPage;