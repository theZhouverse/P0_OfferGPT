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
  
  // 动画相关状态
  const [showAnimation, setShowAnimation] = useState(false);
  const [animationStep, setAnimationStep] = useState(0);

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

  const optimizationVersions: OptimizationVersion[] = [
    {
      id: 'professional',
      title: '专业技术版',
      description: '突出技术能力和项目经验',
      score: 85,
      highlights: ['增加技术栈', '优化项目描述', '添加量化数据'],
      content: {
        ...baseContent,
        projects: `Vue3 + Element Plus 后台管理系统 | 核心开发者 | 2023.09-2023.12\n• 使用Vue3 Composition API构建企业级后台管理系统\n• 实现用户权限管理、数据可视化等核心功能\n• 系统响应速度提升40%，支持1000+并发用户\n\n微信小程序开发 | 全栈开发 | 2023.06-2023.08\n• 独立完成从需求分析到上线部署的完整流程\n• 集成微信支付、地图定位等第三方服务\n• 用户留存率达到75%，获得500+真实用户`,
        skills: '🔥 精通：JavaScript, Vue3, HTML/CSS, 微信小程序\n⚡ 熟练：React, Node.js, MySQL, Git\n📚 了解：Python, Docker, Redis',
        experience: 'XX科技公司 | 前端开发实习生 | 2023.06-2023.09\n• 参与公司核心产品的前端开发，负责用户界面优化\n• 使用React技术栈完成3个功能模块开发\n• 代码review通过率95%，获得导师好评'
      }
    },
    {
      id: 'comprehensive',
      title: '全方位版',
      description: '平衡展示技术能力和综合素质',
      score: 88,
      highlights: ['突出领导力', '展示学习能力', '增加软技能'],
      content: {
        ...baseContent,
        education: `${userInfo?.university || '清华大学'} | ${userInfo?.major || '计算机科学与技术'} | 本科 | 2020.09-2024.06\nGPA: 3.8/4.0 | 专业排名前15%\n核心课程：数据结构(95)、算法设计(92)、软件工程(90)\n担任班级学习委员，组织技术分享活动10+次`,
        projects: `智能学习平台 | 项目负责人 | 2023.09-2024.01\n• 带领5人团队开发在线学习平台，负责架构设计和团队协调\n• 实现AI推荐算法，学习效率提升30%\n• 项目获得校级优秀项目奖，被推荐参加省级比赛\n\n开源贡献 | 个人项目 | 2023.03-至今\n• 为Vue生态贡献代码，PR被merge 5次\n• 维护个人技术博客，累计阅读量10万+\n• 在GitHub获得200+ stars`,
        awards: '国家励志奖学金、校级优秀学生干部、ACM程序设计竞赛三等奖、优秀毕业设计'
      }
    },
    {
      id: 'innovative',
      title: '创新突破版', 
      description: '强调创新思维和解决问题能力',
      score: 82,
      highlights: ['突出创新项目', '展示思维能力', '增加个人特色'],
      content: {
        ...baseContent,
        projects: `AI智能问答系统 | 创新项目 | 2023.10-2024.02\n• 基于大语言模型开发智能问答系统\n• 创新性地结合RAG技术，准确率提升25%\n• 申请软件著作权1项，发表相关论文1篇\n\n区块链投票系统 | 技术探索 | 2023.05-2023.08\n• 使用Solidity开发去中心化投票DApp\n• 解决传统投票系统的信任问题\n• 在技术社区分享，获得1000+点赞`,
        skills: '💡 创新技术：AI/ML, 区块链, 大数据\n🔧 开发技能：Python, JavaScript, Solidity\n🎯 核心能力：算法设计, 系统架构, 问题解决',
        awards: '创新创业大赛银奖、软件著作权1项、技术博客优秀作者、开源社区活跃贡献者'
      }
    }
  ];

  const suggestions = [
    {
      id: 'vue-project',
      title: '完成Vue3企业级项目',
      description: '你的简历缺少现代前端框架的深度项目经验，建议完成一个完整的Vue3项目来提升竞争力。',
      impact: '预计提升简历评分 +8分',
      optimizedContent: {
        projects: `Vue3 + TypeScript 企业级管理系统 | 全栈开发 | 2024.01-2024.03\n• 使用Vue3 Composition API + TypeScript构建现代化管理系统\n• 集成Element Plus组件库，实现响应式设计\n• 使用Pinia状态管理，Axios封装API请求\n• 实现用户权限管理、数据可视化、文件上传等功能\n• 项目部署到阿里云，支持CI/CD自动化部署\n\n${baseContent.projects}`
      },
      needsPractice: true,
      practiceType: 'vue3-admin'
    },
    {
      id: 'backend-api',
      title: '学习后端API开发',
      description: '掌握后端开发技能，成为全栈开发者，大幅提升就业竞争力。',
      impact: '预计提升简历评分 +10分',
      optimizedContent: {
        experience: `XX科技公司 | 全栈开发实习生 | 2023.06-2023.09\n• 负责前后端开发，使用Node.js + Express构建RESTful API\n• 设计MySQL数据库，实现用户管理、权限控制等功能\n• 使用Redis缓存优化系统性能，响应速度提升50%\n• 编写单元测试，代码覆盖率达到85%`,
        skills: `${baseContent.skills}, Node.js, Express, MySQL, Redis`
      },
      needsPractice: true,
      practiceType: 'backend-api'
    },
    {
      id: 'algorithm-practice',
      title: '提升算法编程能力',
      description: '通过系统性算法训练，提升编程思维和面试表现。',
      impact: '预计提升简历评分 +6分',
      optimizedContent: {
        awards: `${baseContent.awards}、LeetCode刷题300+题、算法竞赛区域赛三等奖`
      },
      needsPractice: true,
      practiceType: 'algorithm'
    },
    {
      id: 'project-optimization',
      title: '优化现有项目描述',
      description: '为现有项目添加更多技术细节和量化成果，提升项目说服力。',
      impact: '预计提升简历评分 +5分',
      optimizedContent: {
        projects: `校园失物招领小程序 | 全栈开发 | 2023.09-2023.11\n• 使用微信小程序原生框架开发，集成云开发能力\n• 实现物品发布、智能搜索、地理位置匹配等核心功能\n• 使用云数据库存储，支持图片上传和实时消息推送\n• 上线后获得500+用户，日活跃用户50+，好评率95%\n• 项目获得校级创新创业大赛优秀奖`
      },
      needsPractice: false
    }
  ];

  // 初始化时设置当前内容为基础内容
  useEffect(() => {
    setCurrentContent(baseContent);
  }, []);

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
      const content = `💡 **建议 ${currentSuggestionIndex + 1}/${suggestions.length}：${suggestion.title}**\n\n${suggestion.description}\n\n${suggestion.impact}\n\n你觉得这个建议怎么样？`;
      
      const options = [
        { id: suggestion.id, text: suggestion.needsPractice ? '去实践空间完成' : '立即优化', action: 'accept' },
        { id: suggestion.id, text: '查看详情', action: 'more_info' },
        { id: suggestion.id, text: '跳过这个', action: 'reject' }
      ];
      
      addAIMessage(content, suggestion, options);
    } else {
      addAIMessage('🎉 太棒了！我们已经讨论完了所有的优化建议。\n\n你的简历现在看起来更专业了！如果你还有其他问题，随时可以问我。\n\n要不要回到简历编辑页面看看最终效果？', undefined, [
        { id: 'back', text: '回到编辑页面', action: 'accept' }
      ]);
    }
  };

  const handleAcceptSuggestion = (suggestionId: string) => {
    const suggestion = suggestions.find(s => s.id === suggestionId);
    if (!suggestion) return;

    addUserMessage(suggestion.needsPractice ? '好的，我去实践空间完成这个项目' : '好的，请帮我优化');

    if (suggestion.needsPractice) {
      addAIMessage(`太好了！我来带你去实践空间完成「${suggestion.title}」。\n\n在实践空间，你可以跟着教程一步步完成项目，完成后我会自动帮你更新简历。\n\n准备好了吗？`, undefined, [
        { id: 'go-practice', text: '现在就去', action: 'accept' }
      ]);
      
      // 跳转到实践空间
      setTimeout(() => {
        navigate('/practice', { 
          state: { 
            projectType: suggestion.practiceType,
            returnTo: '/resume/editor'
          } 
        });
      }, 2000);
    } else {
      setIsOptimizing(true);
      addAIMessage('正在为你优化简历内容... ⚡', undefined, []);
      
      setTimeout(() => {
        setIsOptimizing(false);
        setCurrentContent(prev => ({
          ...prev!,
          ...suggestion.optimizedContent
        }));
        addAIMessage(`✨ 优化完成！\n\n我已经帮你优化了「${suggestion.title}」相关的内容。你可以在左侧预览看到更新后的效果。\n\n接下来我们看看下一个建议吧！`);
        
        setCurrentSuggestionIndex(prev => prev + 1);
        setTimeout(() => presentNextSuggestion(), 1500);
      }, 2000);
    }
  };

  const handleRejectSuggestion = (suggestionId: string) => {
    const suggestion = suggestions.find(s => s.id === suggestionId);
    addUserMessage('我想跳过这个建议');
    addAIMessage(`好的，我理解。「${suggestion?.title}」确实不是每个人都需要的。\n\n让我们看看下一个建议吧！`);
    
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

  const handleNotSatisfied = () => {
    setShowAnimation(true);
    setAnimationStep(1);
    
    // 动画序列
    // 1. 舞台灯光动画开始 (t=500ms, 持续1000ms)
    setTimeout(() => setAnimationStep(2), 500);
    
    // 2. 舞台灯光动画结束后 (t=1500ms), “圈.png”出现 (持续1000ms)
    setTimeout(() => setAnimationStep(3), 1500);
    
    // 3. “圈.png”出现500ms后 (t=2000ms), “头加身子.png”出现 (持续1000ms)
    setTimeout(() => setAnimationStep(4), 2000);
    
    // 4. “头加身子.png”完全出现后 (t=3000ms), “圈.png”开始消失 (持续500ms)
    setTimeout(() => setAnimationStep(5), 3000);
    
    // 5. 整体动画结束 (t=3500ms)
    setTimeout(() => {
      setShowAnimation(false);
      setAnimationStep(0);
      setShowOptimizationPage(true);
    }, 3500);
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
      <div>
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
                      ? 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                      : 'bg-blue-500 text-white hover:bg-blue-600'
                  }`}
                >
                  {option.text}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="text-xs text-gray-500 mt-1">
          {message.timestamp.toLocaleTimeString()}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
      {/* 动画遮罩层 */}
      {showAnimation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* 黑色遮罩 */}
          <div 
            className={`absolute inset-0 bg-black transition-opacity duration-500 ${
              animationStep >= 1 ? 'opacity-60' : 'opacity-0'
            }`}
          />
          
          {/* 舞台灯光效果 */}
          {animationStep >= 2 && (
            <div 
              className="absolute inset-0 overflow-hidden"
              style={{
                background: 'radial-gradient(circle at center, transparent 20%, rgba(0,0,0,0.6) 80%)'
              }}
            >
              <div
                className="absolute"
                style={{
                  width: '500px',
                  height: '900px',
                  background: 'linear-gradient(135deg, rgba(255, 255, 224, 0.7) 20%, transparent 60%)',
                  clipPath: 'polygon(0 0, 30% 0, 100% 100%, 0% 100%)',
                  transform: 'translate(-50%, -50%)',
                  animation: 'spotlight-move 1s ease-out forwards'
                }}
              />
            </div>
          )}
          
          {/* 圈.png */}
          {animationStep >= 3 && (
            <div 
              className={`relative z-10 transition-all duration-1000 ${
                animationStep >= 5 ? 'opacity-0 scale-150' : 'opacity-100'
              }`}
              style={{
                animation: animationStep === 3 ? 'scaleIn 1s ease-out forwards' : 
                          animationStep >= 5 ? 'fadeOut 0.5s ease-in forwards' : 'none'
              }}
            >
              <img 
                src="/圈.png" 
                alt="圈" 
                className="w-64 h-64 object-contain"
              />
            </div>
          )}
          
          {/* 头加身子.png */}
          {animationStep >= 4 && (
            <div 
              className="absolute z-20 transition-all duration-1000"
              style={{
                animation: 'emergeFromCenter 1s ease-out forwards'
              }}
            >
              <img 
                src="/头加身子.png" 
                alt="AI助手小O" 
                className="w-32 h-32 object-contain"
              />
            </div>
          )}
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        {/* 页面头部 */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            {(onBack || showOptimizationPage) && (
              <button 
                onClick={showOptimizationPage ? handleBackToVersions : onBack}
                className="mr-4 p-2 hover:bg-white rounded-lg transition-colors"
              >
                ←
              </button>
            )}
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                {showOptimizationPage ? 'AI助手小O' : 'AI简历优化助手'}
              </h1>
              <p className="text-gray-600">
                {showOptimizationPage ? '与AI助手对话，获得个性化简历优化建议' : '让AI为你生成专业的简历版本'}
              </p>
            </div>
          </div>
          <div className="text-sm text-gray-500">
            当前模板：{selectedTemplate || '现代简约'}
          </div>
        </div>

        {!showOptimizationPage ? (
          /* 版本选择界面 - 左右分栏布局 */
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
                <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
                  🎯 AI为你生成了3个优化版本
                </h2>
                <p className="text-gray-600 text-center mb-6">
                  每个版本都有不同的侧重点，选择最适合你的版本
                </p>

                <div className="space-y-4 mb-6">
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

                {/* 下载按钮 */}
                <button
                  onClick={handleDownload}
                  disabled={!selectedVersion}
                  className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  📥 下载选中版本
                </button>
              </div>

              {/* AI对话优化卡片 */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    O
                  </div>
                  <h2 className="text-xl font-bold text-gray-800 mb-2">
                    🤖 与AI助手小O对话优化
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    不满意现有版本？让AI助手小O为你提供个性化的简历优化建议！
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 mb-6">
                  <h3 className="font-semibold text-gray-800 mb-3">🎯 小O能为你做什么：</h3>
                  <div className="space-y-2 text-sm text-gray-700">
                    <div className="flex items-center">
                      <span className="text-green-500 mr-2">✓</span>
                      <span>分析简历薄弱环节，提供针对性改进建议</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-green-500 mr-2">✓</span>
                      <span>推荐适合的实践项目，提升技能竞争力</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-green-500 mr-2">✓</span>
                      <span>优化项目描述，增加量化数据和亮点</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-green-500 mr-2">✓</span>
                      <span>实时对话交流，解答简历相关疑问</span>
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={handleNotSatisfied}
                  disabled={showAnimation}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105 font-semibold text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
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
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                  O
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">AI助手小O</h3>
                  <p className="text-sm text-gray-600">专业简历优化顾问</p>
                </div>
                <div className="ml-auto">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>

              {/* 聊天消息区域 */}
              <div className="flex-1 overflow-y-auto mb-4 space-y-4">
                {chatMessages.map(renderChatMessage)}
                
                {isTyping && (
                  <div className="flex justify-start mb-4">
                    <div className="max-w-[80%]">
                      <div className="flex items-center mb-2">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-2">
                          O
                        </div>
                        <span className="text-sm text-gray-600">AI助手小O</span>
                      </div>
                      <div className="bg-gray-100 rounded-2xl px-4 py-3">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={chatEndRef} />
              </div>

              {/* 输入区域 */}
              <div className="border-t pt-4">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="输入消息与小O对话..."
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim()}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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