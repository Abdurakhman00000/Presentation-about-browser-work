'use client';

import { useEffect, useState } from 'react';

export default function Slide4CodePath() {
  const [isVisible, setIsVisible] = useState(false);
  const [animationStep, setAnimationStep] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    // Progressive animation
    const steps = [0, 1, 2, 3, 4, 5, 6, 7];
    let currentIndex = 0;
    
    const interval = setInterval(() => {
      currentIndex++;
      if (currentIndex < steps.length) {
        setAnimationStep(steps[currentIndex]);
      } else {
        // Loop back
        currentIndex = 0;
        setAnimationStep(0);
      }
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  const FlowArrow = ({ active }: { active: boolean }) => (
    <div className={`flex items-center transition-all duration-500 ${active ? 'opacity-100' : 'opacity-30'}`}>
      <div className={`h-0.5 w-8 ${active ? 'bg-cyan-400' : 'bg-gray-600'} transition-colors duration-500`} />
      <div className={`w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[8px] ${active ? 'border-l-cyan-400' : 'border-l-gray-600'} transition-colors duration-500`} />
    </div>
  );

  const FlowArrowDown = ({ active }: { active: boolean }) => (
    <div className={`flex flex-col items-center transition-all duration-500 ${active ? 'opacity-100' : 'opacity-30'}`}>
      <div className={`w-0.5 h-6 ${active ? 'bg-purple-500' : 'bg-gray-600'} transition-colors duration-500`} />
      <div className={`w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] ${active ? 'border-t-purple-500' : 'border-t-gray-600'} transition-colors duration-500`} />
    </div>
  );

  const FlowBox = ({ children, active, color = 'cyan' }: { children: React.ReactNode; active: boolean; color?: 'cyan' | 'purple' | 'pink' }) => {
    const colors = {
      cyan: { border: 'border-cyan-400', shadow: 'shadow-cyan-400/30', text: 'text-cyan-400', bg: 'bg-cyan-400/10' },
      purple: { border: 'border-purple-500', shadow: 'shadow-purple-500/30', text: 'text-purple-500', bg: 'bg-purple-500/10' },
      pink: { border: 'border-pink-500', shadow: 'shadow-pink-500/30', text: 'text-pink-500', bg: 'bg-pink-500/10' },
    };
    
    return (
      <div 
        className={`px-4 py-3 rounded-lg border-2 transition-all duration-500 min-w-[100px] text-center ${
          active 
            ? `${colors[color].border} ${colors[color].bg} shadow-lg ${colors[color].shadow} scale-110` 
            : 'border-gray-700 bg-gray-800/50 scale-100'
        }`}
      >
        <span className={`font-semibold text-sm whitespace-nowrap ${active ? colors[color].text : 'text-gray-400'}`}>
          {children}
        </span>
      </div>
    );
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-4 md:p-8 overflow-hidden">
      {/* Title */}
      <div className={`text-center mb-6 md:mb-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
        <h2 
          className="text-3xl md:text-5xl font-bold mb-3 neon-text"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          От кода к экрану
        </h2>
        <p className="text-gray-400 text-base md:text-lg max-w-2xl">
          Как браузер превращает код в визуальную страницу
        </p>
      </div>

      {/* Main flow diagram */}
      <div className={`glass p-4 md:p-8 w-full max-w-5xl transition-all duration-700 delay-200 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        
        {/* Top row - HTML & CSS paths */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0 mb-6">
          {/* HTML Path */}
          <div className="flex items-center gap-2">
            <FlowBox active={animationStep >= 1} color="cyan">Сервер</FlowBox>
            <FlowArrow active={animationStep >= 1} />
            <FlowBox active={animationStep >= 2} color="cyan">HTML</FlowBox>
            <FlowArrow active={animationStep >= 2} />
            <FlowBox active={animationStep >= 3} color="cyan">DOM</FlowBox>
          </div>
        </div>

        {/* Middle row - CSS Path */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0 mb-6">
          <div className="flex items-center gap-2">
            <FlowBox active={animationStep >= 1} color="purple">Сервер</FlowBox>
            <FlowArrow active={animationStep >= 1} />
            <FlowBox active={animationStep >= 2} color="purple">CSS</FlowBox>
            <FlowArrow active={animationStep >= 2} />
            <FlowBox active={animationStep >= 3} color="purple">CSSOM</FlowBox>
          </div>
        </div>

        {/* JavaScript Path */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0 mb-8">
          <div className="flex items-center gap-2">
            <FlowBox active={animationStep >= 2} color="pink">JavaScript</FlowBox>
            <FlowArrow active={animationStep >= 2} />
            <FlowBox active={animationStep >= 3} color="pink">V8 Engine</FlowBox>
          </div>
        </div>

        {/* Merge arrows */}
        <div className="flex justify-center mb-4">
          <div className="flex items-end gap-8">
            <FlowArrowDown active={animationStep >= 4} />
            <div className={`text-xs text-gray-500 transition-opacity duration-500 ${animationStep >= 4 ? 'opacity-100' : 'opacity-0'}`}>
              Объединение
            </div>
            <FlowArrowDown active={animationStep >= 4} />
          </div>
        </div>

        {/* Render pipeline */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-3 flex-wrap">
          <FlowBox active={animationStep >= 5} color="cyan">Render Tree</FlowBox>
          <FlowArrow active={animationStep >= 5} />
          <FlowBox active={animationStep >= 6} color="purple">Layout</FlowBox>
          <FlowArrow active={animationStep >= 6} />
          <FlowBox active={animationStep >= 7} color="pink">Paint</FlowBox>
          <FlowArrow active={animationStep >= 7} />
          <div className={`px-6 py-4 rounded-xl border-2 transition-all duration-500 ${
            animationStep >= 7 
              ? 'border-green-400 bg-green-400/20 shadow-lg shadow-green-400/30 scale-110' 
              : 'border-gray-700 bg-gray-800/50'
          }`}>
            <span className={`text-lg font-bold ${animationStep >= 7 ? 'text-green-400' : 'text-gray-400'}`}>
              🖥️ Экран
            </span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className={`mt-6 flex flex-wrap justify-center gap-4 md:gap-6 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        {[
          { color: 'bg-cyan-400', label: 'HTML → DOM' },
          { color: 'bg-purple-500', label: 'CSS → CSSOM' },
          { color: 'bg-pink-500', label: 'JS → V8' },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${item.color}`} />
            <span className="text-xs md:text-sm text-gray-400">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Step indicator */}
      <div className={`mt-4 flex gap-2 transition-all duration-700 delay-600 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        {[...Array(8)].map((_, i) => (
          <div 
            key={i}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              animationStep >= i ? 'bg-cyan-400 scale-125' : 'bg-gray-700'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

