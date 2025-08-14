import React, { useState, useEffect } from 'react';
import { PlayIcon, BookOpenIcon, ClockIcon, CheckCircleIcon, XCircleIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';
import { interviewAPI } from '../../services/api';

interface Question {
  id: string;
  category: string;
  question: string;
  answer: string;
  difficulty: 'easy' | 'medium' | 'hard';
  completed: boolean;
}

interface MockInterview {
  id: string;
  title: string;
  duration: string;
  questions: number;
  difficulty: string;
  description: string;
}

const InterviewPrep: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('questions');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [mockInterviews, setMockInterviews] = useState<MockInterview[]>([]);
  const [loading, setLoading] = useState(true);

  // 从API获取面试数据
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [questionsData, sessionsData, categoriesData] = await Promise.all([
          interviewAPI.getQuestions(),
          interviewAPI.getMockSessions(),
          interviewAPI.getCategories()
        ]);
        
        // 处理问题数据
        const allQuestions: Question[] = [];
        if (questionsData) {
          Object.entries(questionsData).forEach(([category, questions]) => {
            if (Array.isArray(questions)) {
              questions.forEach((q: any) => {
                allQuestions.push({
                  id: q.id.toString(),
                  category: q.category || category,
                  question: q.question,
                  answer: q.answer,
                  difficulty: q.difficulty,
                  completed: false
                });
              });
            }
          });
        }
        
        setQuestions(allQuestions);
        setMockInterviews(sessionsData?.sessions || []);
      } catch (error) {
        console.error('Failed to fetch interview data:', error);
        throw new Error('无法加载面试数据，请检查网络连接或联系技术支持');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // 面试分类数据
  const [categories, setCategories] = useState<string[]>(['all']);
  
  // 获取分类数据
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoriesData = await interviewAPI.getCategories();
        if (categoriesData && Array.isArray(categoriesData)) {
          const categoryNames = ['all', ...categoriesData.map((cat: any) => cat.name || cat.id)];
          setCategories(categoryNames);
        }
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };
    fetchCategories();
  }, []);

  // categories 现在通过 state 管理

  const toggleQuestionComplete = (questionId: string) => {
    setQuestions(questions.map(q => 
      q.id === questionId ? { ...q, completed: !q.completed } : q
    ));
  };

  const filteredQuestions = questions.filter(q => 
    selectedCategory === 'all' || q.category === selectedCategory
  );

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'hard': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const handlePracticeAnswer = (questionId: string) => {
    // 这里可以跳转到练习页面或打开模态框
    alert(`开始练习回答问题 ${questionId}`);
  };

  const handleViewAnalysis = (questionId: string) => {
    // 这里可以跳转到解析页面或打开模态框
    alert(`查看问题 ${questionId} 的解析`);
  };

  const handleStartMockInterview = (interviewId: string) => {
    // 这里可以跳转到模拟面试页面
    alert(`开始模拟面试 ${interviewId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* 标签页 */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30">
        <div className="flex">
          {[
            { key: 'questions', label: '面试题库', icon: BookOpenIcon },
            { key: 'mock', label: '模拟面试', icon: PlayIcon }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 flex items-center justify-center py-4 px-6 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.key
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <tab.icon className="h-5 w-5 mr-2" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 面试题库 */}
      {activeTab === 'questions' && (
        <div className="p-4">
          {/* 分类筛选 */}
          <div className="mb-4">
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    selectedCategory === category
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {category === 'all' ? '全部' : category}
                </button>
              ))}
            </div>
          </div>

          {/* 题目列表 */}
          <div className="space-y-4">
            {filteredQuestions.map(question => (
              <div key={question.id} className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className="text-sm text-gray-500 mr-2">{question.category}</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(question.difficulty)}`}>
                        {question.difficulty === 'easy' ? '简单' : 
                         question.difficulty === 'medium' ? '中等' : '困难'}
                      </span>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">{question.question}</h3>
                    <p className="text-gray-600 text-sm">{question.answer}</p>
                  </div>
                  <button
                    onClick={() => toggleQuestionComplete(question.id)}
                    className="ml-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    {question.completed ? (
                      <CheckCircleIcon className="h-6 w-6 text-green-500" />
                    ) : (
                      <XCircleIcon className="h-6 w-6 text-gray-300" />
                    )}
                  </button>
                </div>
                
                <div className="flex space-x-2">
                  <button 
                    onClick={() => handlePracticeAnswer(question.id)}
                    className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                  >
                    练习回答
                  </button>
                  <button 
                    onClick={() => handleViewAnalysis(question.id)}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                  >
                    查看解析
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {/* 面试技巧 */}
          <div className="mt-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-4 text-white">
            <h3 className="font-semibold mb-2">💡 面试技巧</h3>
            <p className="text-sm opacity-90 mb-3">
              面试前充分准备，保持自信，回答问题时要条理清晰，举例说明。
            </p>
            <button 
              onClick={() => navigate('/job/list')}
              className="bg-white bg-opacity-20 px-3 py-1 rounded-lg text-sm"
            >
              查看更多技巧
            </button>
          </div>
        </div>
      )}

      {/* 模拟面试 */}
      {activeTab === 'mock' && (
        <div className="p-4">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-2">模拟面试</h2>
            <p className="text-gray-600">通过模拟面试提升你的面试表现</p>
          </div>

          <div className="space-y-4">
            {mockInterviews.map(interview => (
              <div key={interview.id} className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{interview.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{interview.description}</p>
                
                <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <ClockIcon className="h-4 w-4 mr-1" />
                    {interview.duration}
                  </div>
                  <div>{interview.questions}道题目</div>
                  <div className={`px-2 py-1 rounded-full text-xs ${
                    interview.difficulty === '简单' ? 'bg-green-50 text-green-600' :
                    interview.difficulty === '中等' ? 'bg-yellow-50 text-yellow-600' :
                    'bg-red-50 text-red-600'
                  }`}>
                    {interview.difficulty}
                  </div>
                </div>

                <button 
                  onClick={() => handleStartMockInterview(interview.id)}
                  className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors flex items-center justify-center"
                >
                  <PlayIcon className="h-5 w-5 mr-2" />
                  开始面试
                </button>
              </div>
            ))}
          </div>

          {/* 面试记录 */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">最近面试记录</h3>
              <button className="text-blue-500 text-sm flex items-center">
                <ArrowPathIcon className="h-4 w-4 mr-1" />
                刷新
              </button>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
              <div className="text-center py-8 text-gray-500">
                <PlayIcon className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>暂无面试记录</p>
                <p className="text-sm">完成模拟面试后，记录将显示在这里</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InterviewPrep;