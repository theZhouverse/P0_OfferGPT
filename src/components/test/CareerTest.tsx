import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { careerTestAPI } from '../../services/api';

interface Question {
  id: number;
  question: string;
  options: string[];
  type: 'single' | 'multiple';
  correctAnswer: string | string[]; // 添加正确答案
  explanation: string; // 添加解析说明
  category: string; // 添加题目分类
}

interface QuestionResult {
  questionId: number;
  userAnswer: string[];
  correctAnswer: string | string[];
  isCorrect: boolean;
  explanation: string;
  category: string;
}

const CareerTest: React.FC = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string[] }>({});
  const [showResult, setShowResult] = useState(false);
  const [showDetailedAnalysis, setShowDetailedAnalysis] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 从API获取数据
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [questionsData, categoriesData] = await Promise.all([
          careerTestAPI.getQuestions(),
          careerTestAPI.getCategories()
        ]);
        setQuestions(questionsData || []);
        setCategories(categoriesData || []);
      } catch (error) {
        console.error('Failed to fetch career test data:', error);
        // 使用默认数据作为fallback
         setQuestions(defaultQuestions);
         setCategories(defaultCategories);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // 最小化fallback数据
  const defaultQuestions: Question[] = [
    {
      id: 1,
      question: "你认为简历中最重要的是什么？",
      options: ["华丽的排版和设计", "项目经验和技能匹配度", "学历和证书", "自我评价和个人特色"],
      type: 'single',
      correctAnswer: "项目经验和技能匹配度",
      explanation: "HR筛选简历时，最关注的是候选人的项目经验和技能是否与岗位需求匹配。",
      category: "简历优化"
    }
  ];

  // 默认分类数据作为fallback
  const defaultCategories = [
    { id: '1', name: '简历优化', icon: '📄' },
    { id: '2', name: '面试技巧', icon: '💬' },
    { id: '3', name: '技能发展', icon: '🚀' },
    { id: '4', name: '求职策略', icon: '🎯' },
    { id: '5', name: '项目经验', icon: '💼' }
  ];

  const handleAnswerSelect = (questionId: number, option: string) => {
    const question = questions.find(q => q.id === questionId);
    if (!question) return;

    setAnswers(prev => {
      const newAnswers = { ...prev };
      
      if (question.type === 'single') {
        newAnswers[questionId] = [option];
      } else {
        const currentAnswers = newAnswers[questionId] || [];
        if (currentAnswers.includes(option)) {
          newAnswers[questionId] = currentAnswers.filter(a => a !== option);
        } else {
          newAnswers[questionId] = [...currentAnswers, option];
        }
      }
      
      return newAnswers;
    });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateDetailedResult = (): { score: number; results: QuestionResult[] } => {
    let score = 0;
    const results: QuestionResult[] = [];
    
    questions.forEach(question => {
      const userAnswer = answers[question.id] || [];
      let isCorrect = false;
      
      if (question.type === 'single') {
        isCorrect = userAnswer[0] === question.correctAnswer;
      } else {
        const correctAnswers = question.correctAnswer as string[];
        isCorrect = correctAnswers.length === userAnswer.length && 
                   correctAnswers.every(ans => userAnswer.includes(ans));
      }
      
      if (isCorrect) {
        score += 20;
      }
      
      results.push({
        questionId: question.id,
        userAnswer,
        correctAnswer: question.correctAnswer,
        isCorrect,
        explanation: question.explanation,
        category: question.category
      });
    });
    
    return { score, results };
  };

  const getResultMessage = (score: number) => {
    if (score >= 80) {
      return {
        level: "求职达人",
        message: "恭喜！你已经掌握了求职的核心要点，具备了很强的求职竞争力。",
        color: "green",
        recommendations: [
          "继续保持，可以开始冲击心仪的大厂职位",
          "可以帮助其他同学，分享你的求职经验",
          "关注行业最新动态，保持技术敏感度"
        ]
      };
    } else if (score >= 60) {
      return {
        level: "求职进阶者",
        message: "不错！你对求职有一定的认知，但还有提升空间。",
        color: "blue",
        recommendations: [
          "重点提升项目实战经验",
          "针对性优化简历和面试技巧",
          "多关注目标公司的真实需求"
        ]
      };
    } else {
      return {
        level: "求职新手",
        message: "别担心！每个人都起点，现在开始系统学习还来得及。",
        color: "orange",
        recommendations: [
          "从基础项目开始，积累实战经验",
          "学习简历优化和面试技巧",
          "了解行业现状和求职趋势"
        ]
      };
    }
  };

  const currentQ = questions[currentQuestion];
  const progress = questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0;

  // 添加加载状态
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">正在加载测试题目...</p>
        </div>
      </div>
    );
  }

  // 添加安全性检查
  if (!currentQ || questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">加载测试题目失败，请刷新页面重试</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            刷新页面
          </button>
        </div>
      </div>
    );
  }

  if (showResult) {
    const { score, results } = calculateDetailedResult();
    const result = getResultMessage(score);
    const correctCount = results.filter(r => r.isCorrect).length;
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="max-w-4xl mx-auto px-6 py-8">
          {!showDetailedAnalysis ? (
            // 总体结果页面
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl shadow-xl p-8 text-center"
            >
              <div className="text-6xl mb-4">🎉</div>
              <h1 className="text-3xl font-bold mb-4">测试完成！</h1>
              
              <div className={`inline-block px-6 py-3 rounded-full text-white font-bold text-xl mb-6 bg-${result.color}-500`}>
                {result.level} - {score}分
              </div>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{correctCount}</div>
                  <div className="text-sm text-gray-600">答对题数</div>
                </div>
                <div className="bg-red-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">{questions.length - correctCount}</div>
                  <div className="text-sm text-gray-600">答错题数</div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{Math.round((correctCount / questions.length) * 100)}%</div>
                  <div className="text-sm text-gray-600">正确率</div>
                </div>
              </div>
              
              <p className="text-lg text-gray-700 mb-8">{result.message}</p>
              
              <div className="text-left mb-8">
                <h3 className="font-bold text-lg mb-4">🎯 个性化建议：</h3>
                <ul className="space-y-2">
                  {result.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span className="text-gray-700">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="flex space-x-4 justify-center mb-6">
                <button
                  onClick={() => setShowDetailedAnalysis(true)}
                  className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  查看详细解析
                </button>
                <button
                  onClick={() => navigate('/profile')}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  返回个人中心
                </button>
                <button
                  onClick={() => navigate('/resume')}
                  className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  优化简历
                </button>
              </div>
            </motion.div>
          ) : (
            // 详细解析页面
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">📊 详细解析报告</h2>
                  <button
                    onClick={() => setShowDetailedAnalysis(false)}
                    className="text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    返回总览
                  </button>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="text-xl font-bold text-blue-600">{score}分</div>
                    <div className="text-xs text-gray-600">总分</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-xl font-bold text-green-600">{correctCount}/{questions.length}</div>
                    <div className="text-xs text-gray-600">正确题数</div>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded-lg">
                    <div className="text-xl font-bold text-purple-600">{Math.round((correctCount / questions.length) * 100)}%</div>
                    <div className="text-xs text-gray-600">正确率</div>
                  </div>
                  <div className="text-center p-3 bg-orange-50 rounded-lg">
                    <div className="text-xl font-bold text-orange-600">{result.level}</div>
                    <div className="text-xs text-gray-600">等级</div>
                  </div>
                </div>
              </div>
              
              {/* 按分类显示题目解析 */}
              {['简历优化', '面试技巧', '技能发展', '求职策略', '项目经验'].map(category => {
                const categoryResults = results.filter(r => {
                  const question = questions.find(q => q.id === r.questionId);
                  return question?.category === category;
                });
                
                if (categoryResults.length === 0) return null;
                
                return (
                  <div key={category} className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <span className="mr-2">
                        {category === '简历优化' ? '📄' : 
                         category === '面试技巧' ? '💬' :
                         category === '技能发展' ? '🚀' :
                         category === '求职策略' ? '🎯' : '💼'}
                      </span>
                      {category}
                    </h3>
                    
                    <div className="space-y-4">
                      {categoryResults.map(questionResult => {
                        const question = questions.find(q => q.id === questionResult.questionId)!;
                        
                        return (
                          <div key={questionResult.questionId} className={`border-l-4 pl-4 py-3 ${
                            questionResult.isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'
                          }`}>
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-semibold text-gray-800 flex-1">
                                第{questionResult.questionId}题: {question.question}
                              </h4>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                questionResult.isCorrect 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-red-100 text-red-800'
                              }`}>
                                {questionResult.isCorrect ? '✓ 正确' : '✗ 错误'}
                              </span>
                            </div>
                            
                            <div className="space-y-2 text-sm">
                              <div>
                                <span className="font-medium text-gray-600">你的答案：</span>
                                <span className={questionResult.isCorrect ? 'text-green-700' : 'text-red-700'}>
                                  {questionResult.userAnswer && questionResult.userAnswer.join(', ') || '未作答'}
                                </span>
                              </div>
                              
                              <div>
                                <span className="font-medium text-gray-600">正确答案：</span>
                                <span className="text-green-700">
                                  {Array.isArray(questionResult.correctAnswer) 
                                    ? questionResult.correctAnswer && questionResult.correctAnswer.join(', ')
                                    : questionResult.correctAnswer}
                                </span>
                              </div>
                              
                              <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                                <span className="font-medium text-blue-800">💡 解析：</span>
                                <p className="text-blue-700 mt-1">{questionResult.explanation}</p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
              
              {/* 改进建议 */}
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
                <h3 className="text-xl font-bold mb-4">🎯 针对性改进建议</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {results.filter(r => !r.isCorrect).map(wrongAnswer => {
                    const question = questions.find(q => q.id === wrongAnswer.questionId)!;
                    return (
                      <div key={wrongAnswer.questionId} className="bg-white/10 rounded-lg p-4">
                        <h4 className="font-semibold mb-2">{question.category}</h4>
                        <p className="text-sm opacity-90">
                          建议重点学习{question.category}相关知识，特别是{question.question.replace('你认为', '').replace('你觉得', '').replace('？', '')}方面的内容。
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              <div className="flex justify-center space-x-4">
                <button
                  onClick={() => {
                    setShowResult(false);
                    setShowDetailedAnalysis(false);
                    setCurrentQuestion(0);
                    setAnswers({});
                  }}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  重新测试
                </button>
                <button
                  onClick={() => navigate('/profile')}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  返回个人中心
                </button>
                <button
                  onClick={() => navigate('/resume')}
                  className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  优化简历
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* 头部 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">🎯 求职反套路测试</h1>
          <p className="text-gray-600">测试你的求职认知，获得个性化指导建议</p>
        </div>

        {/* 进度条 */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>问题 {currentQuestion + 1} / {questions.length}</span>
            <span>{Math.round(progress)}% 完成</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* 问题卡片 */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
          >
            <h2 className="text-xl font-bold text-gray-800 mb-6">{currentQ.question}</h2>
            
            <div className="space-y-3">
              {currentQ.options.map((option, index) => {
                const isSelected = answers[currentQ.id]?.includes(option) || false;
                
                return (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnswerSelect(currentQ.id, option)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      isSelected 
                        ? 'border-blue-500 bg-blue-50 text-blue-700' 
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        isSelected ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                      }`}>
                        {isSelected && <div className="w-2 h-2 bg-white rounded-full"></div>}
                      </div>
                      <span>{option}</span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
            
            {currentQ.type === 'multiple' && (
              <p className="text-sm text-gray-500 mt-4">💡 提示：此题可以多选</p>
            )}
          </motion.div>
        </AnimatePresence>

        {/* 导航按钮 */}
        <div className="flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            上一题
          </button>
          
          <button
            onClick={handleNext}
            disabled={!answers[currentQ.id] || answers[currentQ.id].length === 0}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {currentQuestion === questions.length - 1 ? '查看结果' : '下一题'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CareerTest;