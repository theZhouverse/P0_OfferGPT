import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

interface WritingStyle {
  id: string;
  name: string;
  author: string;
  description: string;
  characteristics: string[];
  icon: string;
  color: string;
  example: string;
}

interface GeneratedContent {
  style: string;
  content: string;
  analysis: string[];
}

const AIWritingLab: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedStyle, setSelectedStyle] = useState<WritingStyle | null>(null);
  const [userPrompt, setUserPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [showAnalysis, setShowAnalysis] = useState(false);

  const writingStyles: WritingStyle[] = [
    {
      id: 'jinyong',
      name: '金庸武侠风格',
      author: '金庸',
      description: '气势磅礴的武侠世界，深厚的文化底蕴，复杂的人物关系',
      characteristics: ['江湖恩怨', '武功描写', '历史背景', '儒家思想', '爱恨情仇'],
      icon: '⚔️',
      color: 'red',
      example: '令狐冲见那人身形飘忽，剑法精妙，心中暗赞："好剑法！"当即使出独孤九剑中的"破剑式"...'
    },
    {
      id: 'gulong',
      name: '古龙武侠风格',
      author: '古龙',
      description: '简洁有力的文字，悬疑推理的情节，现代感的对话',
      characteristics: ['简洁文字', '悬疑推理', '现代对话', '孤独英雄', '哲理思考'],
      icon: '🗡️',
      color: 'blue',
      example: '刀已出鞘。刀光如闪电，快得让人看不清楚。但是，更快的是人。'
    },
    {
      id: 'zhengyuanjie',
      name: '郑渊洁童话风格',
      author: '郑渊洁',
      description: '天马行空的想象力，深刻的社会寓意，幽默风趣的语言',
      characteristics: ['奇幻想象', '社会寓意', '幽默语言', '儿童视角', '成人思考'],
      icon: '🦄',
      color: 'purple',
      example: '皮皮鲁发现他的铅笔盒里住着一个小人，这个小人自称是"作业精灵"，专门帮助不爱写作业的孩子...'
    },
    {
      id: 'luxun',
      name: '鲁迅杂文风格',
      author: '鲁迅',
      description: '犀利的社会批判，深刻的思想内涵，独特的讽刺手法',
      characteristics: ['社会批判', '讽刺手法', '深刻思考', '文言白话', '民族觉醒'],
      icon: '📝',
      color: 'gray',
      example: '我向来是不惮以最坏的恶意，来推测中国人的，然而我还不料，也不信竟会下劣凶残到这地步。'
    },
    {
      id: 'qiong_yao',
      name: '琼瑶言情风格',
      author: '琼瑶',
      description: '浪漫唯美的爱情故事，细腻的情感描写，诗意的语言',
      characteristics: ['浪漫爱情', '细腻情感', '诗意语言', '唯美意境', '命运多舛'],
      icon: '💕',
      color: 'pink',
      example: '雨，还在下着。她站在窗前，望着朦胧的远山，心中涌起一阵莫名的惆怅...'
    },
    {
      id: 'wang_xiaobo',
      name: '王小波幽默风格',
      author: '王小波',
      description: '机智幽默的语言，理性思辨的态度，独特的叙述视角',
      characteristics: ['机智幽默', '理性思辨', '独特视角', '自由精神', '反讽手法'],
      icon: '😄',
      color: 'yellow',
      example: '我正在出神地想这些无聊的问题，忽然发现有人在看我。抬头一看，是个女孩子...'
    }
  ];

  const handleStyleSelect = (style: WritingStyle) => {
    setSelectedStyle(style);
    setGeneratedContent(null);
    setShowAnalysis(false);
  };

  const handleGenerate = async () => {
    if (!selectedStyle || !userPrompt.trim()) return;

    setIsGenerating(true);
    
    // 模拟AI生成过程
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // 模拟生成的内容
    const mockContent = generateMockContent(selectedStyle, userPrompt);
    setGeneratedContent(mockContent);
    setIsGenerating(false);
  };

  const generateMockContent = (style: WritingStyle, prompt: string): GeneratedContent => {
    const contents = {
      jinyong: `${prompt}的故事在江湖中传开了。那是一个风雨交加的夜晚，月黑风高，正是江湖儿女行走的好时候。只见一道人影如鬼魅般掠过屋顶，轻功之高，当世罕见。此人正是${prompt}中的主角，身负血海深仇，却又心怀天下苍生。他的剑法融合了华山派的精妙与武当派的内力，每一招都蕴含着深厚的武学造诣。江湖人称他为"${prompt}剑客"，闻名遐迩。`,
      gulong: `${prompt}。很简单的三个字。但是，这三个字背后，却隐藏着一个惊天的秘密。没有人知道这个秘密。除了他。他站在雨中，雨水顺着他的脸颊流下。他在等一个人。一个永远不会来的人。因为那个人，已经死了。死在三年前的那个夜晚。`,
      zhengyuanjie: `在${prompt}的世界里，所有的动物都会说话，所有的玩具都有生命。小明发现了这个秘密，是在他七岁生日那天。当他许愿希望玩具们能陪他说话时，奇迹真的发生了！他的泰迪熊突然开口说："小明，我们一直都想和你说话呢！"从那天起，小明的生活变得无比精彩，但他也发现了一个大人们不知道的秘密...`,
      luxun: `关于${prompt}这件事，我想大多数人是不会在意的。他们忙着生计，忙着应酬，忙着各种各样的事情，唯独不忙着思考。这正是我们这个时代的悲哀。人们宁愿相信谎言，也不愿意面对真相。因为真相往往是残酷的，而谎言却可以给人以虚假的安慰。`,
      qiong_yao: `${prompt}的故事，就像一首忧伤的诗。她站在梧桐叶落的小径上，秋风轻抚着她的长发。那双美丽的眼睛里，盛满了说不出的哀愁。她在等待，等待那个曾经许诺要给她一生幸福的人。可是，时光荏苒，花开花落，他却始终没有出现。也许，这就是命运的安排吧...`,
      wang_xiaobo: `说到${prompt}这个问题，我觉得挺有意思的。大多数人对此的看法都很奇怪，好像这是一个很严肃的问题似的。其实仔细想想，这不过是生活中的一个小插曲罢了。我们总是喜欢把简单的事情复杂化，然后再为这种复杂化而苦恼。这大概就是人类的天性吧。`
    };

    const analyses = {
      jinyong: [
        '运用了典型的武侠小说开头："风雨交加的夜晚"',
        '融入了门派设定和武功体系',
        '体现了"侠之大者，为国为民"的价值观',
        '使用了古典文学的语言风格'
      ],
      gulong: [
        '采用了古龙式的短句和断句',
        '营造了悬疑和神秘的氛围',
        '体现了孤独英雄的主题',
        '运用了"留白"的叙述技巧'
      ],
      zhengyuanjie: [
        '展现了天马行空的想象力',
        '从儿童视角切入故事',
        '包含了成长和发现的主题',
        '语言简洁明快，适合儿童阅读'
      ],
      luxun: [
        '运用了犀利的社会批判笔法',
        '体现了对民众麻木的思考',
        '使用了对比和讽刺的手法',
        '语言简练而富有力量'
      ],
      qiong_yao: [
        '营造了唯美浪漫的意境',
        '运用了大量的景物描写',
        '体现了细腻的情感表达',
        '语言富有诗意和韵律感'
      ],
      wang_xiaobo: [
        '体现了理性思辨的态度',
        '运用了幽默和自嘲的语调',
        '展现了独特的思维方式',
        '语言轻松而富有哲理'
      ]
    };

    return {
      style: style.name,
      content: contents[style.id as keyof typeof contents],
      analysis: analyses[style.id as keyof typeof analyses]
    };
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/practice')}
              className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              ← 返回实践空间
            </button>
            <h1 className="text-2xl font-bold text-gray-800">AI写作风格实验室</h1>
          </div>
        </div>
      </div>

      {/* 主要内容 */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* 介绍区域 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            🎭 体验不同作家的写作风格
          </h2>
          <p className="text-gray-700 mb-4">
            选择一位作家的风格，输入你的创作主题，AI将模仿该作家的风格为你创作内容。
            通过对比分析，你将深入理解不同作家的写作特色，打破"AI写作都有AI味道"的偏见。
          </p>
          <div className="bg-white rounded-lg p-4 border-l-4 border-purple-500">
            <p className="text-sm text-purple-700 font-medium">
              💡 提示：每种风格都有其独特的语言特色和表达方式，仔细观察AI是如何模仿的！
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧：风格选择 */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold text-gray-800 mb-4">选择写作风格</h3>
            <div className="space-y-3">
              {writingStyles.map((style) => (
                <motion.div
                  key={style.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleStyleSelect(style)}
                  className={`p-4 rounded-xl cursor-pointer transition-all ${
                    selectedStyle?.id === style.id
                      ? `bg-${style.color}-100 border-2 border-${style.color}-500`
                      : 'bg-white border-2 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start">
                    <span className="text-2xl mr-3">{style.icon}</span>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800">{style.name}</h4>
                      <p className="text-sm text-gray-600 mb-2">{style.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {style.characteristics.slice(0, 3).map((char, index) => (
                          <span
                            key={index}
                            className={`px-2 py-1 text-xs rounded-full ${
                              selectedStyle?.id === style.id
                                ? `bg-${style.color}-200 text-${style.color}-800`
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {char}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 右侧：创作区域 */}
          <div className="lg:col-span-2">
            {selectedStyle ? (
              <div className="space-y-6">
                {/* 风格详情 */}
                <div className={`bg-${selectedStyle.color}-50 border border-${selectedStyle.color}-200 rounded-xl p-6`}>
                  <div className="flex items-center mb-4">
                    <span className="text-3xl mr-3">{selectedStyle.icon}</span>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{selectedStyle.name}</h3>
                      <p className="text-gray-600">作者：{selectedStyle.author}</p>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">风格特点：</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedStyle.characteristics.map((char, index) => (
                        <span
                          key={index}
                          className={`px-3 py-1 bg-${selectedStyle.color}-200 text-${selectedStyle.color}-800 text-sm rounded-full`}
                        >
                          {char}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">经典示例：</h4>
                    <p className="text-gray-700 italic bg-white p-3 rounded-lg border">
                      "{selectedStyle.example}"
                    </p>
                  </div>
                </div>

                {/* 创作输入 */}
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">输入创作主题</h3>
                  <textarea
                    value={userPrompt}
                    onChange={(e) => setUserPrompt(e.target.value)}
                    placeholder="例如：一个关于友谊的故事、描述春天的景色、一次奇妙的冒险..."
                    className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                  <button
                    onClick={handleGenerate}
                    disabled={!userPrompt.trim() || isGenerating}
                    className={`mt-4 px-6 py-3 rounded-lg font-semibold transition-all ${
                      !userPrompt.trim() || isGenerating
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : `bg-gradient-to-r from-${selectedStyle.color}-500 to-${selectedStyle.color}-600 text-white hover:shadow-lg`
                    }`}
                  >
                    {isGenerating ? (
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        AI正在创作中...
                      </div>
                    ) : (
                      `用${selectedStyle.name}创作`
                    )}
                  </button>
                </div>

                {/* 生成结果 */}
                <AnimatePresence>
                  {generatedContent && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="bg-white rounded-xl p-6 shadow-sm"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-800">
                          {generatedContent.style}风格作品
                        </h3>
                        <button
                          onClick={() => setShowAnalysis(!showAnalysis)}
                          className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                        >
                          {showAnalysis ? '隐藏分析' : '查看分析'}
                        </button>
                      </div>
                      
                      <div className="bg-gray-50 p-4 rounded-lg mb-4">
                        <p className="text-gray-800 leading-relaxed">{generatedContent.content}</p>
                      </div>

                      <AnimatePresence>
                        {showAnalysis && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="border-t pt-4"
                          >
                            <h4 className="font-semibold text-gray-800 mb-3">🔍 风格分析：</h4>
                            <div className="space-y-2">
                              {generatedContent.analysis.map((point, index) => (
                                <div key={index} className="flex items-start">
                                  <span className="text-blue-500 mr-2">•</span>
                                  <span className="text-gray-700">{point}</span>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="flex gap-3 mt-4">
                        <button className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
                          保存作品
                        </button>
                        <button className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors">
                          分享给朋友
                        </button>
                        <button 
                          onClick={handleGenerate}
                          className="px-4 py-2 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-colors"
                        >
                          重新生成
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="bg-white rounded-xl p-12 text-center shadow-sm">
                <span className="text-6xl mb-4 block">🎭</span>
                <h3 className="text-xl font-bold text-gray-800 mb-2">选择一种写作风格开始体验</h3>
                <p className="text-gray-600">
                  从左侧选择你感兴趣的作家风格，开始你的AI写作之旅
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIWritingLab;