import React, { useState, useRef, useEffect } from 'react';
import { UserInfo } from './TemplateSelection';
import { useNavigate } from 'react-router-dom';
// 删除这两行错误的import
// import circleImage from 'public/圈.png';
// import avatarImage from 'public/头加身子.png';

interface OptimizationVersion {
  id: string;
  title: string;
  description: string;
  content: ResumeContent;
  score: number;
  highlights: string[];
}

interface ResumeContent {
  personalInfo: {
    name: string;
    phone: string;
    email: string;
    university: string;
    major: string;
    graduationDate: string;
  };
  education: string;
  experience: string;
  projects: string;
  skills: string;
  awards: string;
}

interface ResumeEditorProps {
  user: any;
  onAnalysisComplete: (score: number) => void;
  selectedTemplate?: string;
  onUnlockFeatures: () => void;
  userInfo?: UserInfo | null;
  onBack?: () => void;
}

// 聊天消息接口
interface ChatMessage {
  id: string;
  type: 'ai' | 'user';
  content: string;
  timestamp: Date;
  suggestion?: {
    id: string;
    title: string;
    description: string;
    impact: string;
    optimizedContent: any;
    needsPractice: boolean;
    practiceType?: string;
  };
  options?: {
    id: string;
    text: string;
    action: 'accept' | 'reject' | 'more_info';
  }[];
}

const ResumeEditor: React.FC<ResumeEditorProps> = ({ 
  user, 
  onAnalysisComplete, 
  selectedTemplate, 
  onUnlockFeatures, 
  userInfo, 
  onBack 
}) => {
  const navigate = useNavigate();
  const [selectedVersion, setSelectedVersion] = useState<string | null>(null);
  const [showOptimizationPage, setShowOptimizationPage] = useState(false);
  const [currentContent, setCurrentContent] = useState<ResumeContent | null>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  
  // 聊天相关状态
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [currentSuggestionIndex, setCurrentSuggestionIndex] = useState(0);
  
  // 新增：GIF播放状态
  const [showGifAnimation, setShowGifAnimation] = useState(false);

  const [baseContent] = useState<ResumeContent>({
    personalInfo: {
      name: userInfo?.name || user?.name || '',
      phone: userInfo?.phone || '',
      email: userInfo?.email || '',
      university: userInfo?.university || user?.university || '',
      major: userInfo?.major || '',
      graduationDate: '2024年6月'
    },
    education: `${userInfo?.university || '清华大学'} | ${userInfo?.major || '计算机科学与技术'} | 本科 | 2020.09-2024.06\nGPA: 3.6/4.0 | 主修课程：数据结构、算法设计、软件工程`,
    experience: '暂无实习经历，建议完成相关实践项目',
    projects: '校园失物招领小程序 | 个人项目 | 2023.09-2023.11\n基于微信小程序开发，实现物品发布、搜索、认领功能',
    skills: 'JavaScript, HTML/CSS, 微信小程序, Git',
    awards: '校级三好学生、程序设计竞赛参与奖'
  });

  // 模拟的优化版本数据
  const optimizationVersions: OptimizationVersion[] = [
    {
      id: 'version1',
      title: '技术导向版',
      description: '突出技术能力和项目经验',
      score: 85,
      highlights: ['技术栈完整', '项目描述详细', '代码能力突出'],
      content: {
        ...baseContent,
        projects: '校园失物招领小程序 | 个人项目 | 2023.09-2023.11\n• 使用微信小程序原生框架开发，实现物品发布、搜索、认领功能\n• 采用云开发模式，集成云数据库和云存储\n• 实现图片上传、地理位置定位、消息推送等核心功能\n• 用户量达到500+，日活跃用户50+',
        skills: 'JavaScript, HTML/CSS, 微信小程序开发, 云开发, Git版本控制, 数据库设计'
      }
    },
    {
      id: 'version2', 
      title: '综合能力版',
      description: '平衡技术与软技能展示',
      score: 78,
      highlights: ['全面发展', '团队协作', '学习能力强'],
      content: {
        ...baseContent,
        experience: '字节跳动 | 前端开发实习生 | 2023.06-2023.08\n• 参与抖音创作者平台功能开发，负责用户界面优化\n• 使用React和TypeScript开发，提升页面加载速度20%\n• 与产品经理和设计师协作，完成3个核心功能模块',
        projects: '校园失物招领小程序 | 团队项目 | 2023.09-2023.11\n• 担任前端开发负责人，协调3人团队完成项目开发\n• 负责需求分析、技术选型和代码review\n• 项目获得校级创新创业大赛二等奖'
      }
    },
    {
      id: 'version3',
      title: '潜力成长版', 
      description: '强调学习能力和发展潜力',
      score: 72,
      highlights: ['学习能力', '成长潜力', '基础扎实'],
      content: {
        ...baseContent,
        education: `${userInfo?.university || '清华大学'} | ${userInfo?.major || '计算机科学与技术'} | 本科 | 2020.09-2024.06\nGPA: 3.6/4.0 | 专业排名: 前20%\n主修课程：数据结构(95)、算法设计(92)、软件工程(90)、数据库系统(88)\n获得奖学金：学业优秀奖学金(2022年)`,
        awards: '校级三好学生、程序设计竞赛参与奖、学业优秀奖学金、优秀团员'
      }
    }
  ];

  // 模拟的优化建议数据
  const suggestions = [
    {
      id: 'project-detail',
      title: '丰富项目经历描述',
      description: '你的项目经历可以更加详细，突出技术难点和解决方案',
      impact: '预计提升简历竞争力15%',
      optimizedContent: {
        projects: '校园失物招领小程序 | 个人项目 | 2023.09-2023.11\n• 技术栈：微信小程序 + 云开发 + JavaScript\n• 核心功能：物品发布、智能搜索、位置匹配、消息推送\n• 技术亮点：实现图片压缩算法，减少存储成本40%\n• 用户反馈：帮助找回物品200+件，用户满意度95%'
      },
      needsPractice: false
    },
    {
      id: 'internship-experience',
      title: '增加实习经历',
      description: '建议完成一段相关实习，这将大大提升你的简历竞争力',
      impact: '预计提升简历竞争力30%',
      optimizedContent: {
        experience: '推荐实习方向：前端开发、后端开发、产品助理\n建议实习时长：2-3个月\n重点关注：实际项目经验、团队协作、技术成长'
      },
      needsPractice: true,
      practiceType: 'internship'
    },
    {
      id: 'skill-enhancement',
      title: '技能栈优化',
      description: '建议学习更多主流技术栈，提升技术广度',
      impact: '预计提升简历竞争力20%',
      optimizedContent: {
        skills: 'JavaScript, HTML/CSS, 微信小程序, Git, React, Node.js, MySQL, Python'
      },
      needsPractice: true,
      practiceType: 'coding'
    }
  ];

  // 初始化聊天
  useEffect(() => {
    if (showOptimizationPage && chatMessages.length === 0) {
      initializeChat();
    }
  }, [showOptimizationPage]);

  // 自动滚动到底部
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const initializeChat = () => {
    const welcomeMessage: ChatMessage = {
      id: 'welcome',
      type: 'ai',
      content: `你好！我是AI助手小O 🤖\n\n我刚刚分析了你的简历，发现了一些可以优化的地方。让我来帮你一步步提升简历的竞争力吧！\n\n我为你准备了几个优化建议，我们可以一起讨论每一个建议，你可以选择接受或拒绝。准备好了吗？`,
      timestamp: new Date(),
      options: [
        { id: 'start', text: '开始优化', action: 'accept' },
        { id: 'later', text: '稍后再说', action: 'reject' }
      ]
    };
    setChatMessages([welcomeMessage]);
  };

  const addAIMessage = (content: string, suggestion?: any, options?: any[]) => {
    setIsTyping(true);
    setTimeout(() => {
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        type: 'ai',
        content,
        timestamp: new Date(),
        suggestion,
        options
      };
      setChatMessages(prev => [...prev, newMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const addUserMessage = (content: string) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date()
    };
    setChatMessages(prev => [...prev, newMessage]);
  };

  const handleOptionClick = (action: string, optionId: string) => {
    if (optionId === 'start') {
      addUserMessage('好的，开始优化吧！');
      presentNextSuggestion();
    } else if (optionId === 'later') {
      addUserMessage('稍后再说');
      addAIMessage('好的，随时需要帮助都可以找我！如果你改变主意了，可以重新开始对话。');
    } else if (action === 'accept') {
      handleAcceptSuggestion(optionId);
    } else if (action === 'reject') {
      handleRejectSuggestion(optionId);
    } else if (action === 'more_info') {
      handleMoreInfo(optionId);
    }
  };

  const presentNextSuggestion = () => {
    if (currentSuggestionIndex < suggestions.length) {
      const suggestion = suggestions[currentSuggestionIndex];
      const content = `💡 **建议 ${currentSuggestionIndex + 1}/${suggestions.length}: ${suggestion.title}**\n\n${suggestion.description}\n\n**预期效果:** ${suggestion.impact}\n\n你觉得这个建议怎么样？`;
      
      const options = [
        { id: suggestion.id, text: suggestion.needsPractice ? '去实践空间' : '立即优化', action: 'accept' },
        { id: suggestion.id, text: '了解详情', action: 'more_info' },
        { id: suggestion.id, text: '跳过这个', action: 'reject' }
      ];
      
      addAIMessage(content, suggestion, options);
    } else {
      addAIMessage('🎉 太棒了！我们已经讨论完了所有的优化建议。\n\n你可以回到版本选择页面，下载你喜欢的简历版本，或者继续和我聊聊其他问题！');
    }
  };

  const handleAcceptSuggestion = (suggestionId: string) => {
    const suggestion = suggestions.find(s => s.id === suggestionId);
    if (!suggestion) return;

    addUserMessage(suggestion.needsPractice ? '我想去实践空间提升' : '好的，请帮我优化');
    
    if (suggestion.needsPractice) {
      addAIMessage(`太好了！我来为你推荐合适的实践项目。\n\n根据你的情况，我建议你先完成以下实践：\n\n${suggestion.optimizedContent.experience || suggestion.optimizedContent.skills}\n\n点击下面的按钮进入实践空间开始学习吧！`, suggestion, [
        { id: 'practice', text: '进入实践空间', action: 'accept' }
      ]);
    } else {
      setIsOptimizing(true);
      addAIMessage('正在为你优化简历内容...');
      
      setTimeout(() => {
        setIsOptimizing(false);
        // 更新简历内容
        if (currentContent && suggestion.optimizedContent) {
          const updatedContent = { ...currentContent, ...suggestion.optimizedContent };
          setCurrentContent(updatedContent);
        }
        
        addAIMessage('✅ 优化完成！你可以在左侧预览中看到更新后的内容。\n\n让我们继续下一个建议吧！');
        setCurrentSuggestionIndex(prev => prev + 1);
        setTimeout(() => presentNextSuggestion(), 1500);
      }, 2000);
    }
  };

  const handleRejectSuggestion = (suggestionId: string) => {
    addUserMessage('我想跳过这个建议');
    addAIMessage('没问题！每个人的情况不同，你可以根据自己的需要选择。让我们看看下一个建议吧！');
    setCurrentSuggestionIndex(prev => prev + 1);
    setTimeout(() => presentNextSuggestion(), 1500);
  };

  const handleMoreInfo = (suggestionId: string) => {
    const suggestion = suggestions.find(s => s.id === suggestionId);
    if (!suggestion) return;

    addUserMessage('我想了解更多详情');
    
    let detailContent = `📋 **${suggestion.title} - 详细说明**\n\n`;
    
    if (suggestion.optimizedContent) {
      Object.entries(suggestion.optimizedContent).forEach(([key, value]) => {
        const sectionName = key === 'projects' ? '项目经历' : 
                           key === 'experience' ? '实习经历' : 
                           key === 'skills' ? '技能特长' : '奖项荣誉';
        detailContent += `**${sectionName}优化内容：**\n${value}\n\n`;
      });
    }
    
    detailContent += `这个优化${suggestion.needsPractice ? '需要你先完成相关实践项目' : '可以立即应用到你的简历中'}。\n\n你觉得怎么样？`;
    
    const options = [
      { id: suggestion.id, text: suggestion.needsPractice ? '去实践空间' : '立即优化', action: 'accept' },
      { id: suggestion.id, text: '跳过这个', action: 'reject' }
    ];
    
    addAIMessage(detailContent, suggestion, options);
  };

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      addUserMessage(inputMessage);
      
      // 简单的AI回复逻辑
      setTimeout(() => {
        addAIMessage('我明白你的想法。让我们继续优化你的简历吧！如果你有具体的问题，可以随时告诉我。');
      }, 1000);
      
      setInputMessage('');
    }
  };

  const handleSelectVersion = (versionId: string) => {
    setSelectedVersion(versionId);
    const version = optimizationVersions.find(v => v.id === versionId);
    if (version) {
      setCurrentContent(version.content);
    }
  };

  const handleDownload = () => {
    if (selectedVersion) {
      const version = optimizationVersions.find(v => v.id === selectedVersion);
      alert(`正在下载${version?.title}...`);
      onAnalysisComplete(version?.score || 75);
    } else {
      alert('请先选择一个版本');
    }
  };

  // 修改后的handleNotSatisfied函数 - 播放GIF动画
  const handleNotSatisfied = () => {
    setShowGifAnimation(true);
  };

  // 新增：处理GIF播放完成
  const handleGifEnded = () => {
    setShowGifAnimation(false);
    setShowOptimizationPage(true);
  };

  const handleBackToVersions = () => {
    setShowOptimizationPage(false);
    setChatMessages([]);
    setCurrentSuggestionIndex(0);
  };

  const renderResumePreview = (content: ResumeContent) => (
    <div className="bg-white rounded-lg shadow-lg p-6 overflow-y-auto">
      {/* 个人信息 */}
      <div className="border-b border-gray-200 pb-4 mb-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{content.personalInfo.name}</h1>
        <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
          <div>📧 {content.personalInfo.email}</div>
          <div>📱 {content.personalInfo.phone}</div>
          <div>🎓 {content.personalInfo.university}</div>
          <div>📚 {content.personalInfo.major}</div>
        </div>
      </div>

      {/* 教育经历 */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-2 border-l-4 border-blue-500 pl-2">
          教育经历
        </h2>
        <div className="text-sm text-gray-700 whitespace-pre-line">{content.education}</div>
      </div>

      {/* 项目经历 */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-2 border-l-4 border-green-500 pl-2">
          项目经历
        </h2>
        <div className="text-sm text-gray-700 whitespace-pre-line">{content.projects}</div>
      </div>

      {/* 实习经历 */}
      {content.experience && (
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-800 mb-2 border-l-4 border-purple-500 pl-2">
            实习经历
          </h2>
          <div className="text-sm text-gray-700 whitespace-pre-line">{content.experience}</div>
        </div>
      )}

      {/* 技能特长 */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-2 border-l-4 border-orange-500 pl-2">
          技能特长
        </h2>
        <div className="text-sm text-gray-700 whitespace-pre-line">{content.skills}</div>
      </div>

      {/* 奖项荣誉 */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-2 border-l-4 border-red-500 pl-2">
          奖项荣誉
        </h2>
        <div className="text-sm text-gray-700 whitespace-pre-line">{content.awards}</div>
      </div>
    </div>
  );

  const renderChatMessage = (message: ChatMessage) => (
    <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
        {message.type === 'ai' && (
          <div className="flex items-center mb-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-2">
              O
            </div>
            <span className="text-sm text-gray-600">AI助手小O</span>
          </div>
        )}
        
        <div className={`rounded-2xl px-4 py-3 ${
          message.type === 'user' 
            ? 'bg-blue-500 text-white' 
            : 'bg-gray-100 text-gray-800'
        }`}>
          <div className="whitespace-pre-line text-sm">{message.content}</div>
          
          {message.options && message.options.length > 0 && (
            <div className="mt-3 space-y-2">
              {message.options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleOptionClick(option.action, option.id)}
                  className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    option.action === 'accept' 
                      ? 'bg-green-500 text-white hover:bg-green-600'
                      : option.action === 'reject'
                      ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      : 'bg-blue-500 text-white hover:bg-blue-600'
                  }`}
                >
                  {option.text}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // 设置当前内容为第一个版本（如果还没有选择）
  useEffect(() => {
    if (!currentContent && optimizationVersions.length > 0) {
      setCurrentContent(optimizationVersions[0].content);
      setSelectedVersion(optimizationVersions[0].id);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      {/* 全屏GIF动画覆盖层 */}
      {showGifAnimation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <img 
            src="/8月8-1.gif" 
            alt="Loading Animation" 
            className="w-full h-full object-cover"
            onLoad={(e) => {
              // 获取GIF的播放时长并设置自动关闭
              const img = e.target as HTMLImageElement;
              // 由于无法直接获取GIF时长，我们监听动画结束事件
              // 或者设置一个合理的默认时长
              setTimeout(() => {
                handleGifEnded();
              }, 5000); // 假设GIF播放时长为5秒，您可以根据实际GIF时长调整
            }}
            onClick={handleGifEnded}
          />
          {/* 可选：添加关闭按钮 */}
          <button
            onClick={handleGifEnded}
            className="absolute top-4 right-4 text-white text-2xl hover:text-gray-300 transition-colors bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center"
          >
            ✕
          </button>
        </div>
      )}
      
      {/* 页面头部 */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={showOptimizationPage ? handleBackToVersions : onBack}
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
              >
                <i className="fas fa-arrow-left mr-2"></i>
                {showOptimizationPage ? '返回版本选择' : '返回'}
              </button>
              <h1 className="text-xl font-semibold text-gray-900">
                {showOptimizationPage ? 'AI简历优化助手' : '简历智能优化'}
              </h1>
            </div>
            <div className="text-sm text-gray-500">
              模板：{selectedTemplate || '默认模板'}
            </div>
          </div>
        </div>
      </div>

      {/* 主要内容区域 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!showOptimizationPage ? (
          /* 版本选择页面 - 左右分栏布局 */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* 左侧：简历预览 */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
                📄 简历预览
              </h2>
              <div>
                {currentContent && renderResumePreview(currentContent)}
              </div>
            </div>

            {/* 右侧：版本选择和AI对话入口 */}
            <div className="space-y-6">
              {/* 版本选择卡片 */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-800">
                    🎯 AI为你生成了3个优化版本
                  </h2>
                  {/* 下载按钮移到标题右边 */}
                  <button
                    onClick={handleDownload}
                    disabled={!selectedVersion}
                    className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                  >
                    📥 下载选中版本
                  </button>
                </div>
                <p className="text-gray-600 text-sm mb-6">
                  每个版本都有不同的侧重点，选择最适合你的版本
                </p>

                <div className="space-y-4">
                  {optimizationVersions.map((version) => (
                    <div
                      key={version.id}
                      onClick={() => handleSelectVersion(version.id)}
                      className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                        selectedVersion === version.id 
                          ? 'border-purple-500 bg-purple-50 shadow-lg' 
                          : 'border-gray-200 hover:border-purple-300 hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-bold text-gray-800">{version.title}</h3>
                          <p className="text-sm text-gray-600">{version.description}</p>
                        </div>
                        <div className="text-2xl font-bold text-purple-600">
                          {version.score}/100
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm text-gray-700">优化亮点：</h4>
                        <div className="flex flex-wrap gap-2">
                          {version.highlights.map((highlight, index) => (
                            <div key={index} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                              ✨ {highlight}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI对话优化卡片 */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="text-center mb-6">

                  <h2 className="text-xl font-bold text-gray-800 mb-2">
                    🤖 与AI助手小O对话优化
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    如果预设版本不够满意，可以与AI助手进行个性化对话，
                    获得更精准的优化建议和实践指导
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h3 className="font-semibold text-gray-800 mb-2">🎯 个性化优化特色：</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• 基于你的具体情况提供针对性建议</li>
                    <li>• 实时解答简历优化相关问题</li>
                    <li>• 推荐合适的实践项目和学习路径</li>
                    <li>• 模拟面试官视角给出专业意见</li>
                  </ul>
                </div>

                <button
                  onClick={handleNotSatisfied}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105 font-semibold text-lg shadow-lg"
                >
                  💬 开始与小O对话
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* AI聊天界面 - 左右分栏布局 */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* 左侧：简历预览 */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
                📄 简历预览
                {isOptimizing && (
                  <span className="ml-2 text-sm text-orange-500">
                    <i className="fas fa-spinner fa-spin"></i> 正在优化...
                  </span>
                )}
              </h2>
              <div>
                {currentContent && renderResumePreview(currentContent)}
              </div>
            </div>

            {/* 右侧：AI聊天界面 */}
            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col h-[800px]">
              {/* 聊天头部 */}
              <div className="flex items-center mb-4 pb-4 border-b">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold mr-3">
                  O
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">AI助手小O</h3>
                  <p className="text-sm text-gray-600">你的专属简历优化顾问</p>
                </div>
              </div>

              {/* 聊天消息区域 */}
              <div className="flex-1 overflow-y-auto mb-4 space-y-4">
                {chatMessages.map(renderChatMessage)}
                
                {/* 正在输入指示器 */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 rounded-2xl px-4 py-3">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={chatEndRef} />
              </div>

              {/* 输入框 */}
              <div className="border-t pt-4">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="输入你的问题或想法..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim()}
                    className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    发送
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeEditor;