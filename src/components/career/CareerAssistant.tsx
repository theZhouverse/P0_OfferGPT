import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User } from '../../types';

interface CareerAssistantProps {
  user?: User;
  onCareerSelect?: (career: string) => void;
}

interface CareerOption {
  id: string;
  title: string;
  description: string;
  requirements: string[];
  prospects: string;
  averageSalary: string;
  icon: string;
  color: string;
  matchScore: number;
  gaps: string[];
}

interface HRInsight {
  id: string;
  title: string;
  content: string;
  category: 'resume' | 'interview' | 'salary' | 'workplace';
  icon: string;
  importance: 'high' | 'medium' | 'low';
}

interface AIImpactData {
  jobTitle: string;
  replacementRisk: number;
  timeframe: string;
  reasons: string[];
  suggestions: string[];
}

interface ValuableSkill {
  rank: number;
  skill: string;
  salaryBonus: string;
  demandGrowth: string;
  color: string;
}

const CareerAssistant: React.FC<CareerAssistantProps> = ({ user, onCareerSelect }) => {
  const [selectedCareer, setSelectedCareer] = useState<string>('');
  const [activeTab, setActiveTab] = useState('overview');
  const [careerOptions, setCareerOptions] = useState<CareerOption[]>([]);
  const [valuableSkills, setValuableSkills] = useState<ValuableSkill[]>([]);
  const [marketTrends, setMarketTrends] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // 模拟用户信息
  const userInfo = {
    name: user?.name || '张同学',
    major: '计算机科学与技术',
    year: '大三',
    skills: ['JavaScript', 'Python', 'React'],
    interests: ['前端开发', '数据分析', '人工智能']
  };

  // 获取职业数据
  useEffect(() => {
    const fetchCareerData = async () => {
      try {
        setLoading(true);
        
        // 获取职业选项
        const careerResponse = await fetch('http://localhost:5000/api/career/options');
        const careerData = await careerResponse.json();
        setCareerOptions(careerData);
        
        // 获取有价值技能
        const skillsResponse = await fetch('http://localhost:5000/api/career/skills');
        const skillsData = await skillsResponse.json();
        setValuableSkills(skillsData);
        
        // 获取市场趋势
        const trendsResponse = await fetch('http://localhost:5000/api/career/trends');
        const trendsData = await trendsResponse.json();
        setMarketTrends(trendsData);
        
      } catch (error) {
        console.error('获取职业数据失败:', error);
        // 使用默认数据作为后备
        setCareerOptions([
          {
            id: 'frontend',
            title: 'Web前端开发工程师',
            description: '负责网站和应用的用户界面开发，创造优秀的用户体验',
            requirements: ['HTML/CSS/JavaScript', 'React/Vue框架', '响应式设计', '前端工程化'],
            prospects: '随着移动互联网发展，前端开发需求持续增长，职业发展路径清晰',
            averageSalary: '12-25K',
            icon: '💻',
            color: 'blue',
            matchScore: 92,
            gaps: ['缺少实际项目经验', '对前端工程化工具不够熟悉', '需要提升设计审美能力']
          }
        ]);
        setValuableSkills([
          { rank: 1, skill: 'AI/机器学习', salaryBonus: '+40%', demandGrowth: '+156%', color: 'red' }
        ]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchCareerData();
  }, []);

  // HR真相数据
  const hrInsights: HRInsight[] = [
    {
      id: '1',
      title: '简历被秒拒的5个致命错误',
      content: '错别字、格式混乱、经历造假、技能夸大、缺少量化数据',
      category: 'resume',
      icon: '📄',
      importance: 'high'
    },
    {
      id: '2',
      title: 'HR筛选简历的隐藏指标',
      content: '学校排名权重30%、实习经历权重25%、项目经验权重20%、技能匹配权重25%',
      category: 'resume',
      icon: '🎯',
      importance: 'high'
    },
    {
      id: '3',
      title: '面试官最看重的3个品质',
      content: '学习能力、沟通表达、解决问题的思路',
      category: 'interview',
      icon: '💬',
      importance: 'medium'
    },
    {
      id: '4',
      title: '薪资谈判的黄金法则',
      content: '了解市场行情、展示自身价值、选择合适时机、留有谈判空间',
      category: 'salary',
      icon: '💰',
      importance: 'medium'
    }
  ];

  // AI冲击分析数据
  const aiImpactData: AIImpactData[] = [
    {
      jobTitle: 'Web前端开发',
      replacementRisk: 25,
      timeframe: '5-10年',
      reasons: ['UI设计可能被AI自动生成', '简单的页面开发可能被低代码平台替代'],
      suggestions: ['学习复杂交互设计', '掌握性能优化', '培养产品思维', '学习全栈开发']
    },
    {
      jobTitle: '软件测试',
      replacementRisk: 45,
      timeframe: '3-5年',
      reasons: ['自动化测试工具日益完善', 'AI可以生成测试用例'],
      suggestions: ['转向测试架构设计', '学习性能测试', '掌握安全测试', '培养业务理解能力']
    }
  ];

  // 加载状态处理
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">正在加载职业数据...</p>
        </div>
      </div>
    );
  }

  const selectedCareerData = careerOptions.find(career => career.id === selectedCareer);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* 头部横幅 */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white"
      >
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              🧭 求职导航 - AI时代的职业指南
            </h1>
            <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
              基于大数据分析，为你提供最真实的职场洞察<br />
              <span className="text-yellow-300 font-semibold">让每一个职业选择都有数据支撑</span>
            </p>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* 导航标签 */}
        <div className="bg-white rounded-xl shadow-sm mb-8 p-2">
          <div className="flex space-x-2">
            {[
              { id: 'overview', name: '🎯 职业概览', desc: '智能推荐' },
              { id: 'insights', name: '💡 HR真相', desc: '内幕揭秘' },
              { id: 'ai-impact', name: '🤖 AI冲击', desc: '风险分析' },
              { id: 'positions', name: '💼 精选职位', desc: '优质岗位' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-3 px-4 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <div className="text-center">
                  <div className="font-semibold text-sm">{tab.name}</div>
                  <div className="text-xs opacity-75">{tab.desc}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 职业概览Tab */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* 用户信息卡片 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                👋 你好，{userInfo.name}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl mb-2">🎓</div>
                  <div className="font-semibold">{userInfo.major}</div>
                  <div className="text-sm text-gray-600">{userInfo.year}</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl mb-2">💻</div>
                  <div className="font-semibold">技能掌握</div>
                  <div className="text-sm text-gray-600">{userInfo.skills.length} 项</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl mb-2">❤️</div>
                  <div className="font-semibold">兴趣方向</div>
                  <div className="text-sm text-gray-600">{userInfo.interests.length} 个</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl mb-2">🎯</div>
                  <div className="font-semibold">匹配度</div>
                  <div className="text-sm text-gray-600">92%</div>
                </div>
              </div>
            </div>

            {/* 职业推荐卡片 */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                🎯 为你推荐的职业方向
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {careerOptions.map((career) => (
                  <motion.div
                    key={career.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`bg-white rounded-xl shadow-lg p-6 cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                      selectedCareer === career.id ? 'ring-2 ring-blue-500' : ''
                    }`}
                    onClick={() => {
                       setSelectedCareer(career.id);
                       if (onCareerSelect) {
                         onCareerSelect(career.id);
                       }
                     }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-3xl">{career.icon}</span>
                      <div className="text-right">
                        <div className={`text-2xl font-bold text-${career.color}-600`}>
                          {career.matchScore}%
                        </div>
                        <div className="text-xs text-gray-500">匹配度</div>
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                      {career.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {career.description}
                    </p>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-green-600 font-semibold">
                        💰 {career.averageSalary}
                      </span>
                      <button className={`bg-${career.color}-500 text-white px-3 py-1 rounded-full text-xs hover:bg-${career.color}-600 transition-colors`}>
                        查看详情
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* 职业分析结果 */}
            {selectedCareerData && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-6">
                  📊 {selectedCareerData.title} 详细分析
                </h3>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* 优势分析 */}
                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-green-600">
                      ✅ 你的优势
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span className="text-gray-700">基础素质扎实，计算机专业背景</span>
                      </div>
                      <div className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span className="text-gray-700">有实际项目开发经验</span>
                      </div>
                      <div className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span className="text-gray-700">具备前端开发基础认知</span>
                      </div>
                    </div>
                  </div>

                  {/* 待提升分析 */}
                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-orange-600">
                      ⚠️ 需要提升的地方
                    </h4>
                    <div className="space-y-2">
                      {selectedCareerData.gaps.map((gap, index) => (
                        <div key={index} className="flex items-start">
                          <span className="text-orange-500 mr-2">↗</span>
                          <span className="text-gray-700">{gap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 解决方案推荐 */}
                <div className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6">
                  <h4 className="font-semibold text-lg mb-3 text-blue-600">
                    💡 提升建议
                  </h4>
                  <p className="text-gray-700 mb-4">
                    为了让你的简历在众多"{selectedCareerData.title}"求职者中脱颖而出，我建议你立刻进入 
                    <span className="font-bold text-blue-600"> [实践毕设助手]</span>，
                    我已经为你筛选了几个能够完美弥补这项短板的实践项目。
                  </p>
                  <button
                    onClick={() => window.location.href = '/practice'}
                    className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center"
                  >
                    <span className="mr-2">🚀</span>
                    进入实践空间
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* HR真相Tab */}
        {activeTab === 'insights' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="bg-gradient-to-r from-red-100 to-orange-100 rounded-2xl p-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  🔍 HR真相大揭秘
                </h2>
                <p className="text-gray-600 text-lg">
                  来自一线HR的内部分享，让你了解招聘的真实规则
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {hrInsights.map((insight, index) => (
                <motion.div
                  key={insight.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-white rounded-xl shadow-lg p-6 border-l-4 ${
                    insight.importance === 'high' ? 'border-red-500' : 
                    insight.importance === 'medium' ? 'border-orange-500' : 'border-gray-300'
                  }`}
                >
                  <div className="flex items-center mb-4">
                    <span className="text-2xl mr-3">{insight.icon}</span>
                    <div>
                      <h3 className="font-bold text-lg text-gray-800">{insight.title}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        insight.importance === 'high' ? 'bg-red-100 text-red-600' :
                        insight.importance === 'medium' ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {insight.importance === 'high' ? '🔥 重要' : insight.importance === 'medium' ? '⚠️ 注意' : 'ℹ️ 了解'}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-700">{insight.content}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* AI冲击Tab */}
        {activeTab === 'ai-impact' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-2xl p-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  🤖 AI冲击分析
                </h2>
                <p className="text-gray-600 text-lg mb-6">
                  了解AI对不同职业的影响，提前做好职业规划
                </p>
              </div>
            </div>

            {/* AI替代风险分析 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* 替代风险榜单 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="text-2xl mr-2">⚠️</span>
                  AI替代风险排行榜
                </h3>
                <div className="space-y-4">
                  {aiImpactData.map((job, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium">{job.jobTitle}</div>
                        <div className="text-sm text-gray-500">预计时间: {job.timeframe}</div>
                      </div>
                      <div className="text-right">
                        <div className={`text-2xl font-bold ${
                          job.replacementRisk > 40 ? 'text-red-500' : 
                          job.replacementRisk > 25 ? 'text-orange-500' : 'text-green-500'
                        }`}>
                          {job.replacementRisk}%
                        </div>
                        <div className="text-xs text-gray-500">替代风险</div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-6 bg-gradient-to-r from-red-500 to-orange-500 text-white py-2 rounded-lg hover:from-red-600 hover:to-orange-600 transition-all font-medium">
                  📊 查看完整榜单
                </button>
              </motion.div>

              {/* 最值钱技能 */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="text-2xl mr-2">💎</span>
                  AI时代最值钱的5种技能
                </h3>
                <div className="space-y-4">
                  {valuableSkills.map((skill, index) => (
                    <div key={index} className="flex items-center">
                      <div className={`w-8 h-8 bg-${skill.color}-100 rounded-full flex items-center justify-center mr-3`}>
                        <span className={`text-${skill.color}-600 font-bold text-sm`}>{skill.rank}</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-sm">{skill.skill}</div>
                        <div className="text-xs text-gray-500">薪资溢价: {skill.salaryBonus}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-6 bg-gradient-to-r from-green-500 to-blue-500 text-white py-2 rounded-lg hover:from-green-600 hover:to-blue-600 transition-all font-medium">
                  💎 查看全部技能
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* 精选职位Tab */}
        {activeTab === 'positions' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl p-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  💼 精选职位推荐
                </h2>
                <p className="text-gray-600 text-lg mb-6">
                  与知名招聘平台合作，为你筛选优质岗位
                </p>
                
                {/* 合作伙伴展示 */}
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 max-w-4xl mx-auto">
                  <div className="flex items-center justify-center gap-8 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-indigo-600">BOSS直聘</div>
                      <div className="text-xs text-gray-500">战略合作</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">智联招聘</div>
                      <div className="text-xs text-gray-500">深度合作</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">前程无忧</div>
                      <div className="text-xs text-gray-500">官方合作</div>
                    </div>
                  </div>
                  <div className="text-center">
                    <span className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                      🔥 每日更新优质岗位
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 职位分类 */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['技术开发', '产品运营', '设计创意', '市场营销'].map((category, index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="text-2xl mb-2">
                    {index === 0 ? '💻' : index === 1 ? '📱' : index === 2 ? '🎨' : '📈'}
                  </div>
                  <div className="font-medium">{category}</div>
                  <div className="text-xs text-gray-500 mt-1">200+ 职位</div>
                </motion.div>
              ))}
            </div>

            {/* 推荐职位 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6">🎯 为你推荐</h3>
              <div className="space-y-4">
                {[
                  { title: '前端开发工程师', company: '字节跳动', salary: '15-25K', location: '北京', tags: ['Vue.js', 'React', '前端框架'] },
                  { title: '小程序开发工程师', company: '腾讯', salary: '12-20K', location: '深圳', tags: ['微信小程序', 'JavaScript', 'Node.js'] },
                  { title: '软件测试工程师', company: '阿里巴巴', salary: '10-18K', location: '杭州', tags: ['自动化测试', 'Python', 'Selenium'] }
                ].map((job, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-800">{job.title}</h4>
                      <span className="text-orange-600 font-bold">{job.salary}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 mb-3">
                      <span className="mr-4">{job.company}</span>
                      <span>{job.location}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {job.tags.map((tag, tagIndex) => (
                        <span key={tagIndex} className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CareerAssistant;