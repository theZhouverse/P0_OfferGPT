import React, { useState, useEffect, useRef } from 'react';
import AiAvatar from './AiAvatar';

interface Message {
  id: string;
  type: 'assistant' | 'user';
  content: string;
  timestamp: Date;
  actions?: Array<{
    label: string;
    action: string;
    data?: any;
  }>;
}

interface SmartAssistantProps {
  onAction?: (action: string, data?: any) => void;
  currentPage?: string;
  userInfo?: any;
}

const SmartAssistant: React.FC<SmartAssistantProps> = ({ 
  onAction, 
  currentPage = 'resume',
  userInfo 
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // 根据页面初始化对话
  useEffect(() => {
    initializeConversation();
  }, [currentPage]);

  const initializeConversation = () => {
    let initialMessages: Message[] = [];

    switch (currentPage) {
      case 'resume':
        initialMessages = [
          {
            id: '1',
            type: 'assistant',
            content: `你好${userInfo?.name || ''}！我是你的智能助手小O 👋 欢迎来到OfferGPT！`,
            timestamp: new Date()
          },
          {
            id: '2',
            type: 'assistant',
            content: '我看到你已经成功登录了！现在让我们开始制作你的第一份简历吧。我会一步步引导你完成。',
            timestamp: new Date()
          },
          {
            id: '3',
            type: 'assistant',
            content: '首先，请从右侧选择一个你喜欢的简历模板。你的基本信息会自动填充进去哦！',
            timestamp: new Date(),
            actions: [
              { label: '选择模板', action: 'select_template' },
              { label: '查看示例', action: 'view_example' }
            ]
          }
        ];
        break;

      case 'career':
        initialMessages = [
          {
            id: '1',
            type: 'assistant',
            content: '太棒了！你的第一份简历已经新鲜出炉！🎉',
            timestamp: new Date()
          },
          {
            id: '2',
            type: 'assistant',
            content: '不过，一份好的简历需要一个明确的"靶心"才能弹无虚发。你对自己未来的求职方向有清晰的想法了吗？',
            timestamp: new Date()
          },
          {
            id: '3',
            type: 'assistant',
            content: '别担心，我根据你计算机专业的背景和小程序开发的经历，分析出你可能非常适合以下几个方向。我们一起去求职升学助手看看，帮你找到最心动的Offer方向吧！',
            timestamp: new Date(),
            actions: [
              { label: '查看推荐职业', action: 'view_careers' },
              { label: '自定义方向', action: 'custom_direction' }
            ]
          }
        ];
        break;

      case 'project':
        initialMessages = [
          {
            id: '1',
            type: 'assistant',
            content: '非常明确的选择！"Web前端开发工程师"是一个前景广阔的岗位。✨',
            timestamp: new Date()
          },
          {
            id: '2',
            type: 'assistant',
            content: '现在，让我们以这个岗位的专业要求，来重新审视一下你的简历。',
            timestamp: new Date()
          },
          {
            id: '3',
            type: 'assistant',
            content: '我发现，你的简历在基础素质和初步项目经验上表现不错。但对于主流的Web前端岗位来说，你的"实践项目经历"还缺少对现代前端框架（如Vue.js或React）的应用，这通常是企业招聘时的核心考量点。',
            timestamp: new Date()
          },
          {
            id: '4',
            type: 'assistant',
            content: '不过别担心，这正是我们可以快速补强的部分！为了让你的简历在众多"Web前端"求职者中脱颖而出，我建议你立刻进入实践毕设助手，我已经为你筛选了几个能够完美弥补这项短板的实践项目。准备好为你的技能树点上关键的技能点了吗？🚀',
            timestamp: new Date(),
            actions: [
              { label: '查看推荐项目', action: 'view_projects' },
              { label: '了解更多', action: 'learn_more' }
            ]
          }
        ];
        break;

      default:
        initialMessages = [
          {
            id: '1',
            type: 'assistant',
            content: '你好！我是小O，你的智能求职助手！有什么可以帮助你的吗？',
            timestamp: new Date()
          }
        ];
    }

    setMessages(initialMessages);
  };

  const addMessage = (content: string, type: 'assistant' | 'user', actions?: any[]) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      type,
      content,
      timestamp: new Date(),
      actions
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // 添加用户消息
    addMessage(inputValue, 'user');
    
    // 模拟小O回复
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      
      // 根据用户输入生成回复
      const response = generateResponse(inputValue);
      addMessage(response.content, 'assistant', response.actions);
    }, 1000);

    setInputValue('');
  };

  const generateResponse = (userInput: string) => {
    const input = userInput.toLowerCase();
    
    if (input.includes('完成') || input.includes('掌握') || input.includes('学会')) {
      return {
        content: '太棒了！检测到你深度参与的实践项目。一次完整的项目经历，不仅要会做，更要会说。为了将它完美地呈现在你的简历上，我来帮你自动更新简历内容！',
        actions: [
          { label: '更新简历', action: 'update_resume' },
          { label: '预览简历', action: 'preview_resume' }
        ]
      };
    }
    
    if (input.includes('项目') || input.includes('实践')) {
      return {
        content: '我为你推荐了几个精选项目，都是基于你的职业方向定制的。建议从核心推荐开始，循序渐进地提升技能！',
        actions: [
          { label: '开始核心项目', action: 'start_core_project' },
          { label: '查看学习路径', action: 'view_learning_path' }
        ]
      };
    }

    return {
      content: '我理解你的想法！如果你有任何疑问或需要帮助，随时告诉我。我会根据你的情况提供最合适的建议。',
      actions: []
    };
  };

  const handleAction = (action: string, data?: any) => {
    if (onAction) {
      onAction(action, data);
    }
    
    // 根据动作添加相应的回复
    let response = '';
    switch (action) {
      case 'select_template':
        response = '很好的选择！模板已经为你准备好了。现在让我们通过对话的方式来完善你的简历内容吧！';
        break;
      case 'view_careers':
        response = '我已经为你分析了最适合的职业方向，快去右侧查看推荐吧！';
        break;
      case 'view_projects':
        response = '太好了！我已经为你筛选了最适合的实践项目，这些项目将完美补强你的技能短板！';
        break;
      default:
        response = '好的，我来为你处理！';
    }
    
    setTimeout(() => {
      addMessage(response, 'assistant');
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="h-full flex flex-col bg-white border-r border-gray-200">
      {/* 头部 */}
      <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="flex items-center">
          <AiAvatar size={40} isTyping={isTyping} className="mr-3" />
          <div>
            <h3 className="font-semibold text-gray-800">智能助手小O</h3>
            <p className="text-sm text-gray-600">你的专属求职导师</p>
          </div>
        </div>
      </div>

      {/* 消息列表 */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {message.type === 'assistant' && (
              <AiAvatar size={24} className="mr-2 mt-1 flex-shrink-0" />
            )}
            <div
              className={`max-w-[80%] p-3 rounded-lg ${
                message.type === 'user'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              <p className="text-sm">{message.content}</p>
              
              {/* 动作按钮 */}
              {message.actions && message.actions.length > 0 && (
                <div className="mt-3 space-y-2">
                  {message.actions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => handleAction(action.action, action.data)}
                      className="block w-full text-left px-3 py-2 bg-white text-blue-600 rounded border border-blue-200 hover:bg-blue-50 transition-colors text-sm"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              )}
              
              <p className="text-xs opacity-70 mt-2">
                {message.timestamp.toLocaleTimeString()}
              </p>
            </div>
          </div>
        ))}
        
        {/* 正在输入指示器 */}
        {isTyping && (
          <div className="flex justify-start">
            <AiAvatar size={24} isTyping={true} className="mr-2 mt-1 flex-shrink-0" />
            <div className="bg-gray-100 p-3 rounded-lg">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* 输入框 */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="输入你的想法..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim()}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <i className="fas fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SmartAssistant;