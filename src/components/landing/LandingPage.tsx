import React from 'react';
import { User } from '../../types';
import Carousel from '../common/Carousel';

interface LandingPageProps {
  user: User | null;
  isLoggedIn: boolean;
  onEnterResumeWorkshop: () => void;
  onNavigateToFeature: (feature: string) => void;
  onLogout: () => void;
  unlockedFeatures: string[];
  hideNavbar?: boolean;
}

const LandingPage: React.FC<LandingPageProps> = ({ 
  user, 
  isLoggedIn, 
  onEnterResumeWorkshop, 
  onNavigateToFeature, 
  onLogout, 
  unlockedFeatures,
  hideNavbar = false
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800">
      {/* 顶部导航栏 - 根据hideNavbar控制显示 */}
      {!hideNavbar && (
        <nav className="bg-white/10 backdrop-blur-md border-b border-white/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <i className="fas fa-graduation-cap text-white text-xl"></i>
                </div>
                <span className="text-white text-xl font-bold">OfferGPT</span>
                <span className="text-white/70 text-sm">AI驱动的求职平台</span>
              </div>
              
              {/* 中间导航菜单 */}
              <div className="hidden md:flex items-center space-x-8">
                <button className="text-white/90 hover:text-white px-3 py-2 rounded-lg transition-colors font-medium border-b-2 border-purple-400">
                  首页
                </button>
                <button className="text-white/70 hover:text-white px-3 py-2 rounded-lg transition-colors font-medium hover:bg-white/10">
                  简历工坊
                </button>
                <button className="text-white/70 hover:text-white px-3 py-2 rounded-lg transition-colors font-medium hover:bg-white/10">
                  实践空间
                </button>
                <button className="text-white/70 hover:text-white px-3 py-2 rounded-lg transition-colors font-medium hover:bg-white/10">
                  毕设灵感
                </button>
                <button className="text-white/70 hover:text-white px-3 py-2 rounded-lg transition-colors font-medium hover:bg-white/10">
                  求职导航
                </button>
              </div>
              
              <div className="flex items-center space-x-4">
                {/* 移动端菜单按钮 */}
                <button 
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden text-white/80 hover:text-white p-2 rounded-lg transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                
                <button className="hidden md:block text-white/80 hover:text-white px-4 py-2 rounded-lg transition-colors">
                  帮助
                </button>
                {isLoggedIn && user ? (
                  <div className="flex items-center space-x-4">
                    <span className="text-white/80">欢迎, {user.name}</span>
                    <button 
                      onClick={onLogout}
                      className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition-colors"
                    >
                      退出登录
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={onEnterResumeWorkshop}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
                  >
                    登录
                  </button>
                )}
              </div>
            </div>
          </div>
          
          {/* 移动端下拉菜单 */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-white/10 backdrop-blur-md border-t border-white/20">
              <div className="px-4 py-4 space-y-2">
                <button className="w-full text-left text-white/90 hover:text-white px-3 py-2 rounded-lg transition-colors font-medium bg-white/10">
                  首页
                </button>
                <button className="w-full text-left text-white/70 hover:text-white px-3 py-2 rounded-lg transition-colors font-medium hover:bg-white/10">
                  简历工坊
                </button>
                <button className="w-full text-left text-white/70 hover:text-white px-3 py-2 rounded-lg transition-colors font-medium hover:bg-white/10">
                  实践空间
                </button>
                <button className="w-full text-left text-white/70 hover:text-white px-3 py-2 rounded-lg transition-colors font-medium hover:bg-white/10">
                  毕设灵感
                </button>
                <button className="w-full text-left text-white/70 hover:text-white px-3 py-2 rounded-lg transition-colors font-medium hover:bg-white/10">
                  求职导航
                </button>
                <div className="border-t border-white/20 pt-2 mt-2">
                  <button className="w-full text-left text-white/80 hover:text-white px-3 py-2 rounded-lg transition-colors">
                    帮助
                  </button>
                </div>
              </div>
            </div>
          )}
        </nav>
      )}

      <main>
        {/* 主横幅区域 */}
        <section className="relative py-28 px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="mb-10">
              <span className="bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium">
                AI驱动的智能求职平台
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-10 leading-tight">
              你的迷茫，需要一束会<span className="relative inline-block animate-light-glow bg-gradient-to-r from-purple-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">导航的光</span>
            </h1>
            <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
              移动端网页端联动，解锁实践机会库、拧开毕设思路锁、推开求职机遇门<br/>激活你的专属 AI 伙伴，获取全阶段通关密码！
            </p>
            <button 
              onClick={onEnterResumeWorkshop}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              开始优化简历
              <i className="fas fa-arrow-right ml-2"></i>
            </button>
          </div>
          
          {/* 装饰性背景元素 */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-xl"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-purple-500/20 rounded-full blur-xl"></div>
        </section>

        {/* 轮播图区域 */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                平台核心功能
              </h2>
              <p className="text-xl text-white/70 max-w-2xl mx-auto">
                探索OfferGPT的强大功能，让AI助力你的求职之路
              </p>
            </div>
            <Carousel />
          </div>
        </section>

        {/* 功能介绍区域 */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                OfferGPT赋能你的求职之路
              </h2>
              <p className="text-xl text-white/70 max-w-2xl mx-auto">
                让OfferGPT为你提供专业的求职指导，从简历优化到面试准备<br/>全程陪伴你的求职旅程
              </p>
            </div>

            {/* 功能卡片网格 - 1-2-1布局 */}
            <div className="space-y-8 max-w-6xl mx-auto">
              {/* 第一行：简历工坊 - 长卡片 */}
              <div className="relative group cursor-pointer transition-all duration-500 bg-gradient-to-br from-slate-800/80 via-purple-800/70 to-violet-800/80 rounded-3xl overflow-hidden hover:scale-[1.02] hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl border border-white/20" onClick={onEnterResumeWorkshop}>
                {/* 高级光效背景 */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 via-transparent to-pink-400/20"></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-60"></div>
                
                <div className="p-10 h-96 relative z-10">
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <h3 className="text-4xl font-bold bg-gradient-to-r from-white via-purple-100 to-pink-100 bg-clip-text text-transparent mb-4">简历工坊</h3>
                      <p className="text-slate-300 font-medium text-xl tracking-wide">AI 智能简历生成 · 专业模板定制</p>
                    </div>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-lg opacity-60 animate-pulse"></div>
                      <div className="relative bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-4 shadow-2xl">
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative z-10 mb-8">
                    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-2xl">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse"></div>
                          <span className="text-slate-200 font-semibold tracking-wide">AI 简历编辑器</span>
                        </div>
                        <div className="flex space-x-2">
                          <div className="w-2 h-2 bg-purple-400 rounded-full animate-ping"></div>
                          <div className="w-2 h-2 bg-pink-400 rounded-full animate-ping" style={{animationDelay: '0.3s'}}></div>
                          <div className="w-2 h-2 bg-violet-400 rounded-full animate-ping" style={{animationDelay: '0.6s'}}></div>
                        </div>
                      </div>
                      
                      {/* 精美的简历预览 */}
                      <div className="bg-white/5 backdrop-blur-md rounded-2xl p-5 mb-6 h-36 border border-white/10 shadow-2xl relative overflow-hidden">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse"></div>
                            <span className="text-slate-200 font-semibold text-sm tracking-wide">AI 简历编辑器</span>
                          </div>
                          <div className="flex items-center space-x-1 text-slate-400 text-xs">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            实时预览
                          </div>
                        </div>
                        
                        {/* 简历头部信息 */}
                        <div className="flex items-start space-x-3 mb-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                          </div>
                          <div className="flex-1">
                            <div className="h-2 bg-gradient-to-r from-purple-400/40 to-pink-500/40 rounded w-20 mb-1"></div>
                            <div className="h-1.5 bg-white/20 rounded w-16"></div>
                          </div>
                          <div className="flex space-x-1">
                            <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                            <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                            <div className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                          </div>
                        </div>
                        
                        {/* 技能标签云 */}
                        <div className="flex flex-wrap gap-1 mb-2">
                          <span className="px-2 py-0.5 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full text-xs text-white border border-white/20">React</span>
                          <span className="px-2 py-0.5 bg-gradient-to-r from-pink-500/30 to-purple-500/30 rounded-full text-xs text-white border border-white/20">TypeScript</span>
                          <span className="px-2 py-0.5 bg-gradient-to-r from-purple-400/30 to-pink-400/30 rounded-full text-xs text-white border border-white/20">Python</span>
                        </div>
                        
                        {/* 经验进度条 */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-300">前端开发</span>
                            <span className="text-purple-400">85%</span>
                          </div>
                          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-purple-400 to-pink-500 rounded-full w-4/5 animate-pulse"></div>
                          </div>
                        </div>
                        
                        {/* 浮动装饰元素 */}
                        <div className="absolute top-2 right-8 w-1 h-1 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.5s'}}></div>
                        <div className="absolute bottom-8 left-3 w-1 h-1 bg-pink-400 rounded-full animate-bounce" style={{animationDelay: '1.5s'}}></div>
                        
                        {/* AI 处理指示器 */}
                        <div className="absolute bottom-2 right-2 flex items-center space-x-1">
                          <div className="w-1 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-ping"></div>
                          <span className="text-xs text-slate-400">AI优化中</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-lg opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                      <div className="relative inline-flex items-center px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105">
                        <svg className="mr-3 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                        开始创建简历
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-slate-300">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                        <span className="text-sm font-medium">AI 智能生成</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-gradient-to-r from-pink-400 to-violet-400 rounded-full"></div>
                        <span className="text-sm font-medium">专业模板</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* 底部光效 */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-400 to-transparent opacity-40"></div>
              </div>

              {/* 第二行：实践空间 + 毕设灵感 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* 实践空间 - 小卡片 */}
                <div className="relative group cursor-pointer transition-all duration-500 bg-gradient-to-br from-slate-800/80 via-purple-800/70 to-indigo-800/80 rounded-3xl overflow-hidden hover:scale-[1.02] hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl border border-white/20">
                  {/* 高级光效背景 */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 via-transparent to-indigo-400/20"></div>
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-60"></div>
                  
                  <div className="p-8 h-96 relative z-10">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-white via-purple-100 to-indigo-100 bg-clip-text text-transparent mb-3">实践空间</h3>
                        <p className="text-slate-300 font-medium text-base tracking-wide">技能提升 · 项目实战</p>
                      </div>
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl blur-lg opacity-60 animate-pulse"></div>
                        <div className="relative bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl p-3 shadow-2xl">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    
                    {/* 精美的项目网格 */}
                    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-5 mb-6 h-36 border border-white/10 shadow-2xl relative overflow-hidden">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-indigo-400 rounded-full animate-pulse"></div>
                          <span className="text-slate-200 font-semibold text-sm tracking-wide">项目实战平台</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center space-x-1">
                            <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            <span className="text-slate-400 text-xs">4/12 完成</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* 项目网格 */}
                      <div className="grid grid-cols-2 gap-2 h-20">
                        {/* 已完成项目 */}
                        <div className="relative group">
                          <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-indigo-500/20 rounded-lg blur-sm group-hover:blur-none transition-all duration-300"></div>
                          <div className="relative bg-gradient-to-r from-purple-400/30 to-indigo-500/30 rounded-lg h-full border border-white/10 hover:border-white/30 transition-all duration-300 p-2 flex flex-col justify-between">
                            <div className="flex items-center justify-between">
                              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span className="text-xs text-green-400 font-medium">✓</span>
                            </div>
                            <div>
                              <div className="text-xs text-white font-medium">电商网站</div>
                              <div className="text-xs text-slate-400">React + Node.js</div>
                            </div>
                          </div>
                        </div>
                        
                        {/* 进行中项目 */}
                        <div className="relative group">
                          <div className="absolute inset-0 bg-gradient-to-r from-indigo-400/20 to-purple-500/20 rounded-lg blur-sm group-hover:blur-none transition-all duration-300"></div>
                          <div className="relative bg-gradient-to-r from-indigo-400/30 to-purple-500/30 rounded-lg h-full border border-white/10 hover:border-white/30 transition-all duration-300 p-2 flex flex-col justify-between">
                            <div className="flex items-center justify-between">
                              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                            </div>
                            <div>
                              <div className="text-xs text-white font-medium">博客系统</div>
                              <div className="text-xs text-slate-400">Vue + Python</div>
                            </div>
                          </div>
                        </div>
                        
                        {/* 待开始项目 */}
                        <div className="relative group">
                          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-indigo-400/20 rounded-lg blur-sm group-hover:blur-none transition-all duration-300"></div>
                          <div className="relative bg-gradient-to-r from-purple-500/30 to-indigo-400/30 rounded-lg h-full border border-white/10 hover:border-white/30 transition-all duration-300 p-2 flex flex-col justify-between">
                            <div className="flex items-center justify-between">
                              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                              </svg>
                              <span className="px-1 py-0.5 bg-purple-500/50 rounded text-xs text-white">新</span>
                            </div>
                            <div>
                              <div className="text-xs text-white font-medium">移动应用</div>
                              <div className="text-xs text-slate-400">React Native</div>
                            </div>
                          </div>
                        </div>
                        
                        {/* 挑战项目 */}
                        <div className="relative group">
                          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-400/20 rounded-lg blur-sm group-hover:blur-none transition-all duration-300"></div>
                          <div className="relative bg-gradient-to-r from-indigo-500/30 to-purple-400/30 rounded-lg h-full border border-white/10 hover:border-white/30 transition-all duration-300 p-2 flex flex-col justify-between">
                            <div className="flex items-center justify-between">
                              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                              </svg>
                              <span className="px-1 py-0.5 bg-orange-500/50 rounded text-xs text-white">难</span>
                            </div>
                            <div>
                              <div className="text-xs text-white font-medium">AI 聊天机器人</div>
                              <div className="text-xs text-slate-400">Python + ML</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* 技能点数显示 */}
                      <div className="absolute top-2 right-2 flex items-center space-x-1">
                        <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-xs text-yellow-400 font-medium">1250</span>
                      </div>
                      

                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full blur-lg opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                        <button 
                          onClick={() => isLoggedIn ? onNavigateToFeature('practice') : onEnterResumeWorkshop()}
                          className="relative inline-flex items-center px-5 py-3 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105"
                        >
                          <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                          {isLoggedIn ? '开始训练' : '登录后使用'}
                        </button>
                      </div>
                      <div className="flex items-center space-x-2 text-slate-300">
                        <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-indigo-400 rounded-full"></div>
                        <span className="text-sm font-medium">300+ 模板</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* 底部光效 */}
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-400 to-transparent opacity-40"></div>
                </div>
                
                {/* 毕设灵感 - 小卡片 */}
                <div className="relative group cursor-pointer transition-all duration-500 bg-gradient-to-br from-slate-800/80 via-purple-800/70 to-violet-800/80 rounded-3xl overflow-hidden hover:scale-[1.02] hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl border border-white/20">
                  {/* 高级光效背景 */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 via-transparent to-violet-400/20"></div>
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-60"></div>
                  
                  <div className="p-8 h-96 relative z-10">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-white via-purple-100 to-violet-100 bg-clip-text text-transparent mb-3">毕设灵感</h3>
                        <p className="text-slate-300 font-medium text-base tracking-wide">AI 创意生成 · 项目孵化</p>
                      </div>
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-violet-500 rounded-2xl blur-lg opacity-60 animate-pulse"></div>
                        <div className="relative bg-gradient-to-r from-purple-500 to-violet-500 rounded-2xl p-3 shadow-2xl">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    
                    {/* 精美的AI编辑器界面 */}
                    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 mb-6 h-36 border border-white/10 shadow-2xl relative overflow-hidden">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex space-x-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full shadow-lg"></div>
                          <div className="w-3 h-3 bg-yellow-500 rounded-full shadow-lg"></div>
                          <div className="w-3 h-3 bg-green-500 rounded-full shadow-lg"></div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-violet-400 rounded-full animate-pulse"></div>
                          <span className="text-slate-200 font-semibold text-sm tracking-wide">AI 创意编辑器</span>
                          <div className="flex items-center space-x-1 bg-purple-500/20 rounded-full px-2 py-1">
                            <svg className="w-3 h-3 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            <span className="text-xs text-purple-300">AI</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* 代码行动画 */}
                      <div className="space-y-1.5 relative">
                        {/* 代码行 */}
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-slate-500 w-4">1</span>
                          <div className="flex items-center space-x-1">
                            <span className="text-xs text-purple-300">function</span>
                            <span className="text-xs text-blue-300">generateIdea</span>
                            <span className="text-xs text-slate-300">(</span>
                            <span className="text-xs text-orange-300">topic</span>
                            <span className="text-xs text-slate-300">)</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-slate-500 w-4">2</span>
                          <div className="flex items-center space-x-1 ml-4">
                            <span className="text-xs text-purple-300">const</span>
                            <span className="text-xs text-blue-300">ideas</span>
                            <span className="text-xs text-slate-300">=</span>
                            <span className="text-xs text-green-300">[</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-slate-500 w-4">3</span>
                          <div className="flex items-center space-x-1 ml-8">
                            <span className="text-xs text-yellow-300">"智能推荐系统"</span>
                            <span className="text-xs text-slate-300">,</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-slate-500 w-4">4</span>
                          <div className="flex items-center space-x-1 ml-8">
                            <span className="text-xs text-yellow-300">"区块链应用"</span>
                            <span className="text-xs text-slate-300">,</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-slate-500 w-4">5</span>
                          <div className="flex items-center space-x-1 ml-8">
                            <span className="text-xs text-yellow-300">"</span>
                            <div className="w-1 h-3 bg-purple-400 animate-pulse"></div>
                          </div>
                        </div>
                        
                        {/* AI 提示气泡 */}
                        <div className="absolute top-8 right-2 bg-purple-500/30 backdrop-blur-sm rounded-lg px-2 py-1 border border-purple-400/30">
                          <div className="flex items-center space-x-1">
                            <svg className="w-3 h-3 text-purple-300 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            <span className="text-xs text-purple-200">AI 生成中...</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* 底部工具栏 */}
                      <div className="absolute bottom-2 left-4 right-4 flex items-center justify-end">
                        <div className="flex items-center space-x-1">
                          <svg className="w-3 h-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                          <span className="text-xs text-purple-400">创意模式</span>
                        </div>
                      </div>
                      
                      {/* 创意火花动画 */}
                      <div className="absolute top-3 right-3">
                        <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-violet-400 rounded-full animate-ping"></div>
                      </div>
                      
                      {/* 打字机光标 */}
                      <div className="absolute bottom-4 right-4">
                        <div className="w-0.5 h-4 bg-gradient-to-t from-purple-400 to-violet-400 animate-pulse"></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-violet-500 rounded-full blur-lg opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                        <button 
                          onClick={() => isLoggedIn ? onNavigateToFeature('thesis') : onEnterResumeWorkshop()}
                          className="relative inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-violet-500 text-white font-semibold shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105"
                        >
                          <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                          {isLoggedIn ? '开始创作' : '登录后使用'}
                        </button>
                      </div>
                      <div className="flex items-center space-x-2 text-slate-300">
                        <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-violet-400 rounded-full"></div>
                        <span className="text-sm font-medium">AI 智能生成</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* 底部光效 */}
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-violet-400 to-transparent opacity-40"></div>
                </div>
              </div>
              
              {/* 求职导航 - 第三行长卡片 */}
              <div className="relative group cursor-pointer transition-all duration-500 bg-gradient-to-br from-slate-800/80 via-purple-800/70 to-indigo-800/80 rounded-3xl overflow-hidden hover:scale-[1.02] hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl border border-white/20" onClick={() => onNavigateToFeature('job-navigation')}>
                {/* 高级光效背景 */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 via-transparent to-indigo-400/20"></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-60"></div>
                
                <div className="p-10 h-96 relative z-10">
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <h3 className="text-4xl font-bold bg-gradient-to-r from-white via-purple-100 to-indigo-100 bg-clip-text text-transparent mb-4">求职导航</h3>
                      <p className="text-slate-300 font-medium text-xl tracking-wide">智能职业规划 · 精准路径匹配</p>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl blur-lg opacity-60 animate-pulse"></div>
                        <div className="relative bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl p-4 shadow-2xl">
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative z-10 mb-8">
                    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-2xl">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-indigo-400 rounded-full animate-pulse"></div>
                          <span className="text-slate-200 font-semibold tracking-wide">职业路径矩阵</span>
                        </div>
                        <div className="flex space-x-2">
                          <div className="w-2 h-2 bg-purple-400 rounded-full animate-ping"></div>
                          <div className="w-2 h-2 bg-indigo-400 rounded-full animate-ping" style={{animationDelay: '0.3s'}}></div>
                          <div className="w-2 h-2 bg-violet-400 rounded-full animate-ping" style={{animationDelay: '0.6s'}}></div>
                        </div>
                      </div>
                      
                      {/* 精美的职业路径地图 */}
                      <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 mb-6 h-36 border border-white/10 shadow-2xl relative overflow-hidden">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full animate-pulse"></div>
                            <span className="text-slate-200 font-semibold text-sm tracking-wide">职业发展路径</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center space-x-1 bg-purple-500/20 rounded-full px-2 py-1">
                              <svg className="w-3 h-3 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span className="text-xs text-purple-300">92%</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* 路径节点 */}
                        <div className="relative h-20">
                          <div className="absolute inset-0 flex items-center justify-between">
                            {/* 连接线 */}
                            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-400/30 via-blue-400/30 to-purple-400/30 transform -translate-y-1/2"></div>
                            
                            {/* 节点 */}
                            <div className="relative z-10 flex flex-col items-center">
                              <div className="w-3 h-3 rounded-full border-2 bg-gradient-to-r from-purple-400 to-blue-400 border-white/30"></div>
                              <div className="mt-1 text-xs text-slate-400">实习生</div>
                              <div className="mt-0.5 text-xs text-green-400">✓</div>
                            </div>
                            
                            <div className="relative z-10 flex flex-col items-center">
                              <div className="w-3 h-3 rounded-full border-2 bg-gradient-to-r from-purple-400 to-blue-400 border-white/30"></div>
                              <div className="mt-1 text-xs text-slate-400">初级</div>
                              <div className="mt-0.5 text-xs text-green-400">✓</div>
                            </div>
                            
                            <div className="relative z-10 flex flex-col items-center">
                              <div className="w-3 h-3 rounded-full border-2 bg-gradient-to-r from-purple-400 to-blue-400 border-white/30"></div>
                              <div className="mt-1 text-xs text-slate-400">中级</div>
                              <div className="mt-0.5 text-xs text-green-400">✓</div>
                            </div>
                            
                            <div className="relative z-10 flex flex-col items-center">
                              <div className="w-4 h-4 rounded-full border-2 bg-gradient-to-r from-purple-400 to-indigo-400 border-white/50 animate-pulse shadow-lg"></div>
                              <div className="mt-1 text-xs text-purple-300 font-medium">高级</div>
                              <div className="mt-0.5 flex items-center space-x-1">
                                <div className="w-2 h-1 bg-purple-400 rounded-full"></div>
                                <div className="w-2 h-1 bg-purple-400 rounded-full"></div>
                                <div className="w-2 h-1 bg-slate-600 rounded-full"></div>
                              </div>
                              <div className="absolute -top-8 bg-purple-500/30 backdrop-blur-sm rounded px-2 py-1 border border-purple-400/30">
                                <span className="text-xs text-purple-200">当前目标</span>
                              </div>
                            </div>
                            
                            <div className="relative z-10 flex flex-col items-center">
                              <div className="w-3 h-3 rounded-full border-2 bg-white/10 border-white/20"></div>
                              <div className="mt-1 text-xs text-slate-500">专家</div>
                              <div className="mt-0.5 text-xs text-slate-600">○</div>
                            </div>
                            
                            <div className="relative z-10 flex flex-col items-center">
                              <div className="w-3 h-3 rounded-full border-2 bg-white/10 border-white/20"></div>
                              <div className="mt-1 text-xs text-slate-500">架构师</div>
                              <div className="mt-0.5 text-xs text-slate-600">○</div>
                            </div>
                          </div>
                        </div>
                        
                        {/* 技能要求提示 */}
                        <div className="absolute bottom-2 left-4 right-4 flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center space-x-1">
                              <svg className="w-3 h-3 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                              </svg>
                              <span className="text-xs text-slate-400">需要技能: React, Node.js, 系统设计</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-1">
                            <svg className="w-3 h-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                            <span className="text-xs text-purple-400">预计 8 个月</span>
                          </div>
                        </div>
                        
                        {/* 光效装饰 */}
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-purple-400/30 to-indigo-500/30 rounded-full blur-md"></div>
                        <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-gradient-to-br from-indigo-500/30 to-purple-400/30 rounded-full blur-md"></div>
                      </div>
                      
                      {/* 连接线动画 */}
                      <div className="absolute inset-0 pointer-events-none">
                        <svg className="w-full h-full opacity-30">
                          <defs>
                            <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#A855F7" />
                              <stop offset="100%" stopColor="#6366F1" />
                            </linearGradient>
                          </defs>
                          <path d="M20,40 Q60,20 100,40 T180,40" stroke="url(#pathGradient)" strokeWidth="1" fill="none" className="animate-pulse" />
                          <path d="M20,60 Q60,80 100,60 T180,60" stroke="url(#pathGradient)" strokeWidth="1" fill="none" className="animate-pulse" style={{animationDelay: '0.5s'}} />
                        </svg>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full blur-lg opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                      <button 
                        onClick={() => onNavigateToFeature('job-navigation')}
                        className="relative inline-flex items-center px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105"
                      >
                        <svg className="mr-3 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                        {isLoggedIn ? '开启职业探索' : '登录后使用'}
                      </button>
                    </div>
                    <div className="flex items-center space-x-4 text-slate-300">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full"></div>
                        <span className="text-sm font-medium">50+ 职业路径</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                        <span className="text-sm font-medium">AI 智能匹配</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* 底部光效 */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-40"></div>
              </div>
            </div>
          </div>
        </section>

        {/* 企业服务区域 */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                企业级的一站式智能内容解决方案
              </h2>
              <p className="text-xl text-white/70 max-w-2xl mx-auto">
                为企业提供专业的AI内容生成和管理服务
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl p-8 border border-green-500/30">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">智能内容生成</h3>
                <p className="text-white/70">
                  基于先进AI技术，快速生成高质量的营销内容、产品描述等
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl p-8 border border-blue-500/30">
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">效率提升</h3>
                <p className="text-white/70">
                  显著提高内容创作效率，降低人力成本，提升工作质量
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl p-8 border border-purple-500/30">
                <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">定制化服务</h3>
                <p className="text-white/70">
                  根据企业需求提供个性化解决方案，满足不同行业特点
                </p>
              </div>
            </div>

            <div className="text-center">
              <button 
                onClick={isLoggedIn ? () => onNavigateToFeature('enterprise') : onEnterResumeWorkshop}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg transition-all duration-300"
              >
                {isLoggedIn ? '了解企业服务' : '登录后使用'}
              </button>
            </div>
          </div>
        </section>

        {/* 产品介绍区域 */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  想明白什么，让AI帮你实现出来
                </h2>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <i className="fas fa-check text-white text-sm"></i>
                    </div>
                    <span className="text-white/80">智能简历分析与优化建议</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <i className="fas fa-check text-white text-sm"></i>
                    </div>
                    <span className="text-white/80">个性化职业发展路径规划</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <i className="fas fa-check text-white text-sm"></i>
                    </div>
                    <span className="text-white/80">模拟面试与实时反馈</span>
                  </div>
                </div>
                <button 
                  onClick={isLoggedIn ? () => onNavigateToFeature('main') : onEnterResumeWorkshop}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
                >
                  {isLoggedIn ? '开始体验' : '登录后使用'}
                </button>
              </div>
              
              {/* AI助手可视化 */}
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <i className="fas fa-robot text-white text-xl"></i>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">AI职业助手</h3>
                      <p className="text-white/60 text-sm">正在为您分析...</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white/5 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white/80 text-sm">简历匹配度</span>
                        <span className="text-green-400 font-semibold">92%</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2">
                        <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full" style={{width: '92%'}}></div>
                      </div>
                    </div>
                    
                    <div className="bg-white/5 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white/80 text-sm">技能完整度</span>
                        <span className="text-yellow-400 font-semibold">78%</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2">
                        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full" style={{width: '78%'}}></div>
                      </div>
                    </div>
                    
                    <div className="bg-white/5 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white/80 text-sm">面试准备度</span>
                        <span className="text-blue-400 font-semibold">85%</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2">
                        <div className="bg-gradient-to-r from-blue-400 to-purple-500 h-2 rounded-full" style={{width: '85%'}}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 页脚 */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* 产品 */}
            <div>
              <h3 className="text-lg font-semibold mb-6">产品</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">简历工坊</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">AI面试</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">职业分析</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">实践空间</a></li>
              </ul>
            </div>

            {/* 解决方案 */}
            <div>
              <h3 className="text-lg font-semibold mb-6">解决方案</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">企业服务</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">教育机构</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">个人用户</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">API接口</a></li>
              </ul>
            </div>

            {/* 资源 */}
            <div>
              <h3 className="text-lg font-semibold mb-6">资源</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">帮助中心</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">开发文档</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">博客</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">社区</a></li>
              </ul>
            </div>

            {/* 公司 */}
            <div>
              <h3 className="text-lg font-semibold mb-6">公司</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">关于我们</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">联系我们</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">隐私政策</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">服务条款</a></li>
              </ul>
            </div>
          </div>

          {/* 底部版权信息 */}
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center mb-4 md:mb-0">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-sm">O</span>
                </div>
                <span className="text-xl font-bold">OfferGPT</span>
              </div>
              
              <div className="flex items-center space-x-6">
                <span className="text-gray-400 text-sm">© 2024 OfferGPT. 保留所有权利.</span>
                <div className="flex space-x-4">
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                    </svg>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                    </svg>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;