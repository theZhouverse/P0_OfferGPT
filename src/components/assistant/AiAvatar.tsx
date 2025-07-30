import React, { useState, useEffect } from 'react';

interface AiAvatarProps {
  size?: number;
  isTyping?: boolean;
  className?: string;
}

const AiAvatar: React.FC<AiAvatarProps> = ({ 
  size = 40, 
  isTyping = false, 
  className = '' 
}) => {
  const [isBlinking, setIsBlinking] = useState(false);
  const [expression, setExpression] = useState<'happy' | 'thinking' | 'excited'>('happy');

  // 随机眨眼效果
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 3000 + Math.random() * 2000); // 3-5秒随机眨眼

    return () => clearInterval(blinkInterval);
  }, []);

  // 根据状态改变表情
  useEffect(() => {
    if (isTyping) {
      setExpression('thinking');
    } else {
      setExpression(Math.random() > 0.7 ? 'excited' : 'happy');
    }
  }, [isTyping]);

  const getEyeHeight = () => {
    if (isBlinking) return 1;
    return expression === 'excited' ? 8 : 6;
  };

  const getMouthPath = () => {
    switch (expression) {
      case 'thinking':
        return "M 47 58 Q 50 60 53 58"; // 小嘴
      case 'excited':
        return "M 44 58 Q 50 65 56 58"; // 大笑
      default:
        return "M 45 58 Q 50 63 55 58"; // 微笑
    }
  };

  return (
    <div 
      className={`relative ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        className={`${isTyping ? 'animate-pulse' : ''} transition-all duration-300`}
      >
        {/* 背景圆形 */}
        <defs>
          <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
          <linearGradient id="faceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF3C7" />
            <stop offset="100%" stopColor="#FDE68A" />
          </linearGradient>
          
          {/* 闪烁效果 */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* 外圈背景 */}
        <circle
          cx="50"
          cy="50"
          r="48"
          fill="url(#bgGradient)"
          className="drop-shadow-lg"
          filter={expression === 'excited' ? 'url(#glow)' : ''}
        />
        
        {/* 脸部 */}
        <circle
          cx="50"
          cy="50"
          r="35"
          fill="url(#faceGradient)"
          stroke="#F59E0B"
          strokeWidth="1"
          className="transition-all duration-300"
        />
        
        {/* 眼睛 */}
        <g className={isTyping ? 'animate-bounce' : ''}>
          {/* 左眼 */}
          <ellipse
            cx="42"
            cy="45"
            rx="4"
            ry={getEyeHeight()}
            fill="#1F2937"
            className="transition-all duration-150"
          />
          {/* 右眼 */}
          <ellipse
            cx="58"
            cy="45"
            rx="4"
            ry={getEyeHeight()}
            fill="#1F2937"
            className="transition-all duration-150"
          />
          
          {/* 眼睛高光 */}
          {!isBlinking && (
            <>
              <circle cx="43" cy="43" r="1.5" fill="#FFFFFF" className="animate-pulse" />
              <circle cx="59" cy="43" r="1.5" fill="#FFFFFF" className="animate-pulse" />
            </>
          )}
          
          {/* 兴奋时的星星眼 */}
          {expression === 'excited' && !isBlinking && (
            <>
              <path d="M42 45 L43 42 L44 45 L47 45 L44.5 47 L45.5 50 L42 48 L38.5 50 L39.5 47 L37 45 Z" 
                    fill="#FFD700" className="animate-spin" style={{ transformOrigin: '42px 45px', animationDuration: '2s' }} />
              <path d="M58 45 L59 42 L60 45 L63 45 L60.5 47 L61.5 50 L58 48 L54.5 50 L55.5 47 L53 45 Z" 
                    fill="#FFD700" className="animate-spin" style={{ transformOrigin: '58px 45px', animationDuration: '2s', animationDelay: '0.5s' }} />
            </>
          )}
        </g>
        
        {/* 嘴巴 */}
        <path
          d={getMouthPath()}
          stroke="#F59E0B"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          className={`transition-all duration-300 ${isTyping ? 'animate-pulse' : ''}`}
        />
        
        {/* 腮红 */}
        <circle 
          cx="35" 
          cy="52" 
          r={expression === 'excited' ? 4 : 3} 
          fill="#F87171" 
          opacity={expression === 'excited' ? 0.8 : 0.6}
          className="transition-all duration-300" 
        />
        <circle 
          cx="65" 
          cy="52" 
          r={expression === 'excited' ? 4 : 3} 
          fill="#F87171" 
          opacity={expression === 'excited' ? 0.8 : 0.6}
          className="transition-all duration-300" 
        />
        
        {/* 装饰性天线 */}
        <g className="animate-bounce" style={{ animationDuration: '3s' }}>
          <line x1="50" y1="15" x2="50" y2="8" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" />
          <circle cx="50" cy="6" r="2" fill="#EC4899" className={isTyping ? 'animate-ping' : ''} />
        </g>
        
        {/* 耳朵装饰 */}
        <circle cx="25" cy="40" r="4" fill="#A855F7" opacity="0.8" />
        <circle cx="75" cy="40" r="4" fill="#A855F7" opacity="0.8" />
        <circle cx="25" cy="40" r="2" fill="#FFFFFF" />
        <circle cx="75" cy="40" r="2" fill="#FFFFFF" />
        
        {/* 思考时的问号 */}
        {expression === 'thinking' && (
          <text x="65" y="35" fontSize="8" fill="#8B5CF6" className="animate-bounce">
            ?
          </text>
        )}
        
        {/* 兴奋时的爱心 */}
        {expression === 'excited' && (
          <g className="animate-pulse">
            <path d="M25 30 C25 27, 27 25, 30 25 C33 25, 35 27, 35 30 C35 33, 30 38, 30 38 C30 38, 25 33, 25 30 Z" 
                  fill="#FF69B4" opacity="0.8" />
            <path d="M70 35 C70 33, 71 32, 73 32 C75 32, 76 33, 76 35 C76 37, 73 40, 73 40 C73 40, 70 37, 70 35 Z" 
                  fill="#FF69B4" opacity="0.6" />
          </g>
        )}
      </svg>
      
      {/* 说话时的动画效果 */}
      {isTyping && (
        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-ping">
          <div className="absolute inset-0 w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
        </div>
      )}
      
      {/* 兴奋时的粒子效果 */}
      {expression === 'excited' && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-2 left-2 w-1 h-1 bg-yellow-400 rounded-full animate-ping" style={{ animationDelay: '0s' }}></div>
          <div className="absolute top-4 right-3 w-1 h-1 bg-pink-400 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute bottom-3 left-4 w-1 h-1 bg-purple-400 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-2 right-2 w-1 h-1 bg-blue-400 rounded-full animate-ping" style={{ animationDelay: '1.5s' }}></div>
        </div>
      )}
    </div>
  );
};

export default AiAvatar;