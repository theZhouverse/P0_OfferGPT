import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const JobPreference: React.FC = () => {
  const navigate = useNavigate();
  const [preferences, setPreferences] = useState({
    position: '',
    cities: [] as string[],
    salaryRange: '',
    companySize: '',
    industries: [] as string[],
    workMode: ''
  });

  const positions = [
    '前端开发工程师', '后端开发工程师', '全栈开发工程师',
    '移动开发工程师', '数据分析师', 'AI工程师'
  ];

  const cities = [
    '北京', '上海', '深圳', '杭州', '广州', '成都',
    '南京', '武汉', '西安', '苏州'
  ];

  const salaryRanges = [
    '5K-8K', '8K-12K', '12K-18K', '18K-25K', '25K-35K', '35K+'
  ];

  const companySizes = [
    '不限', '创业公司(0-50人)', '中小企业(50-500人)', 
    '大型企业(500-5000人)', '超大企业(5000人+)'
  ];

  const industries = [
    '互联网', '金融', '教育', '医疗', '电商', '游戏'
  ];

  const workModes = [
    { key: 'fulltime', label: '全职' },
    { key: 'internship', label: '实习' },
    { key: 'parttime', label: '兼职' }
  ];

  const handleCityToggle = (city: string) => {
    setPreferences(prev => ({
      ...prev,
      cities: prev.cities.includes(city)
        ? prev.cities.filter(c => c !== city)
        : [...prev.cities, city]
    }));
  };

  const handleIndustryToggle = (industry: string) => {
    setPreferences(prev => ({
      ...prev,
      industries: prev.industries.includes(industry)
        ? prev.industries.filter(i => i !== industry)
        : [...prev.industries, industry]
    }));
  };

  const handleStartMatching = () => {
    if (preferences.position && preferences.cities.length > 0) {
      navigate('/job/list', { state: { preferences } });
    }
  };

  const canStartMatching = preferences.position && preferences.cities.length > 0;

  return (
    <div className="p-4 max-w-md mx-auto">
      {/* 头部 */}
      <div className="flex items-center mb-6">
        <button 
          onClick={() => navigate('/')}
          className="mr-3 p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          ←
        </button>
        <h1 className="text-xl font-semibold">岗位匹配</h1>
      </div>

      {/* 求职意向 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h2 className="text-lg font-medium mb-4">🎯 求职意向</h2>
        
        {/* 期望岗位 */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            期望岗位：
          </label>
          <select
            value={preferences.position}
            onChange={(e) => setPreferences(prev => ({ ...prev, position: e.target.value }))}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">请选择岗位</option>
            {positions.map((position) => (
              <option key={position} value={position}>{position}</option>
            ))}
          </select>
        </div>

        {/* 工作城市 */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            工作城市：
          </label>
          <div className="grid grid-cols-3 gap-2">
            {cities.map((city) => (
              <motion.button
                key={city}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleCityToggle(city)}
                className={`p-2 rounded-lg border transition-colors text-sm ${
                  preferences.cities.includes(city)
                    ? 'bg-blue-500 text-white border-blue-500'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300'
                }`}
              >
                {city}
              </motion.button>
            ))}
          </div>
          {preferences.cities.length > 0 && (
            <div className="mt-2 text-sm text-gray-600">
              已选择：{preferences.cities.join('、')}
            </div>
          )}
        </div>

        {/* 薪资范围 */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            薪资范围：
          </label>
          <select
            value={preferences.salaryRange}
            onChange={(e) => setPreferences(prev => ({ ...prev, salaryRange: e.target.value }))}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">请选择薪资范围</option>
            {salaryRanges.map((range) => (
              <option key={range} value={range}>{range}</option>
            ))}
          </select>
        </div>

        {/* 公司规模 */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            公司规模：
          </label>
          <select
            value={preferences.companySize}
            onChange={(e) => setPreferences(prev => ({ ...prev, companySize: e.target.value }))}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">请选择公司规模</option>
            {companySizes.map((size) => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </div>
      </motion.div>

      {/* 公司偏好 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <h2 className="text-lg font-medium mb-3">🏢 公司偏好</h2>
        <div className="grid grid-cols-3 gap-2">
          {industries.map((industry) => (
            <motion.button
              key={industry}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleIndustryToggle(industry)}
              className={`p-3 rounded-lg border transition-colors text-sm flex items-center justify-center ${
                preferences.industries.includes(industry)
                  ? 'bg-green-500 text-white border-green-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-green-300'
              }`}
            >
              <span className="mr-1">
                {preferences.industries.includes(industry) ? '☑️' : '☐'}
              </span>
              {industry}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* 工作模式 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-8"
      >
        <h2 className="text-lg font-medium mb-3">⚡ 工作模式</h2>
        <div className="space-y-2">
          {workModes.map((mode) => (
            <motion.button
              key={mode.key}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => setPreferences(prev => ({ ...prev, workMode: mode.key }))}
              className={`w-full p-3 rounded-lg border transition-colors text-left flex items-center ${
                preferences.workMode === mode.key
                  ? 'bg-purple-500 text-white border-purple-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-purple-300'
              }`}
            >
              <span className="mr-3">
                {preferences.workMode === mode.key ? '●' : '○'}
              </span>
              {mode.label}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* 开始匹配按钮 */}
      <motion.button
        whileHover={{ scale: canStartMatching ? 1.02 : 1 }}
        whileTap={{ scale: canStartMatching ? 0.98 : 1 }}
        onClick={handleStartMatching}
        disabled={!canStartMatching}
        className={`w-full py-3 rounded-lg font-medium transition-colors ${
          canStartMatching
            ? 'bg-blue-500 text-white hover:bg-blue-600'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        开始匹配岗位
      </motion.button>

      {!canStartMatching && (
        <p className="text-sm text-gray-500 text-center mt-2">
          请至少选择期望岗位和工作城市
        </p>
      )}
      
      {/* 匹配说明 */}
      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-700">
          💡 我们将根据您的偏好为您精准匹配合适的职位
        </p>
      </div>
    </div>
  );
};

export default JobPreference;