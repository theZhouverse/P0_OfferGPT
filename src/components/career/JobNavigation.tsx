import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Article, articlesAPI } from '../../services/api';
import { getExternalArticleUrl } from './articleLinks';

const JobNavigation: React.FC = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  const [showComingSoon, setShowComingSoon] = useState(false);
  const [articles, setArticles] = useState<Record<string, Article>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);


  const categories = [
    { id: 'all', name: '全部', icon: '🎯' },
    { id: 'hr-insights', name: 'HR视角', icon: '👁️' },
    { id: 'resume-tips', name: '简历避雷', icon: '⚡' },
    { id: 'ai-impact', name: 'AI冲击', icon: '🤖' },
    { id: 'job-selection', name: '职位精选', icon: '💼' },
    { id: 'mock-interview', name: '模拟面试', icon: '🎭' }
  ];

  // 从后端API获取文章数据
  useEffect(() => {
    const controller = new AbortController();
    const fetchArticles = async () => {
      try {
        const data = await articlesAPI.getArticles(controller.signal);
        if (!controller.signal.aborted) {
          setArticles(data.articles || {});
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : '加载文章列表失败');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchArticles();
    return () => controller.abort();
  }, []);

  // 根据分类过滤文章
  const getFilteredArticles = (category: string): Article[] => {
    if (!articles || Object.keys(articles).length === 0) return [];
    
    const articleList = Object.values(articles);
    
    if (category === 'all') {
      return articleList;
    }
    
    // 根据文章category字段过滤
    return articleList.filter((article: Article) => {
      if (category === 'hr-insights') {
        return article.category === 'HR真话';
      }
      if (category === 'resume-tips') {
        return article.category === '简历避雷';
      }
      if (category === 'ai-impact') {
        return article.category === 'AI变局';
      }
      return false;
    });
  };

  const hrInsights = getFilteredArticles('hr-insights');
  const resumeTips = getFilteredArticles('resume-tips');
  const aiImpactArticles = getFilteredArticles('ai-impact');

  // 处理文章点击
  const handleArticleClick = (article: Article) => {
    const url = getExternalArticleUrl(article.url);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    navigate(`/article/${encodeURIComponent(article.id)}`);
  };





  const getCategoryColor = (color: string) => {
    const colors = {
      red: 'bg-red-100 text-red-600',
      orange: 'bg-orange-100 text-orange-600',
      purple: 'bg-purple-100 text-purple-600',
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600'
    };
    return colors[color as keyof typeof colors] || 'bg-gray-100 text-gray-600';
  };



  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* 头部横幅 */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              🧭 求职导航 - 反套路求职指南
            </h1>
            <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
              不讲套话，只说真话。HR视角+AI时代的求职真相<br />
              <span className="text-yellow-300 font-semibold">有所为有所不为，专注核心价值</span>
            </p>
            
           
            {/* 职业测试入口 */}
            <div className="bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 rounded-xl p-4 max-w-2xl mx-auto shadow-md hover:shadow-lg transition-all duration-300">
              <div className="text-center">
                <div className="text-2xl mb-2">🎯</div>
                <h3 className="text-lg font-semibold text-gray-700 mb-2">
                  求职反套路测试
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  测试你的求职认知水平，获得个性化指导建议
                </p>
                <div className="flex items-center justify-center gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-sm font-medium text-gray-700">5分钟</div>
                    <div className="text-xs text-gray-500">快速测试</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-medium text-gray-700">个性化</div>
                    <div className="text-xs text-gray-500">专属建议</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-medium text-gray-700">免费</div>
                    <div className="text-xs text-gray-500">完全免费</div>
                  </div>
                </div>
                <button
                  onClick={() => navigate('/career-test')}
                  className="bg-blue-500 text-white px-6 py-2 rounded-lg font-medium text-sm hover:bg-blue-600 transition-all duration-300"
                >
                  开始测试
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 分类导航 */}
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  if (category.id === 'mock-interview') {
                    setShowComingSoon(true);
                  } else {
                    setActiveCategory(category.id);
                  }
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="mr-1">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 min-h-screen">
        {activeCategory !== 'job-selection' && loading && (
          <p role="status" className="mb-8 rounded-lg bg-blue-50 px-4 py-3 text-blue-800">
            正在加载文章…
          </p>
        )}
        {activeCategory !== 'job-selection' && error && (
          <p role="alert" className="mb-8 rounded-lg bg-red-50 px-4 py-3 text-red-800">
            文章加载失败。{error}
          </p>
        )}
        {/* HR真话区域 */}
        {(activeCategory === 'all' || activeCategory === 'hr-insights') && (
          <section className={`${activeCategory === 'all' ? 'mb-8' : 'mb-16'} ${activeCategory === 'hr-insights' ? 'min-h-screen' : ''}`}>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  👁️ HR不会告诉你的真话
                </h2>
                <p className="text-gray-600">来自一线HR的真实筛选标准和内幕分享</p>
              </div>
              <div className="bg-red-100 text-red-600 px-4 py-2 rounded-full text-sm font-medium">
                🔥 反套路干货
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hrInsights.map((insight) => (
                <div key={insight.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-800 mb-2">
                          {insight.title}
                        </h3>
                        <div className="flex items-center gap-2 mb-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(insight.categoryColor)}`}>
                            {insight.category}
                          </span>
                          <span className="text-xs text-gray-500">{insight.readTime}</span>
                          {insight.isHot && (
                            <div className="flex items-center text-xs text-orange-500">
                              <i className="fas fa-fire mr-1"></i>热门
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {insight.description}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {insight.tags.map((tag, index) => (
                        <span key={index} className={`px-2 py-1 rounded text-xs ${getCategoryColor(insight.categoryColor)}`}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button 
                      onClick={() => handleArticleClick(insight)}
                      className={`w-full text-white py-2 rounded-lg transition-all font-medium ${
                        insight.categoryColor === 'red' ? 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600' :
                        insight.categoryColor === 'orange' ? 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600' :
                        'bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600'
                      }`}>
                      🔍 查看真相
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}



        {/* AI冲击分析区域 */}
        {(activeCategory === 'all' || activeCategory === 'ai-impact') && (
          <section className={`${activeCategory === 'all' ? 'mb-8' : 'mb-16'} ${activeCategory === 'ai-impact' ? 'min-h-screen' : ''}`}>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  🤖 AI时代的求职变局
                </h2>
                <p className="text-gray-600">哪些岗位会被替代？哪些技能更值钱？</p>
              </div>
              <div className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium">
                📊 数据驱动
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {aiImpactArticles.map((article, index) => (
                <div key={article.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-800 mb-2">
                          {article.title}
                        </h3>
                        <div className="flex items-center gap-2 mb-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(article.categoryColor)}`}>
                            {article.category}
                          </span>
                          <span className="text-xs text-gray-500">{article.readTime}</span>
                          {article.isHot && (
                            <div className="flex items-center text-xs text-orange-500">
                              <i className="fas fa-fire mr-1"></i>热门
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {article.description}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {article.tags.map((tag, tagIndex) => (
                        <span key={tagIndex} className={`px-2 py-1 rounded text-xs ${getCategoryColor(article.categoryColor)}`}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button 
                      onClick={() => handleArticleClick(article)}
                      className={`w-full text-white py-2 rounded-lg transition-all font-medium ${
                        article.categoryColor === 'red' ? 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600' :
                        article.categoryColor === 'orange' ? 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600' :
                        'bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600'
                      }`}>
                      🚀 查看详情
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}


        {/* 简历避雷区域 - 新增内容 */}
        {(activeCategory === 'all' || activeCategory === 'resume-tips') && (
          <section className={`${activeCategory === 'all' ? 'mb-8' : 'mb-16'} ${activeCategory === 'resume-tips' ? 'min-h-screen' : ''}`}>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  ⚡ 简历避雷指南
                </h2>
                <p className="text-gray-600">避开这些雷区，让你的简历脱颖而出</p>
              </div>
              <div className="bg-red-100 text-red-600 px-4 py-2 rounded-full text-sm font-medium">
                🚨 必看避雷
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {resumeTips.map((tip) => (
                <div key={tip.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-bold text-gray-800">
                            {tip.title}
                          </h3>
                          {tip.isHot && (
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-600 animate-pulse">
                              🔥 热门
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                          {tip.description}
                        </p>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xs text-gray-500">{tip.readTime}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            tip.categoryColor === 'red' ? 'bg-red-100 text-red-600' :
                            tip.categoryColor === 'orange' ? 'bg-orange-100 text-orange-600' :
                            tip.categoryColor === 'blue' ? 'bg-blue-100 text-blue-600' :
                            'bg-green-100 text-green-600'
                          }`}>
                            {tip.category}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {tip.tags.map((tag, index) => (
                        <span key={index} className="px-2 py-1 rounded text-xs bg-gray-100 text-gray-600">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button 
                      onClick={() => handleArticleClick(tip)}
                      className={`w-full text-white py-2 rounded-lg transition-all font-medium ${
                        tip.categoryColor === 'red' ? 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600' :
                        tip.categoryColor === 'orange' ? 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600' :
                        tip.categoryColor === 'blue' ? 'bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600' :
                        'bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600'
                      }`}>
                      ⚡ 立即避雷
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </section>
        )}



        {/* 职位精选区域 */}
        {(activeCategory === 'all' || activeCategory === 'job-selection') && (
          <section className={`${activeCategory === 'all' ? 'mb-8' : 'mb-16'} ${activeCategory === 'job-selection' ? 'min-h-screen' : ''}`}>
            <div className="grid grid-cols-1 gap-6">
              <div className="bg-gray-100 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1">
                <div className="p-6">
                  <div className="text-center">
                    <h3 className="text-lg font-bold text-gray-800 mb-3">
                      💼 精选职位推荐
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      与知名招聘平台合作，为你筛选优质岗位
                    </p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-indigo-600">BOSS直聘</span>
                        <span className="text-xs text-gray-500">战略合作</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-purple-600">智联招聘</span>
                        <span className="text-xs text-gray-500">深度合作</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-blue-600">前程无忧</span>
                        <span className="text-xs text-gray-500">优质渠道</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-green-600">拉勾网</span>
                        <span className="text-xs text-gray-500">技术岗位</span>
                      </div>
                    </div>
                    
                    <div className="text-xs text-gray-600 mb-4">
                      已为 <span className="font-bold text-indigo-600">10,000+</span> 学生提供优质岗位推荐
                    </div>
                    
                    <button className="w-full bg-gradient-to-r from-gray-300 to-gray-400 text-white py-2 rounded-lg transition-all font-medium hover:from-indigo-600 hover:to-gray-600">
                      敬请期待
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

      </div>






      {/* 即将开放弹窗 */}
      {showComingSoon && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-8 max-w-md w-full text-center transform transition-all">
            <div className="mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🎭</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">模拟面试</h3>
              <p className="text-gray-600 mb-4">
                AI驱动的智能面试模拟系统
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6 mb-6">
              <div className="text-purple-600 font-semibold mb-3">🚀 即将推出的功能</div>
              <div className="text-sm text-gray-700 space-y-2 text-left">
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                  <span>AI面试官实时对话</span>
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                  <span>个性化面试题库</span>
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                  <span>表现分析与改进建议</span>
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                  <span>真实面试场景模拟</span>
                </div>
              </div>
            </div>

            <div className="text-center mb-6">
              <div className="text-lg font-bold text-gray-800 mb-2">暂未开放，敬请期待</div>
              <div className="text-sm text-gray-500">预计上线时间：2025年10月</div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowComingSoon(false)}
                className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition-colors font-medium"
              >
                关闭
              </button>
              <button
                onClick={() => setShowComingSoon(false)}
                className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all font-medium"
              >
                📧 通知我上线
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobNavigation;
