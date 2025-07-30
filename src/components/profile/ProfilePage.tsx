import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  education: string;
  major: string;
  graduationYear: string;
  skills: string[];
  experience: string;
}

interface UserStats {
  resumeScore: number;
  projectsCompleted: number;
  interviewsTaken: number;
  jobMatches: number;
}

const ProfilePage: React.FC<{ user: any }> = ({ user }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  
  const profileData: UserProfile = {
    name: user?.name || '张同学',
    email: user?.email || 'zhang@example.com',
    phone: '138****8888',
    education: '本科',
    major: '计算机科学与技术',
    graduationYear: '2024',
    skills: ['React', 'JavaScript', 'TypeScript', 'Node.js', 'Python'],
    experience: '2年实习经验'
  };

  const statsData: UserStats = {
    resumeScore: 75,
    projectsCompleted: 3,
    interviewsTaken: 2,
    jobMatches: 12
  };

  const menuItems = [
    { id: 'profile', label: '个人资料', icon: '👤' },
    { id: 'stats', label: '数据统计', icon: '📊' },
    { id: 'settings', label: '设置', icon: '⚙️' },
    { id: 'help', label: '帮助中心', icon: '❓' }
  ];

  const handleLogout = () => {
    if (window.confirm('确定要退出登录吗？')) {
      // 这里应该调用登出API
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* 头部 */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 pt-8 pb-12 px-4 text-white">
        <div className="max-w-md mx-auto flex flex-col items-center">
          <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-3xl mb-4">
            👤
          </div>
          <h1 className="text-2xl font-bold mb-1">{profileData.name}</h1>
          <p className="text-blue-100">{profileData.email}</p>
        </div>
      </div>

      {/* 标签页 */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30">
        <div className="flex max-w-md mx-auto">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex-1 py-4 px-2 text-center text-sm font-medium transition-colors ${
                activeTab === item.id
                  ? 'border-b-2 border-blue-500 text-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className="mr-1">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 内容区域 */}
      <div className="max-w-md mx-auto p-4">
        {/* 个人资料 */}
        {activeTab === 'profile' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h2 className="text-lg font-semibold mb-3">基本信息</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">姓名</span>
                  <span className="font-medium">{profileData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">邮箱</span>
                  <span className="font-medium">{profileData.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">手机</span>
                  <span className="font-medium">{profileData.phone}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h2 className="text-lg font-semibold mb-3">教育背景</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">学历</span>
                  <span className="font-medium">{profileData.education}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">专业</span>
                  <span className="font-medium">{profileData.major}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">毕业年份</span>
                  <span className="font-medium">{profileData.graduationYear}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h2 className="text-lg font-semibold mb-3">技能标签</h2>
              <div className="flex flex-wrap gap-2">
                {profileData.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h2 className="text-lg font-semibold mb-3">工作经验</h2>
              <p className="text-gray-700">{profileData.experience}</p>
            </div>
          </motion.div>
        )}

        {/* 数据统计 */}
        {activeTab === 'stats' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 shadow-sm text-center">
                <div className="text-3xl font-bold text-blue-500 mb-1">
                  {statsData.resumeScore}
                </div>
                <div className="text-gray-600">简历评分</div>
              </div>
              
              <div className="bg-white rounded-lg p-4 shadow-sm text-center">
                <div className="text-3xl font-bold text-green-500 mb-1">
                  {statsData.projectsCompleted}
                </div>
                <div className="text-gray-600">完成项目</div>
              </div>
              
              <div className="bg-white rounded-lg p-4 shadow-sm text-center">
                <div className="text-3xl font-bold text-purple-500 mb-1">
                  {statsData.interviewsTaken}
                </div>
                <div className="text-gray-600">模拟面试</div>
              </div>
              
              <div className="bg-white rounded-lg p-4 shadow-sm text-center">
                <div className="text-3xl font-bold text-orange-500 mb-1">
                  {statsData.jobMatches}
                </div>
                <div className="text-gray-600">职位匹配</div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h2 className="text-lg font-semibold mb-3">学习进度</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-600">简历优化</span>
                    <span className="text-gray-600">60%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full" 
                      style={{ width: '60%' }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-600">项目实战</span>
                    <span className="text-gray-600">40%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full" 
                      style={{ width: '40%' }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-600">求职准备</span>
                    <span className="text-gray-600">20%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-purple-500 h-2 rounded-full" 
                      style={{ width: '20%' }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 设置 */}
        {activeTab === 'settings' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h2 className="text-lg font-semibold mb-3">账号设置</h2>
              <div className="space-y-3">
                <button className="w-full text-left py-3 border-b border-gray-100 hover:bg-gray-50">
                  修改密码
                </button>
                <button className="w-full text-left py-3 border-b border-gray-100 hover:bg-gray-50">
                  绑定手机
                </button>
                <button className="w-full text-left py-3 border-b border-gray-100 hover:bg-gray-50">
                  绑定邮箱
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h2 className="text-lg font-semibold mb-3">通知设置</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span>系统通知</span>
                  <div className="relative inline-block w-10 mr-2 align-middle select-none">
                    <input 
                      type="checkbox" 
                      id="system-notifications"
                      className="sr-only"
                      defaultChecked
                    />
                    <label 
                      htmlFor="system-notifications"
                      className="block h-6 w-10 rounded-full bg-blue-500 cursor-pointer"
                    >
                      <div className="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition transform duration-200 ease-in-out"></div>
                    </label>
                  </div>
                </div>
                
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span>职位推荐</span>
                  <div className="relative inline-block w-10 mr-2 align-middle select-none">
                    <input 
                      type="checkbox" 
                      id="job-notifications"
                      className="sr-only"
                      defaultChecked
                    />
                    <label 
                      htmlFor="job-notifications"
                      className="block h-6 w-10 rounded-full bg-blue-500 cursor-pointer"
                    >
                      <div className="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition transform duration-200 ease-in-out"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h2 className="text-lg font-semibold mb-3">其他</h2>
              <div className="space-y-3">
                <button className="w-full text-left py-3 border-b border-gray-100 hover:bg-gray-50">
                  清除缓存
                </button>
                <button className="w-full text-left py-3 border-b border-gray-100 hover:bg-gray-50">
                  检查更新
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* 帮助中心 */}
        {activeTab === 'help' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h2 className="text-lg font-semibold mb-3">常见问题</h2>
              <div className="space-y-3">
                <button className="w-full text-left py-3 border-b border-gray-100 hover:bg-gray-50">
                  如何上传简历？
                </button>
                <button className="w-full text-left py-3 border-b border-gray-100 hover:bg-gray-50">
                  如何选择合适的项目？
                </button>
                <button className="w-full text-left py-3 border-b border-gray-100 hover:bg-gray-50">
                  面试技巧有哪些？
                </button>
                <button className="w-full text-left py-3 border-b border-gray-100 hover:bg-gray-50">
                  如何提高简历评分？
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h2 className="text-lg font-semibold mb-3">联系我们</h2>
              <div className="space-y-3">
                <div className="flex items-center py-2">
                  <span className="w-8 text-gray-500">📧</span>
                  <span>support@careerassistant.com</span>
                </div>
                <div className="flex items-center py-2">
                  <span className="w-8 text-gray-500">📞</span>
                  <span>400-123-4567</span>
                </div>
                <div className="flex items-center py-2">
                  <span className="w-8 text-gray-500">💬</span>
                  <span>在线客服</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 退出登录按钮 */}
        <div className="mt-6">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogout}
            className="w-full py-3 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors"
          >
            退出登录
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;