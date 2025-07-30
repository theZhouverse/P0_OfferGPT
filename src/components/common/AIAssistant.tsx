import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface AIAssistantProps {
  user: any;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ user }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const location = useLocation();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 根据当前页面提供上下文指引
  const getContextualGreeting = () => {
    const pathMap: { [key: string]: string } = {
      '/': '👋 嗨！我是小O，你的OfferGPT。需要我帮你规划学习路径吗？',
      '/resume/upload': '📝 我看到你在上传简历，需要我帮你分析简历的优化建议吗？',
      '/resume/analysis': '🔍 简历分析完成了！有什么不明白的地方可以问我哦～',
      '/project/assessment': '💪 技能评估很重要呢！我可以帮你选择最适合的项目方向。',
      '/project/recommend': '🚀 这些项目都很棒！需要我详细介绍某个项目的学习路径吗？',
      '/project/environment': '💻 项目环境配置中遇到问题了吗？我来帮你解决！',
      '/thesis/direction': '🎓 选择论文方向确实不容易，我可以根据你的兴趣推荐热门研究领域。',
      '/thesis/recommend': '📚 这些论文题目都很有前景！需要我分析哪个更适合你吗？',
      '/job/preference': '🎯 设置求职偏好很关键，我来帮你分析市场需求和薪资水平。',
      '/job/list': '💼 看到心仪的职位了吗？我可以帮你分析匹配度和准备建议。',
      '/job/interview': '🎤 面试准备很重要！我可以模拟面试或提供答题技巧。',
      '/profile': '👤 个人资料页面，需要我帮你优化个人信息展示吗？'
    };
    return pathMap[location.pathname] || '👋 嗨！我是小O，有什么可以帮助你的吗？';
  };

  // 智能回复逻辑
  const getAIResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // 简历相关
    if (message.includes('简历') || message.includes('resume')) {
      return '📝 关于简历优化，我建议：\n1. 突出核心技能和项目经验\n2. 使用量化数据展示成果\n3. 保持格式简洁专业\n4. 针对不同岗位定制内容\n\n需要我帮你分析具体的简历内容吗？';
    }
    
    // 项目相关
    if (message.includes('项目') || message.includes('project')) {
      return '🛠️ 项目经验很重要！我推荐：\n1. 选择与目标岗位相关的技术栈\n2. 完整实现核心功能\n3. 注重代码质量和文档\n4. 部署上线展示效果\n\n想了解具体的项目推荐吗？';
    }
    
    // 论文相关
    if (message.includes('论文') || message.includes('thesis')) {
      return '🎓 论文选题建议：\n1. 选择有实际应用价值的方向\n2. 确保技术可行性\n3. 关注前沿热点领域\n4. 考虑导师研究方向\n\n需要我推荐具体的研究方向吗？';
    }
    
    // 求职相关
    if (message.includes('求职') || message.includes('工作') || message.includes('job')) {
      return '💼 求职准备清单：\n1. 完善简历和作品集\n2. 提升核心技术技能\n3. 准备常见面试题\n4. 了解目标公司文化\n\n想了解具体岗位的要求吗？';
    }
    
    // 学习相关
    if (message.includes('学习') || message.includes('怎么') || message.includes('如何')) {
      return '📚 学习建议：\n1. 制定明确的学习目标\n2. 理论结合实践项目\n3. 定期复习和总结\n4. 加入技术社区交流\n\n需要我为你制定学习计划吗？';
    }
    
    // 默认回复
    const defaultResponses = [
      '🤔 这是个很好的问题！让我想想如何更好地帮助你...',
      '💡 我理解你的困惑，建议你可以从以下几个方面考虑...',
      '🎯 根据你的情况，我推荐这样的解决方案...',
      '📈 这个问题很常见，我来为你详细分析一下...'
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  // 发送消息
  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // 模拟AI思考时间
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: getAIResponse(inputMessage),
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  // 快捷问题
  const quickQuestions = [
    '如何优化简历？',
    '推荐适合的项目',
    '论文选题建议',
    '面试准备技巧'
  ];

  // 初始化欢迎消息
  useEffect(() => {
    if (messages.length === 0) {
      const welcomeMessage: Message = {
        id: 'welcome',
        type: 'assistant',
        content: getContextualGreeting(),
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
    }
  }, [location.pathname]);

  // 滚动到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="w-full h-full bg-white rounded-lg shadow-lg flex flex-col overflow-hidden border border-gray-200">
      {/* 头部 */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 flex items-center">
        <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3">
          🤖
        </div>
        <div>
          <h3 className="font-semibold">小O助手</h3>
          <p className="text-xs opacity-90">你的专属职业导师</p>
        </div>
      </div>

      {/* 消息区域 */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                message.type === 'user'
                  ? 'bg-blue-500 text-white rounded-br-md'
                  : 'bg-gray-100 text-gray-800 rounded-bl-md'
              }`}
            >
              {message.content.split('\n').map((line, index) => (
                <div key={index}>{line}</div>
              ))}
            </div>
          </motion.div>
        ))}
        
        {/* 正在输入指示器 */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="bg-gray-100 p-3 rounded-2xl rounded-bl-md">
              <div className="flex space-x-1">
                <motion.div
                  className="w-2 h-2 bg-gray-400 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                />
                <motion.div
                  className="w-2 h-2 bg-gray-400 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                />
                <motion.div
                  className="w-2 h-2 bg-gray-400 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                />
              </div>
            </div>
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* 快捷问题 */}
      {messages.length <= 1 && (
        <div className="px-4 pb-2">
          <p className="text-xs text-gray-500 mb-2">快捷问题：</p>
          <div className="flex flex-wrap gap-1">
            {quickQuestions.map((question, index) => (
              <motion.button
                key={index}
                onClick={() => setInputMessage(question)}
                className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded-full transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {question}
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* 输入区域 */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="输入你的问题..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <motion.button
            onClick={sendMessage}
            disabled={!inputMessage.trim()}
            className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            ➤
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;