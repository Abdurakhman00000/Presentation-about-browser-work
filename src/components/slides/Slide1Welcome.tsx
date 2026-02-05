'use client';

import { useEffect, useState } from 'react';

export default function Slide1Welcome() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-8">
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Decorative line */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
          <div className="w-3 h-3 rotate-45 border border-cyan-400 animate-pulse-glow" />
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
        </div>

        {/* Main title */}
        <h1 
          className="text-5xl md:text-7xl font-bold mb-6 neon-text"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          Как работает код
        </h1>
        <h2 
          className="text-4xl md:text-6xl font-bold mb-8 neon-text-purple"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          в браузере
        </h2>

        {/* Subtitle */}
        <p 
          className={`text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-12 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
          style={{ fontFamily: "'Fira Code', monospace" }}
        >
          Погрузитесь в мир веб-технологий и узнайте, 
          как ваш код превращается в интерактивные веб-страницы
        </p>

        {/* Code snippet decoration */}
        <div className={`glass p-6 max-w-md mx-auto transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <pre className="text-left text-sm" style={{ fontFamily: "'Fira Code', monospace" }}>
            <code>
              <span className="text-purple-400">const</span>{' '}
              <span className="text-cyan-300">browser</span>{' '}
              <span className="text-white">=</span>{' '}
              <span className="text-yellow-300">{`{`}</span>
              {'\n'}
              {'  '}<span className="text-green-400">render</span>
              <span className="text-white">:</span>{' '}
              <span className="text-orange-300">&quot;magic&quot;</span>
              <span className="text-white">,</span>
              {'\n'}
              {'  '}<span className="text-green-400">speed</span>
              <span className="text-white">:</span>{' '}
              <span className="text-cyan-400">Infinity</span>
              {'\n'}
              <span className="text-yellow-300">{`}`}</span>
              <span className="text-white">;</span>
            </code>
          </pre>
        </div>

        {/* Navigation hint */}
        <div className={`mt-12 flex items-center justify-center gap-2 text-gray-500 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <span className="text-sm">Используйте стрелки для навигации</span>
          <div className="flex gap-1">
            <kbd className="px-2 py-1 bg-gray-800 rounded text-xs border border-gray-700">←</kbd>
            <kbd className="px-2 py-1 bg-gray-800 rounded text-xs border border-gray-700">→</kbd>
          </div>
        </div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-cyan-400 opacity-50" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-purple-500 opacity-50" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-purple-500 opacity-50" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-cyan-400 opacity-50" />
    </div>
  );
}

