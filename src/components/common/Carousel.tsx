import React, { useState, useEffect } from 'react';

interface CarouselItem {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  bgGradient: string;
  icon: string;
}

interface CarouselProps {
  items?: CarouselItem[];
  autoPlay?: boolean;
  interval?: number;
}

// 默认轮播数据
const defaultItems: CarouselItem[] = [
  {
    id: 1,
    title: "AI智能简历生成",
    subtitle: "简历工坊",
    description: "利用先进的AI技术，根据你的经历和目标职位，智能生成专业简历，让你在众多求职者中脱颖而出。",
    image: "/images/resume-ai.jpg",
    bgGradient: "bg-gradient-to-br from-purple-600 via-purple-700 to-pink-600",
    icon: "fas fa-file-alt"
  },
  {
    id: 2,
    title: "模拟面试训练",
    subtitle: "实践空间",
    description: "真实面试场景模拟，AI面试官提供专业反馈，帮助你提升面试技巧，增强面试信心。",
    image: "/images/interview-practice.jpg",
    bgGradient: "bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-600",
    icon: "fas fa-video"
  },
  {
    id: 3,
    title: "职业发展规划",
    subtitle: "智能分析",
    description: "基于行业趋势和个人能力，为你制定个性化的职业发展路径，助力长远职业规划。",
    image: "/images/career-planning.jpg",
    bgGradient: "bg-gradient-to-br from-green-600 via-green-700 to-teal-600",
    icon: "fas fa-chart-line"
  },
  {
    id: 4,
    title: "技能提升指导",
    subtitle: "学习路径",
    description: "识别技能差距，推荐学习资源，制定提升计划，让你在职场竞争中保持领先优势。",
    image: "/images/skill-development.jpg",
    bgGradient: "bg-gradient-to-br from-orange-600 via-orange-700 to-red-600",
    icon: "fas fa-graduation-cap"
  }
];

const Carousel: React.FC<CarouselProps> = ({ 
  items = defaultItems, 
  autoPlay = true, 
  interval = 5000 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // 自动播放功能
  useEffect(() => {
    if (!autoPlay) return;

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === items.length - 1 ? 0 : prevIndex + 1
      );
    }, interval);

    return () => clearInterval(timer);
  }, [autoPlay, interval, items.length]);

  // 手动切换到指定索引
  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // 上一张
  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? items.length - 1 : currentIndex - 1);
  };

  // 下一张
  const goToNext = () => {
    setCurrentIndex(currentIndex === items.length - 1 ? 0 : currentIndex + 1);
  };

  if (!items.length) return null;

  return (
    <div className="relative w-full h-96 rounded-3xl overflow-hidden shadow-2xl">
      {/* 轮播图容器 */}
      <div 
        className="flex transition-transform duration-500 ease-in-out h-full"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {items.map((item) => (
          <div
            key={item.id}
            className={`min-w-full h-full relative ${item.bgGradient} flex items-center justify-between p-12`}
          >
            {/* 左侧内容 */}
            <div className="flex-1 text-white z-10">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                  <i className={`${item.icon} text-2xl text-white`}></i>
                </div>
                <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">
                  {item.subtitle}
                </span>
              </div>
              <h3 className="text-4xl font-bold mb-4 leading-tight">
                {item.title}
              </h3>
              <p className="text-lg text-white/90 leading-relaxed max-w-md">
                {item.description}
              </p>
            </div>

            {/* 右侧图片/图标区域 */}
            <div className="flex-1 flex justify-center items-center">
              <div className="relative">
                {/* 装饰性背景圆圈 */}
                <div className="absolute inset-0 bg-white/10 rounded-full blur-3xl scale-150"></div>
                <div className="absolute inset-0 bg-white/5 rounded-full blur-2xl scale-125"></div>
                
                {/* 主要图标 */}
                <div className="relative w-48 h-48 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30">
                  <i className={`${item.icon} text-8xl text-white`}></i>
                </div>
                
                {/* 浮动装饰元素 */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-white/30 rounded-full animate-bounce"></div>
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-white/40 rounded-full animate-bounce" style={{animationDelay: '0.5s'}}></div>
                <div className="absolute top-1/2 -left-8 w-4 h-4 bg-white/50 rounded-full animate-bounce" style={{animationDelay: '1s'}}></div>
              </div>
            </div>

            {/* 背景装饰 */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
              <div className="absolute bottom-10 right-10 w-24 h-24 bg-white rounded-full blur-2xl"></div>
              <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white rounded-full blur-xl"></div>
            </div>
          </div>
        ))}
      </div>

      {/* 左右箭头 */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm border border-white/30 group"
      >
        <i className="fas fa-chevron-left text-white group-hover:scale-110 transition-transform"></i>
      </button>

      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm border border-white/30 group"
      >
        <i className="fas fa-chevron-right text-white group-hover:scale-110 transition-transform"></i>
      </button>

      {/* 指示器 */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'bg-white scale-125 shadow-lg'
                : 'bg-white/50 hover:bg-white/70'
            }`}
          />
        ))}
      </div>

      {/* 进度条 */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
        <div 
          className="h-full bg-white transition-all duration-500 ease-in-out"
          style={{ width: `${((currentIndex + 1) / items.length) * 100}%` }}
        />
      </div>
    </div>
  );
};

export default Carousel;