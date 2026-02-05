'use client';

import { useEffect, useState } from 'react';

const v8Steps = [
  { step: 1, name: 'Парсинг', desc: 'Код преобразуется в AST (абстрактное синтаксическое дерево)' },
  { step: 2, name: 'Ignition', desc: 'Интерпретатор компилирует AST в байткод' },
  { step: 3, name: 'TurboFan', desc: 'JIT-компилятор оптимизирует горячий код в машинный' },
  { step: 4, name: 'Выполнение', desc: 'Оптимизированный код выполняется максимально быстро' },
];

export default function Slide3V8() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    // Auto-advance steps
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % v8Steps.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-8">
      {/* Title */}
      <div className={`text-center mb-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
        <h2 
          className="text-4xl md:text-5xl font-bold mb-4 neon-text-purple"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          JavaScript-движок V8
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl">
          Открытый движок от Google, используемый в Chrome и Node.js
        </p>
      </div>

      {/* Main content */}
      <div className={`flex flex-col lg:flex-row gap-8 max-w-6xl w-full transition-all duration-700 delay-200 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        
        {/* V8 Logo representation */}
        <div className="flex-1 flex items-center justify-center">
          <div className="relative">
            {/* Animated circles */}
            <div className="w-48 h-48 rounded-full border-4 border-purple-500/30 animate-spin" style={{ animationDuration: '10s' }}>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-purple-500 rounded-full shadow-lg shadow-purple-500/50" />
            </div>
            <div className="absolute inset-4 w-40 h-40 rounded-full border-4 border-cyan-400/30 animate-spin" style={{ animationDuration: '7s', animationDirection: 'reverse' }}>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50" />
            </div>
            <div className="absolute inset-12 w-24 h-24 rounded-full border-4 border-purple-500/50 animate-pulse" />
            
            {/* Center text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span 
                className="text-3xl font-bold text-white"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                V8
              </span>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="flex-1 glass p-6">
          <h3 className="text-xl font-semibold mb-6 text-cyan-400" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Как V8 выполняет код
          </h3>
          
          <div className="space-y-4">
            {v8Steps.map((item, i) => (
              <div 
                key={item.step}
                className={`flex items-start gap-4 p-4 rounded-lg transition-all duration-500 ${
                  activeStep === i 
                    ? 'bg-purple-500/20 border border-purple-500/50 scale-[1.02]' 
                    : 'bg-black/20 border border-transparent'
                }`}
              >
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-500 ${
                  activeStep === i 
                    ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/50' 
                    : 'bg-gray-800 text-gray-400'
                }`}>
                  {item.step}
                </div>
                <div>
                  <p className={`font-semibold transition-colors duration-500 ${activeStep === i ? 'text-purple-300' : 'text-white'}`}>
                    {item.name}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom stats */}
      <div className={`mt-8 flex flex-wrap justify-center gap-6 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        {[
          { label: 'Скорость', value: '🚀 JIT' },
          { label: 'Язык', value: 'C++' },
          { label: 'Компания', value: 'Google' },
        ].map((stat) => (
          <div key={stat.label} className="text-center px-6 py-3 glass rounded-lg">
            <p className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</p>
            <p className="text-lg font-semibold text-cyan-400">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

