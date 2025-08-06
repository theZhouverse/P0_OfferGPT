import React, { useState, useRef, useEffect } from 'react';
import { UserInfo } from './TemplateSelection';

// 定义消息类型
interface OptimizationMessage {
  type: 'ai' | 'user';
  content: string;
  timestamp?: string;
  isAnalyzing?: boolean;
  options?: OptimizationOption[];
}

interface OptimizationOption {
  id: number;
  text: string;
  icon: string;
}

interface ChatMessage {
  type: 'ai' | 'user';
  content: string;
}

interface ResumeEditorProps {
  user: any;
  onAnalysisComplete: (score: number) => void;
  selectedTemplate?: string;
  onUnlockFeatures: () => void;
  userInfo?: UserInfo | null;
}

const ResumeEditor: React.FC<ResumeEditorProps> = ({ user, onAnalysisComplete, selectedTemplate, onUnlockFeatures, userInfo }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [resumeContent, setResumeContent] = useState({
    personalInfo: {
      name: userInfo?.name || user?.name || '',
      phone: userInfo?.phone || '',
      email: userInfo?.email || '',
      university: userInfo?.university || user?.university || '',
      major: userInfo?.major || '',
      graduationDate: ''
    },
    education: '',
    experience: '',
    projects: '',
    skills: '',
    awards: ''
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showAIChat, setShowAIChat] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      type: 'ai' as const,
      content: `你好${user?.name || '同学'}！我是你的专属AI简历顾问小O。我会实时分析你的简历内容，并提供专业的优化建议。现在开始编辑你的简历吧！`
    }
  ]);
  const [currentMessage, setCurrentMessage] = useState('');
  
  // 上传相关状态
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isParsingResume, setIsParsingResume] = useState(false);
  const [parsingStep, setParsingStep] = useState(0);
  const [parsingProgress, setParsingProgress] = useState(0);
  const [currentParsingText, setCurrentParsingText] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [showCelebration, setShowCelebration] = useState(false);
  const [showAnalysisButton, setShowAnalysisButton] = useState(false);
  const [showOptimizationChat, setShowOptimizationChat] = useState(false);
  const [optimizationMessages, setOptimizationMessages] = useState<OptimizationMessage[]>([]);
  
  // 简历预览高亮和修改确认相关状态
  const [previewChanges, setPreviewChanges] = useState<{[key: string]: string}>({});
  const [highlightedSections, setHighlightedSections] = useState<string[]>([]);
  const [pendingChanges, setPendingChanges] = useState<{[key: string]: string}>({});
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [currentOptimization, setCurrentOptimization] = useState<{
    section: string;
    originalContent: string;
    newContent: string;
    optionId: number;
  } | null>(null);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showUnlockAnimation, setShowUnlockAnimation] = useState(false);

  // 调试：监听showSaveDialog状态变化
  useEffect(() => {
    console.log('showSaveDialog状态变化:', showSaveDialog);
  }, [showSaveDialog]);

  // 监听 userInfo 变化，自动填充简历内容
  useEffect(() => {
    if (userInfo) {
      setResumeContent(prev => ({
        ...prev,
        personalInfo: {
          ...prev.personalInfo,
          name: userInfo.name,
          phone: userInfo.phone,
          email: userInfo.email,
          university: userInfo.university,
          major: userInfo.major
        }
      }));
    }
  }, [userInfo]);

  // 实时分析简历内容
  useEffect(() => {
    const timer = setTimeout(() => {
      if (resumeContent.personalInfo.name && resumeContent.education) {
        analyzeResume();
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [resumeContent]);

  const analyzeResume = () => {
    // 计算简历完整度
    const fields = [
      resumeContent.personalInfo.name,
      resumeContent.personalInfo.phone,
      resumeContent.personalInfo.email,
      resumeContent.education,
      resumeContent.experience,
      resumeContent.projects,
      resumeContent.skills
    ];
    
    const completedFields = fields.filter(field => field.trim().length > 0).length;
    const completionRate = Math.round((completedFields / fields.length) * 100);
    
    // 添加AI分析消息
    if (completionRate > 30 && !chatMessages.some(msg => msg.content.includes('不错的开始'))) {
      setChatMessages(prev => [...prev, {
        type: 'ai' as const,
        content: `不错的开始！你的简历完整度已达到${completionRate}%。我注意到你的${resumeContent.personalInfo.university}背景很棒，建议在教育经历中突出相关的课程项目和成绩。`
      }]);
    }
    
    if (completionRate > 70 && !chatMessages.some(msg => msg.content.includes('简历质量很高'))) {
      setChatMessages(prev => [...prev, {
        type: 'ai' as const,
        content: `简历质量很高！完整度${completionRate}%。我发现了一些可以优化的地方，比如在项目经历中加入具体的数据和成果，这会让HR眼前一亮。`
      }]);
    }
  };

  const handleInputChange = (section: string, field: string, value: string) => {
    if (section === 'personalInfo') {
      setResumeContent(prev => ({
        ...prev,
        personalInfo: {
          ...prev.personalInfo,
          [field]: value
        }
      }));
    } else {
      setResumeContent(prev => ({
        ...prev,
        [section]: value
      }));
    }
  };

  const handleAIAnalysis = () => {
    setIsAnalyzing(true);
    setShowOptimizationChat(true);
    
    // 初始化聊天消息
    const initialMessages: OptimizationMessage[] = [
      {
        type: 'ai',
        content: '你好！我是小o，你的专属简历优化助手 🤖',
        timestamp: new Date().toLocaleTimeString()
      },
      {
        type: 'ai',
        content: '正在分析你的简历内容，请稍等...',
        timestamp: new Date().toLocaleTimeString(),
        isAnalyzing: true
      }
    ];
    
    setOptimizationMessages(initialMessages);
    
    // 模拟分析过程
    setTimeout(() => {
      const analysisResult: OptimizationMessage = {
        type: 'ai',
        content: `📊 简历分析完成！\n\n✅ 优势分析：\n• 教育背景优秀，${resumeContent.personalInfo.university}是知名院校\n• 技术栈完整，涵盖前后端开发\n• 项目经验丰富，有实际开发经验\n\n⚠️ 待优化点：\n• 项目描述可以更具体，建议加入数据指标\n• 技能部分可以按熟练程度分类\n• 个人亮点需要更突出`,
        timestamp: new Date().toLocaleTimeString()
      };
      
      const optimizationOptions: OptimizationMessage = {
        type: 'ai',
        content: '🎯 我为你准备了以下优化方案：',
        timestamp: new Date().toLocaleTimeString(),
        options: [
          { id: 1, text: '优化项目描述，增加量化数据', icon: '📈' },
          { id: 2, text: '重新组织技能结构', icon: '🛠️' },
          { id: 3, text: '突出个人核心竞争力', icon: '⭐' },
          { id: 4, text: '优化简历整体排版', icon: '🎨' }
        ]
      };
      
      setOptimizationMessages(prev => [
        ...prev.filter(msg => !msg.isAnalyzing),
        analysisResult,
        optimizationOptions
      ]);
      
      setIsAnalyzing(false);
    }, 3000);
  };

  // 上传相关函数
  const parsingSteps = [
    { text: '正在读取文件...', duration: 800 },
    { text: '分析简历结构...', duration: 1000 },
    { text: '提取个人信息...', duration: 900 },
    { text: '解析教育经历...', duration: 700 },
    { text: '分析工作经历...', duration: 1100 },
    { text: '识别技能特长...', duration: 600 },
    { text: '生成智能建议...', duration: 800 },
    { text: '准备分析报告...', duration: 500 }
  ];

  const handleFileSelect = (file: File) => {
    if (!file) return;
    
    // 验证文件类型
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      setUploadError('请上传PDF或Word格式的简历文件');
      return;
    }
    
    // 验证文件大小 (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('文件大小不能超过5MB');
      return;
    }
    
    setUploadError('');
    simulateUpload(file);
  };

  const simulateUpload = (file: File) => {
    setIsUploading(true);
    setUploadProgress(0);
    
    // 模拟上传进度
    const uploadInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(uploadInterval);
          setIsUploading(false);
          startParsing(file);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);
  };

  const startParsing = (file: File) => {
    setIsParsingResume(true);
    setParsingStep(0);
    setParsingProgress(0);
    
    let currentStep = 0;
    
    const runStep = () => {
      if (currentStep >= parsingSteps.length) {
        // 解析完成，填充表单
        setTimeout(() => {
          fillFormWithParsedData();
          setIsParsingResume(false);
          setParsingStep(0);
          setParsingProgress(0);
        }, 500);
        return;
      }
      
      const step = parsingSteps[currentStep];
      setCurrentParsingText(step.text);
      setParsingStep(currentStep + 1);
      
      // 模拟步骤进度
      let stepProgress = 0;
      const stepInterval = setInterval(() => {
        stepProgress += Math.random() * 20;
        if (stepProgress >= 100) {
          stepProgress = 100;
          clearInterval(stepInterval);
          
          // 更新总进度
          const totalProgress = ((currentStep + 1) / parsingSteps.length) * 100;
          setParsingProgress(totalProgress);
          
          currentStep++;
          setTimeout(runStep, 200);
        }
      }, step.duration / 10);
    };
    
    runStep();
  };

  const fillFormWithParsedData = () => {
    // 模拟AI解析后的数据填充
    const mockData = {
      personalInfo: {
        name: '张同学',
        phone: '138-0000-0000',
        email: 'zhang.student@email.com',
        university: '清华大学',
        major: '计算机科学与技术',
        graduationDate: '2024年6月'
      },
      education: '清华大学 | 计算机科学与技术 | 本科 | 2020.09-2024.06\nGPA: 3.8/4.0 | 主修课程：数据结构、算法设计、软件工程、数据库系统等',
      experience: '腾讯科技 | 前端开发实习生 | 2023.06-2023.09\n负责微信小程序开发，参与用户界面优化，提升用户体验。使用React技术栈完成多个功能模块的开发。',
      projects: '在线学习平台 | 前端负责人 | 2023.03-2023.05\n使用React开发的在线学习平台，支持视频播放、在线测试等功能。项目获得校级优秀项目奖。',
      skills: 'JavaScript, React, Vue.js, Node.js, Python, MySQL, Git, HTML/CSS, TypeScript',
      awards: '校级优秀学生奖学金、ACM程序设计竞赛三等奖、优秀毕业设计'
    };
    
    setResumeContent(mockData);
    
    // 触发庆祝动画
    setShowCelebration(true);
    
    // 2秒后显示分析报告按钮
    setTimeout(() => {
      setShowAnalysisButton(true);
    }, 2000);
    
    // 5秒后隐藏庆祝动画
    setTimeout(() => {
      setShowCelebration(false);
    }, 5000);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  // 高亮关键词的函数
  const highlightKeywords = (text: string) => {
    const keywords = ['React', 'JavaScript', 'TypeScript', 'Node.js', 'Python', 'Java', 'Vue', 'Angular', 
                     'MySQL', 'MongoDB', 'Redis', 'Docker', 'Kubernetes', 'AWS', '微服务', '前端', '后端',
                     '全栈', '算法', '数据结构', '机器学习', '人工智能', '大数据', '云计算', '项目管理',
                     '团队协作', '敏捷开发', 'Git', 'Linux', '性能优化', '架构设计'];
    
    let highlightedText = text;
    keywords.forEach(keyword => {
      const regex = new RegExp(`(${keyword})`, 'gi');
      highlightedText = highlightedText.replace(regex, '<span class="bg-yellow-400 text-black px-1 rounded">$1</span>');
    });
    
    return highlightedText;
  };

  const handleSendMessage = () => {
    if (currentMessage.trim()) {
      const newMessage: ChatMessage = { type: 'user' as const, content: currentMessage };
      setChatMessages([...chatMessages, newMessage]);
      setCurrentMessage('');
      
      // 模拟AI回复
      setTimeout(() => {
        const aiResponse: ChatMessage = { 
          type: 'ai' as const, 
          content: `我来帮你优化这部分内容。基于你的描述，我建议突出以下几个方面：\n\n1. 项目的技术难点和创新点\n2. 你在项目中的具体贡献\n3. 项目带来的实际价值和成果\n\n让我为你重新组织这段描述...` 
        };
        setChatMessages(prev => [...prev, aiResponse]);
        
        // 模拟更新简历内容
        if (resumeContent.projects) {
          setResumeContent(prev => ({
            ...prev,
            projects: prev.projects + '\n\n[AI优化] 项目采用React + Node.js技术栈，实现了高性能的用户界面和稳定的后端服务。通过引入Redis缓存机制，将系统响应时间提升了40%。'
          }));
        }
      }, 1000);
    }
  };

  const handleOptimizationOption = (optionId: number) => {
    // 处理确认和取消修改
    if (optionId === 101) { // 确认修改
      if (currentOptimization) {
        setResumeContent(prev => ({
          ...prev,
          [currentOptimization.section]: currentOptimization.newContent
        }));
        
        const confirmMessage: OptimizationMessage = {
          type: 'user',
          content: '确认修改',
          timestamp: new Date().toLocaleTimeString()
        };
        
        const aiConfirmResponse: OptimizationMessage = {
          type: 'ai',
          content: '✅ 修改已确认并应用！你的简历内容已经更新。继续优化其他部分吧！',
          timestamp: new Date().toLocaleTimeString()
        };
        
        setOptimizationMessages(prev => [...prev, confirmMessage, aiConfirmResponse]);
        
        // 清除预览状态
        setPreviewChanges({});
        setHighlightedSections([]);
        setCurrentOptimization(null);
      }
      return;
    }
    
    if (optionId === 102) { // 取消修改
      const cancelMessage: OptimizationMessage = {
        type: 'user',
        content: '取消修改',
        timestamp: new Date().toLocaleTimeString()
      };
      
      const aiCancelResponse: OptimizationMessage = {
        type: 'ai',
        content: '❌ 已取消修改，简历内容保持原样。如果你有其他想法，随时告诉我！',
        timestamp: new Date().toLocaleTimeString()
      };
      
      setOptimizationMessages(prev => [...prev, cancelMessage, aiCancelResponse]);
      
      // 清除预览状态
      setPreviewChanges({});
      setHighlightedSections([]);
      setCurrentOptimization(null);
      return;
    }
    
    const optionTexts: { [key: number]: string } = {
      1: '优化项目描述，增加量化数据',
      2: '重新组织技能结构', 
      3: '突出个人核心竞争力',
      4: '优化简历整体排版'
    };
    
    const userMessage: OptimizationMessage = {
      type: 'user',
      content: `我选择：${optionTexts[optionId]}`,
      timestamp: new Date().toLocaleTimeString()
    };
    
    setOptimizationMessages(prev => [...prev, userMessage]);
    
    // 模拟AI处理和回复
    setTimeout(() => {
      let aiResponse: OptimizationMessage;
      let sectionToUpdate = '';
      let originalContent = '';
      let newContent = '';
      
      switch(optionId) {
        case 1:
          sectionToUpdate = 'projects';
          originalContent = resumeContent.projects;
          newContent = originalContent.includes('独立开发在线学习平台') 
            ? originalContent 
            : '独立开发在线学习平台，服务用户1000+，使用React技术栈，页面加载速度提升60%。实现视频播放、在线测试等核心功能，项目获得校级优秀项目奖。\n\n开发电商管理系统，处理订单量提升300%，使用Vue.js + Spring Boot架构，集成支付宝、微信支付接口，实现了完整的商品管理、订单处理、用户管理功能模块。';
          
          aiResponse = {
            type: 'ai',
            content: '好的！我来帮你优化项目描述。我已经在右侧简历预览中展示了优化后的效果（高亮显示）。\n\n✨ 优化要点：\n• 添加了具体的用户数量和性能提升数据\n• 突出了技术栈和核心功能\n• 增加了量化的成果描述\n\n请查看右侧预览效果，你觉得这样的修改如何？',
            timestamp: new Date().toLocaleTimeString(),
            options: [
              { id: 101, text: '确认修改', icon: '✅' },
              { id: 102, text: '取消修改', icon: '❌' }
            ]
          };
          break;
          
        case 2:
          sectionToUpdate = 'skills';
          originalContent = resumeContent.skills;
          newContent = '🔥 精通：JavaScript, React, HTML/CSS, Git\n⚡ 熟练：Vue.js, Node.js, TypeScript, MySQL\n📚 了解：Python, Docker, Redis, MongoDB\n🛠️ 工具：VS Code, Webpack, npm/yarn, Postman';
          
          aiResponse = {
            type: 'ai',
            content: '我来帮你重新组织技能结构！已在右侧预览中展示优化效果。\n\n🎯 优化亮点：\n• 按熟练程度分类，层次更清晰\n• 添加了图标，视觉效果更好\n• 补充了开发工具，展示完整技能栈\n\n请查看预览效果，确认是否采用这个结构？',
            timestamp: new Date().toLocaleTimeString(),
            options: [
              { id: 101, text: '确认修改', icon: '✅' },
              { id: 102, text: '取消修改', icon: '❌' }
            ]
          };
          break;
          
        case 3:
          sectionToUpdate = 'education';
          originalContent = resumeContent.education;
          newContent = `${resumeContent.personalInfo.university || '清华大学'} | 计算机科学与技术专业 | 本科 | 2020-2024\n\n🏆 核心优势：\n• 985名校背景，专业排名前10%\n• 获得国家奖学金、优秀学生干部等荣誉\n• 参与多项科研项目，发表学术论文2篇\n• 担任学生会技术部部长，组织技术分享活动`;
          
          aiResponse = {
            type: 'ai',
            content: '让我帮你突出核心竞争力！已在教育经历中加入了你的亮点。\n\n⭐ 突出重点：\n• 强调了名校背景和专业排名\n• 添加了获奖经历和荣誉\n• 展示了科研能力和领导经验\n\n这样能让HR快速了解你的核心优势，如何？',
            timestamp: new Date().toLocaleTimeString(),
            options: [
              { id: 101, text: '确认修改', icon: '✅' },
              { id: 102, text: '取消修改', icon: '❌' }
            ]
          };
          break;
          
        case 4:
          aiResponse = {
            type: 'ai',
            content: '简历排版优化建议：\n\n📝 当前模板已经很优秀了！\n• 字体统一，层次清晰\n• 间距合理，重点突出\n• 结构完整，信息丰富\n\n建议保持现有的专业排版风格，继续优化内容质量即可！',
            timestamp: new Date().toLocaleTimeString()
          };
          break;
          
        default:
          aiResponse = {
            type: 'ai',
            content: '我会继续为你提供更多优化建议！',
            timestamp: new Date().toLocaleTimeString()
          };
      }
      
      // 如果有内容更新，设置预览状态
      if (sectionToUpdate && newContent) {
        setPreviewChanges({ [sectionToUpdate]: newContent });
        setHighlightedSections([sectionToUpdate]);
        setCurrentOptimization({
          section: sectionToUpdate,
          originalContent,
          newContent,
          optionId
        });
      }
      
      setOptimizationMessages(prev => [...prev, aiResponse]);
    }, 1500);
  };

  const handleSendOptimizationMessage = () => {
    if (currentMessage.trim()) {
      const userMessage: OptimizationMessage = {
        type: 'user',
        content: currentMessage,
        timestamp: new Date().toLocaleTimeString()
      };
      
      setOptimizationMessages(prev => [...prev, userMessage]);
      setCurrentMessage('');
      
      // 模拟AI回复
      setTimeout(() => {
        const aiResponse: OptimizationMessage = {
          type: 'ai',
          content: '我理解你的需求！让我来帮你进一步优化简历内容。基于你的描述，我建议从以下几个方面入手...',
          timestamp: new Date().toLocaleTimeString()
        };
        
        setOptimizationMessages(prev => [...prev, aiResponse]);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className={`transition-all duration-500 ${showOptimizationChat ? 'grid grid-cols-1' : 'grid grid-cols-1 lg:grid-cols-2 gap-8'}`}>
          {/* 左侧：简历编辑区 - 在优化聊天模式下隐藏 */}
          {!showOptimizationChat && (
            <div className="space-y-6">

            {/* 简历上传区域 */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <i className="fas fa-upload mr-2 text-blue-500"></i>
                智能简历上传
                <span className="ml-2 text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">AI解析</span>
              </h2>
              
              {!isUploading && !isParsingResume && (
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 cursor-pointer ${
                    isDragging 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="space-y-4">
                    <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                      <i className="fas fa-file-upload text-2xl text-blue-500"></i>
                    </div>
                    <div>
                      <p className="text-lg font-medium text-gray-900">
                        拖拽简历文件到此处，或点击上传
                      </p>
                      <p className="text-sm text-gray-500 mt-2">
                        支持 PDF、Word 格式，文件大小不超过 5MB
                      </p>
                    </div>
                    <div className="flex items-center justify-center space-x-4 text-xs text-gray-400">
                      <span className="flex items-center">
                        <i className="fas fa-shield-alt mr-1"></i>
                        安全加密
                      </span>
                      <span className="flex items-center">
                        <i className="fas fa-robot mr-1"></i>
                        AI智能解析
                      </span>
                      <span className="flex items-center">
                        <i className="fas fa-magic mr-1"></i>
                        自动填充
                      </span>
                    </div>
                  </div>
                </div>
              )}

      {/* 保存简历弹窗 */}
      {showSaveDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 shadow-2xl text-center max-w-md mx-4 animate-bounce">
            {/* 成功图标 */}
            <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-pulse">
              <i className="fas fa-check text-3xl text-green-500"></i>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-4">🎉 简历已保存，新功能已开放！</h3>
            <p className="text-gray-600 mb-6">恭喜！以下功能已为你解锁：</p>
            
            {/* 解锁功能列表 */}
            <div className="space-y-3 mb-8">
              <div className="flex items-center justify-center space-x-3 text-green-600">
                <i className="fas fa-unlock text-lg"></i>
                <span className="font-medium">实践空间</span>
                <i className="fas fa-check-circle"></i>
              </div>
              <div className="flex items-center justify-center space-x-3 text-green-600">
                <i className="fas fa-unlock text-lg"></i>
                <span className="font-medium">求职导航</span>
                <i className="fas fa-check-circle"></i>
              </div>
              <div className="flex items-center justify-center space-x-3 text-green-600">
                <i className="fas fa-unlock text-lg"></i>
                <span className="font-medium">毕设灵感</span>
                <i className="fas fa-check-circle"></i>
              </div>
            </div>
            
            {/* 按钮组 */}
            <div className="flex space-x-4">
              <button
                onClick={() => {
                  setShowSaveDialog(false);
                  setShowUnlockAnimation(true);
                  // 这里可以添加跳转到首页的逻辑
                }}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all hover:scale-105"
              >
                <i className="fas fa-home mr-2"></i>
                前往首页
              </button>
              <button
                onClick={() => setShowSaveDialog(false)}
                className="flex-1 px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                好的
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 解锁动画 */}
      {showUnlockAnimation && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-white mb-8 animate-pulse">🎉 功能解锁中...</h2>
            
            {/* 三个卡片解锁动画 */}
            <div className="flex space-x-8 mb-8">
              {/* 实践空间卡片 */}
              <div className="bg-white rounded-xl p-6 shadow-2xl transform animate-bounce delay-100">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-code text-2xl text-blue-500"></i>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">实践空间</h3>
                <div className="text-green-500 font-medium">
                  <i className="fas fa-unlock mr-2"></i>
                  已解锁
                </div>
              </div>
              
              {/* 求职导航卡片 */}
              <div className="bg-white rounded-xl p-6 shadow-2xl transform animate-bounce delay-200">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-compass text-2xl text-purple-500"></i>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">求职导航</h3>
                <div className="text-green-500 font-medium">
                  <i className="fas fa-unlock mr-2"></i>
                  已解锁
                </div>
              </div>
              
              {/* 毕设灵感卡片 */}
              <div className="bg-white rounded-xl p-6 shadow-2xl transform animate-bounce delay-300">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-lightbulb text-2xl text-yellow-500"></i>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">毕设灵感</h3>
                <div className="text-green-500 font-medium">
                  <i className="fas fa-unlock mr-2"></i>
                  已解锁
                </div>
              </div>
            </div>
            
            {/* 关闭按钮 */}
            <button
              onClick={() => setShowUnlockAnimation(false)}
              className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all hover:scale-105"
            >
              <i className="fas fa-check mr-2"></i>
              太棒了！
            </button>
            
            {/* 飘落的星星动画 */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(30)].map((_, i) => (
                <div
                  key={i}
                  className="absolute text-yellow-400 animate-ping"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 3}s`,
                    animationDuration: `${1 + Math.random() * 2}s`
                  }}
                >
                  ⭐
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

              {/* 上传进度 */}
              {isUploading && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">正在上传文件...</span>
                    <span className="text-sm text-gray-500">{Math.round(uploadProgress)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* AI解析进度 */}
              {isParsingResume && (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full">
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-500 border-t-transparent mr-2"></div>
                      <span className="text-sm font-medium text-blue-700">AI正在解析您的简历</span>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {parsingSteps.map((step, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                          index < parsingStep 
                            ? 'bg-green-500 text-white' 
                            : index === parsingStep - 1
                            ? 'bg-blue-500 text-white animate-pulse'
                            : 'bg-gray-200 text-gray-500'
                        }`}>
                          {index < parsingStep ? (
                            <i className="fas fa-check"></i>
                          ) : (
                            index + 1
                          )}
                        </div>
                        <span className={`text-sm ${
                          index < parsingStep 
                            ? 'text-green-600 font-medium' 
                            : index === parsingStep - 1
                            ? 'text-blue-600 font-medium'
                            : 'text-gray-500'
                        }`}>
                          {step.text}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">解析进度</span>
                      <span className="text-sm text-gray-500">{Math.round(parsingProgress)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${parsingProgress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}

              {/* 错误提示 */}
              {uploadError && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center">
                    <i className="fas fa-exclamation-triangle text-red-500 mr-2"></i>
                    <span className="text-sm text-red-700">{uploadError}</span>
                  </div>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileInputChange}
                className="hidden"
              />
            </div>

            {/* 个人信息 */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <i className="fas fa-user mr-2 text-blue-500"></i>
                个人信息
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">姓名</label>
                  <input
                    type="text"
                    value={resumeContent.personalInfo.name}
                    onChange={(e) => handleInputChange('personalInfo', 'name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="请输入姓名"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">手机号</label>
                  <input
                    type="tel"
                    value={resumeContent.personalInfo.phone}
                    onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="请输入手机号"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">邮箱</label>
                  <input
                    type="email"
                    value={resumeContent.personalInfo.email}
                    onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="请输入邮箱"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">学校</label>
                  <input
                    type="text"
                    value={resumeContent.personalInfo.university}
                    onChange={(e) => handleInputChange('personalInfo', 'university', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="请输入学校"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">专业</label>
                  <input
                    type="text"
                    value={resumeContent.personalInfo.major}
                    onChange={(e) => handleInputChange('personalInfo', 'major', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="请输入专业"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">毕业时间</label>
                  <input
                    type="text"
                    value={resumeContent.personalInfo.graduationDate}
                    onChange={(e) => handleInputChange('personalInfo', 'graduationDate', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="如：2024年6月"
                  />
                </div>
              </div>
            </div>

            {/* 教育经历 */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <i className="fas fa-graduation-cap mr-2 text-green-500"></i>
                教育经历
              </h2>
              <textarea
                value={resumeContent.education}
                onChange={(e) => handleInputChange('education', '', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-32"
                placeholder="请描述你的教育背景，包括主要课程、GPA、获奖情况等..."
              />
            </div>

            {/* 实习经历 */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <i className="fas fa-briefcase mr-2 text-purple-500"></i>
                实习经历
              </h2>
              <textarea
                value={resumeContent.experience}
                onChange={(e) => handleInputChange('experience', '', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-32"
                placeholder="请描述你的实习或工作经历，突出具体职责和成果..."
              />
            </div>

            {/* 项目经历 */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <i className="fas fa-code mr-2 text-orange-500"></i>
                项目经历
              </h2>
              <textarea
                value={resumeContent.projects}
                onChange={(e) => handleInputChange('projects', '', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-32"
                placeholder="请描述你的项目经历，包括技术栈、解决的问题、取得的成果..."
              />
            </div>

            {/* 技能特长 */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <i className="fas fa-tools mr-2 text-red-500"></i>
                技能特长
              </h2>
              <textarea
                value={resumeContent.skills}
                onChange={(e) => handleInputChange('skills', '', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-24"
                placeholder="请列出你的技能，如编程语言、工具、证书等..."
              />
            </div>
          </div>
          )}

          {/* 右侧：实时预览或AI聊天 */}
          <div className={`space-y-6 transition-all duration-500 ${showOptimizationChat ? 'w-full flex' : ''}`}>
            {showOptimizationChat ? (
              /* AI优化聊天界面 */
              <div className="flex w-full gap-6">
                {/* 左侧：简历预览（缩小版） */}
                <div className="w-1/2 bg-white rounded-xl shadow-sm p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                      <i className="fas fa-eye mr-2 text-blue-500"></i>
                      简历预览
                    </h2>
                    <button
                       onClick={() => {
                         alert('保存按钮被点击了！');
                         setShowSaveDialog(true);
                         onUnlockFeatures(); // 调用解锁功能
                       }}
                       className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-300 shadow-md hover:shadow-lg flex items-center text-sm cursor-pointer z-10 relative"
                       style={{ pointerEvents: 'auto' }}
                     >
                      <i className="fas fa-save mr-2"></i>
                      保存简历
                    </button>
                  </div>
                  
                  <div className="bg-white border-2 border-gray-300 rounded-lg p-4 min-h-[500px] text-black shadow-lg scale-90 transform origin-top">
                    {/* 简化的简历预览内容 */}
                    <div className="text-center mb-4">
                      <h1 className="text-lg font-bold text-black mb-1">PERSONAL RESUME</h1>
                      <div className="w-full h-px bg-black mb-2"></div>
                      <h2 className="text-xl font-bold text-black">
                        {resumeContent.personalInfo.name || '张同学'}
                      </h2>
                    </div>
                    
                    {/* 简化的个人信息 */}
                    <div className="text-xs mb-4">
                      <div className="grid grid-cols-2 gap-2">
                        {resumeContent.personalInfo.phone && (
                          <div>手机：{resumeContent.personalInfo.phone}</div>
                        )}
                        {resumeContent.personalInfo.university && (
                          <div>学校：{resumeContent.personalInfo.university}</div>
                        )}
                      </div>
                    </div>
                    
                    {/* 简化的内容预览 */}
                    {resumeContent.education && (
                      <div className="mb-3">
                        <h3 className="text-sm font-bold mb-1">教育经历</h3>
                        <div className="text-xs text-gray-700 line-clamp-2">{resumeContent.education}</div>
                      </div>
                    )}
                    
                    {resumeContent.experience && (
                      <div className="mb-3">
                        <h3 className="text-sm font-bold mb-1">实习经历</h3>
                        <div className="text-xs text-gray-700 line-clamp-2">{resumeContent.experience}</div>
                      </div>
                    )}
                    
                    {resumeContent.projects && (
                      <div className="mb-3">
                        <h3 className="text-sm font-bold mb-1">项目经历</h3>
                        <div className="text-xs text-gray-700 line-clamp-2">{resumeContent.projects}</div>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* 右侧：AI聊天界面 */}
                <div className="w-1/2 bg-white rounded-xl shadow-sm flex flex-col h-[600px]">
                  {/* 聊天头部 */}
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-t-xl">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3 shadow-lg p-1">
                          <svg width="32" height="32" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                            {/* 机器人外框 */}
                            <rect x="50" y="120" width="300" height="200" rx="30" fill="#f0f0f0" stroke="#333" strokeWidth="8"/>
                            {/* 屏幕 */}
                            <rect x="70" y="140" width="260" height="160" rx="15" fill="#2563eb"/>
                            {/* OfferGPT文字 */}
                            <text x="200" y="200" textAnchor="middle" fill="white" fontSize="32" fontWeight="bold" fontFamily="Arial">OfferGPT</text>
                            {/* 进度条 */}
                            <rect x="90" y="230" width="220" height="20" rx="10" fill="white" fillOpacity="0.3"/>
                            <rect x="95" y="235" width="180" height="10" rx="5" fill="white"/>
                            {/* 机器人耳朵 */}
                            <polygon points="150,80 180,120 120,120" fill="#f0f0f0" stroke="#333" strokeWidth="6"/>
                            <polygon points="250,80 280,120 220,120" fill="#f0f0f0" stroke="#333" strokeWidth="6"/>
                            <polygon points="155,90 175,110 135,110" fill="#2563eb"/>
                            <polygon points="255,90 275,110 235,110" fill="#2563eb"/>
                            {/* 机器人手臂 */}
                            <rect x="20" y="180" width="40" height="80" rx="20" fill="#f0f0f0" stroke="#333" strokeWidth="6"/>
                            <rect x="340" y="180" width="40" height="80" rx="20" fill="#f0f0f0" stroke="#333" strokeWidth="6"/>
                          </svg>
                        </div>
                        <div>
                          <span className="font-semibold">小o</span>
                          <div className="text-xs opacity-90">简历优化助手</div>
                        </div>
                      </div>
                      <button
                        onClick={() => setShowOptimizationChat(false)}
                        className="text-white hover:text-gray-200 transition-colors"
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                  </div>
                  
                  {/* 聊天消息区域 */}
                  <div className="flex-1 p-4 overflow-y-auto space-y-4">
                    {optimizationMessages.map((message, index) => (
                      <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {/* AI消息头像 */}
                        {message.type === 'ai' && (
                          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0 shadow-md border border-gray-200 p-1">
                            <svg width="24" height="24" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                              {/* 机器人外框 */}
                              <rect x="50" y="120" width="300" height="200" rx="30" fill="#f0f0f0" stroke="#333" strokeWidth="8"/>
                              {/* 屏幕 */}
                              <rect x="70" y="140" width="260" height="160" rx="15" fill="#2563eb"/>
                              {/* OfferGPT文字 */}
                              <text x="200" y="200" textAnchor="middle" fill="white" fontSize="32" fontWeight="bold" fontFamily="Arial">OfferGPT</text>
                              {/* 进度条 */}
                              <rect x="90" y="230" width="220" height="20" rx="10" fill="white" fillOpacity="0.3"/>
                              <rect x="95" y="235" width="180" height="10" rx="5" fill="white"/>
                              {/* 机器人耳朵 */}
                              <polygon points="150,80 180,120 120,120" fill="#f0f0f0" stroke="#333" strokeWidth="6"/>
                              <polygon points="250,80 280,120 220,120" fill="#f0f0f0" stroke="#333" strokeWidth="6"/>
                              <polygon points="155,90 175,110 135,110" fill="#2563eb"/>
                              <polygon points="255,90 275,110 235,110" fill="#2563eb"/>
                              {/* 机器人手臂 */}
                              <rect x="20" y="180" width="40" height="80" rx="20" fill="#f0f0f0" stroke="#333" strokeWidth="6"/>
                              <rect x="340" y="180" width="40" height="80" rx="20" fill="#f0f0f0" stroke="#333" strokeWidth="6"/>
                            </svg>
                          </div>
                        )}
                        
                        <div className={`max-w-[75%] p-3 rounded-lg ${
                          message.type === 'user' 
                            ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-br-none' 
                            : 'bg-gray-100 text-gray-800 rounded-bl-none'
                        }`}>
                          {message.isAnalyzing ? (
                            <div className="flex items-center">
                              <div className="animate-spin rounded-full h-4 w-4 border-2 border-purple-500 border-t-transparent mr-2"></div>
                              <span className="text-sm">{message.content}</span>
                            </div>
                          ) : (
                            <div>
                              <p className="text-sm whitespace-pre-line">{message.content}</p>
                              {message.options && (
                                <div className="mt-3 space-y-2">
                                  {message.options.map((option) => (
                                    <button
                                      key={option.id}
                                      className="w-full text-left p-2 bg-white border border-gray-200 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-colors text-sm text-gray-800"
                                      onClick={() => handleOptimizationOption(option.id)}
                                    >
                                      <span className="mr-2">{option.icon}</span>
                                      {option.text}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                          <div className={`text-xs mt-1 ${message.type === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                            {message.timestamp}
                          </div>
                        </div>
                        
                        {/* 用户消息头像 */}
                        {message.type === 'user' && (
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center ml-3 mt-1 flex-shrink-0 shadow-md">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <circle cx="12" cy="7" r="4" fill="white"/>
                              <path d="M12 14c-5 0-8 3-8 6v1h16v-1c0-3-3-6-8-6z" fill="white"/>
                            </svg>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  {/* 输入区域 */}
                  <div className="p-4 border-t border-gray-200">
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={currentMessage}
                        onChange={(e) => setCurrentMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendOptimizationMessage()}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                        placeholder="向小o提问或描述你的需求..."
                      />
                      <button
                        onClick={handleSendOptimizationMessage}
                        className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
                      >
                        <i className="fas fa-paper-plane"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* 原始的简历预览界面 */
              <>
            {/* 简历优化工具栏 */}
            <div className="bg-white rounded-xl shadow-sm p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <i className="fas fa-magic mr-2 text-purple-500"></i>
                  简历优化
                </h2>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={handleAIAnalysis}
                    disabled={isAnalyzing}
                    className="flex items-center px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
                  >
                    {isAnalyzing ? (
                      <>
                        <i className="fas fa-spinner fa-spin mr-2"></i>
                        智能优化中...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-chart-line mr-2"></i>
                        智能优化
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* 简历预览 */}
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <i className="fas fa-eye mr-2 text-blue-500"></i>
                  实时预览
                </h2>
                <button
                      onClick={() => {
                        alert('原始预览界面保存按钮被点击了！');
                        setShowSaveDialog(true);
                        onUnlockFeatures(); // 调用解锁功能
                      }}
                      className="flex items-center px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all hover:scale-105 cursor-pointer z-10 relative"
                      style={{ pointerEvents: 'auto' }}
                    >
                      <i className="fas fa-save mr-2"></i>
                      保存简历
                    </button>
              </div>
              
              <div className="bg-white border-4 border-black rounded-lg p-8 min-h-[600px] text-black shadow-2xl">
                {/* 极客黑模板预览内容 - 经典样式 */}
                
                {/* 头部区域 */}
                <div className="mb-8">
                  {/* 个人信息标题 */}
                  <div className="text-center mb-6">
                    <h1 className="text-2xl font-bold text-black mb-2 tracking-wider">PERSONAL RESUME</h1>
                    <div className="w-full h-px bg-black mb-4"></div>
                    <h2 className="text-3xl font-bold text-black">
                      {resumeContent.personalInfo.name || '张同学'}
                    </h2>
                  </div>
                  
                  {/* 个人基本信息 */}
                  <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                    <div className="flex items-center">
                      <span className="font-medium w-20 text-left">出生：</span>
                      <span className="flex-1">1998年1月1日</span>
                    </div>
                    {resumeContent.personalInfo.phone && (
                      <div className="flex items-center">
                        <span className="font-medium w-20 text-left">手机号：</span>
                        <div className="bg-white border border-gray-300 px-3 py-1 text-xs rounded flex-1 text-center">
                          {resumeContent.personalInfo.phone}
                        </div>
                      </div>
                    )}
                    {resumeContent.personalInfo.university && (
                      <div className="flex items-center">
                        <span className="font-medium w-20 text-left">毕业学校：</span>
                        <span className="flex-1">{resumeContent.personalInfo.university}</span>
                      </div>
                    )}
                    <div className="flex items-center">
                      <span className="font-medium w-20 text-left">学历：</span>
                      <span className="flex-1">博士</span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-medium w-20 text-left">籍贯：</span>
                      <span className="flex-1">上海</span>
                    </div>
                    {resumeContent.personalInfo.major && (
                      <div className="flex items-center">
                        <span className="font-medium w-20 text-left">专业：</span>
                        <span className="flex-1">{resumeContent.personalInfo.major}</span>
                      </div>
                    )}
                    <div className="flex items-center">
                      <span className="font-medium w-20 text-left">现居：</span>
                      <span className="flex-1">上海市</span>
                    </div>
                  </div>
                </div>
                
                {/* 分隔线 */}
                <div className="w-full h-px bg-black mb-6"></div>

                {/* 教育经历 - 只在有内容时显示 */}
                {(resumeContent.education || previewChanges.education) && (
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-black mb-3">教育经历 Education:</h3>
                    <div className={`text-sm leading-relaxed text-gray-800 transition-all duration-300 ${
                      highlightedSections.includes('education') 
                        ? 'bg-yellow-100 border-l-4 border-yellow-400 pl-4 py-2 rounded-r-lg shadow-sm' 
                        : ''
                    }`}>
                      {previewChanges.education || resumeContent.education}
                      {highlightedSections.includes('education') && (
                        <div className="mt-2 text-xs text-yellow-700 font-medium">
                          ✨ 预览修改效果 - 等待确认
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 实习经历 - 只在有内容时显示 */}
                {(resumeContent.experience || previewChanges.experience) && (
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-black mb-3">实习经历 Internship experience:</h3>
                    <div className={`text-sm leading-relaxed text-gray-800 transition-all duration-300 ${
                      highlightedSections.includes('experience') 
                        ? 'bg-yellow-100 border-l-4 border-yellow-400 pl-4 py-2 rounded-r-lg shadow-sm' 
                        : ''
                    }`}>
                      {previewChanges.experience || resumeContent.experience}
                      {highlightedSections.includes('experience') && (
                        <div className="mt-2 text-xs text-yellow-700 font-medium">
                          ✨ 预览修改效果 - 等待确认
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 项目经历 - 只在有内容时显示 */}
                {(resumeContent.projects || previewChanges.projects) && (
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-black mb-3">项目经历 Project experience:</h3>
                    <div className={`text-sm leading-relaxed text-gray-800 transition-all duration-300 ${
                      highlightedSections.includes('projects') 
                        ? 'bg-yellow-100 border-l-4 border-yellow-400 pl-4 py-2 rounded-r-lg shadow-sm' 
                        : ''
                    }`}>
                      <div 
                        dangerouslySetInnerHTML={{ 
                          __html: highlightKeywords(previewChanges.projects || resumeContent.projects) 
                        }}
                      />
                      {highlightedSections.includes('projects') && (
                        <div className="mt-2 text-xs text-yellow-700 font-medium">
                          ✨ 预览修改效果 - 等待确认
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 技能特长 - 只在有内容时显示 */}
                {(resumeContent.skills || previewChanges.skills) && (
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-black mb-3">技能特长 Skills:</h3>
                    <div className={`text-sm leading-relaxed text-gray-800 transition-all duration-300 ${
                      highlightedSections.includes('skills') 
                        ? 'bg-yellow-100 border-l-4 border-yellow-400 pl-4 py-2 rounded-r-lg shadow-sm' 
                        : ''
                    }`}>
                      <div 
                        dangerouslySetInnerHTML={{ 
                          __html: (previewChanges.skills || resumeContent.skills).replace(/\n/g, '<br/>') 
                        }}
                      />
                      {highlightedSections.includes('skills') && (
                        <div className="mt-2 text-xs text-yellow-700 font-medium">
                          ✨ 预览修改效果 - 等待确认
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 底部感谢语 */}
                <div className="text-center text-sm text-gray-600 mt-8 pt-4 border-t border-gray-300">
                  感谢您的阅读！期待与您的进一步交流。
                </div>
              </div>
            </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* AI聊天窗口 */}
      {showAIChat && (
        <div className="fixed right-4 bottom-4 w-80 h-96 bg-white rounded-xl shadow-2xl border border-gray-200 flex flex-col z-50">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-t-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <i className="fas fa-robot mr-2"></i>
                <span className="font-semibold">AI助手小O</span>
              </div>
              <button
                onClick={() => setShowAIChat(false)}
                className="text-white hover:text-gray-200"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {chatMessages.map((message, index) => (
              <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg ${
                  message.type === 'user' 
                    ? 'bg-blue-500 text-white rounded-br-none' 
                    : 'bg-gray-100 text-gray-800 rounded-bl-none'
                }`}>
                  <p className="text-sm">{message.content}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={currentMessage}
                onChange={(e) => setCurrentMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                placeholder="向AI助手提问..."
              />
              <button
                onClick={handleSendMessage}
                className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
              >
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 庆祝动画和小O角色 */}
      {showCelebration && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="relative">
            {/* 庆祝背景动画 */}
            <div className="absolute inset-0 animate-pulse">
              {/* 彩带动画 */}
              <div className="absolute top-0 left-1/4 w-2 h-32 bg-gradient-to-b from-red-400 to-red-600 transform rotate-12 animate-bounce"></div>
              <div className="absolute top-0 right-1/4 w-2 h-32 bg-gradient-to-b from-blue-400 to-blue-600 transform -rotate-12 animate-bounce delay-100"></div>
              <div className="absolute top-0 left-1/3 w-2 h-32 bg-gradient-to-b from-yellow-400 to-yellow-600 transform rotate-45 animate-bounce delay-200"></div>
              <div className="absolute top-0 right-1/3 w-2 h-32 bg-gradient-to-b from-green-400 to-green-600 transform -rotate-45 animate-bounce delay-300"></div>
            </div>

            {/* 小O角色 */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl text-center relative z-10 animate-bounce">
              <div className="mb-6">
                {/* 小O头像 */}
                <div className="mx-auto w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-4 animate-pulse">
                  <i className="fas fa-robot text-3xl text-white"></i>
                </div>
                
                {/* 报告图标 */}
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center animate-spin-slow">
                  <i className="fas fa-file-alt text-2xl text-blue-500"></i>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-2">🎉 解析完成！</h3>
              <p className="text-gray-600 mb-4">小O已经为您生成了专业的简历分析报告</p>
              
              {/* 庆祝表情 */}
              <div className="flex justify-center space-x-2 text-2xl mb-4">
                <span className="animate-bounce">🎊</span>
                <span className="animate-bounce delay-100">✨</span>
                <span className="animate-bounce delay-200">🎉</span>
                <span className="animate-bounce delay-300">🚀</span>
              </div>
            </div>

            {/* 飘落的星星动画 */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute text-yellow-400 animate-ping"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    animationDuration: `${1 + Math.random() * 2}s`
                  }}
                >
                  ⭐
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 分析报告按钮 */}
      {showAnalysisButton && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-40">
          <div className="text-center animate-fadeIn">
            <div className="mb-6">
              <h2 className="text-4xl font-bold text-white mb-2 animate-pulse">🎯 分析完成！</h2>
              <p className="text-xl text-white opacity-90">您的简历已经智能解析并优化</p>
            </div>
            
            {/* 巨大的分析报告按钮 */}
            <button
              onClick={() => {
                setShowAnalysisButton(false);
                // 触发分析完成，切换到分析报告页面
                onAnalysisComplete(95); // 传递一个高分数作为示例
              }}
              className="group relative px-12 py-6 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white text-2xl font-bold rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300 animate-pulse hover:animate-none"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative flex items-center justify-center space-x-3">
                <span>🎉 太棒了！立即查看我的简历分析报告</span>
                <i className="fas fa-arrow-right text-xl group-hover:translate-x-2 transition-transform duration-300"></i>
              </div>
              
              {/* 按钮光效 */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 group-hover:animate-shimmer"></div>
            </button>
            
            {/* 跳过按钮 */}
            <button
              onClick={() => setShowAnalysisButton(false)}
              className="mt-4 text-white opacity-70 hover:opacity-100 transition-opacity duration-300"
            >
              <i className="fas fa-times mr-2"></i>
              稍后查看
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeEditor;