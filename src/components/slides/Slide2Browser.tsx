'use client';

import { useEffect, useState } from 'react';

const browsers = [
  { name: 'Chrome', engine: 'V8 / Blink', color: '#4285F4', icon: '🌐' },
  { name: 'Firefox', engine: 'SpiderMonkey / Gecko', color: '#FF7139', icon: '🦊' },
  { name: 'Safari', engine: 'JavaScriptCore / WebKit', color: '#006CFF', icon: '🧭' },
  { name: 'Edge', engine: 'V8 / Blink', color: '#0078D7', icon: '📐' },
];

export default function Slide2Browser() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-8">
      {/* Title */}
      <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
        <h2 
          className="text-4xl md:text-5xl font-bold mb-4 neon-text"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          Что такое браузер
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl">
          Программа для просмотра веб-страниц и взаимодействия с интернетом
        </p>
      </div>

      {/* Browser diagram */}
      <div className={`glass p-8 max-w-4xl w-full transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left side - Browser components */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-cyan-400" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              Компоненты браузера
            </h3>
            <div className="space-y-4">
              {[
                { name: 'Пользовательский интерфейс', desc: 'Адресная строка, кнопки' },
                { name: 'Движок браузера', desc: 'Связывает UI и рендеринг' },
                { name: 'Движок рендеринга', desc: 'Отображает контент (Blink, Gecko)' },
                { name: 'JS-движок', desc: 'Выполняет JavaScript (V8, SpiderMonkey)' },
                { name: 'Сетевой модуль', desc: 'HTTP запросы' },
              ].map((item, i) => (
                <div 
                  key={item.name}
                  className={`flex items-start gap-3 p-3 rounded-lg bg-black/30 border border-gray-700/50 transition-all duration-500 hover:border-cyan-400/50 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                  style={{ transitionDelay: `${300 + i * 100}ms` }}
                >
                  <div className="w-2 h-2 mt-2 rounded-full bg-cyan-400 animate-pulse" />
                  <div>
                    <p className="font-medium text-white">{item.name}</p>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Popular browsers */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-purple-400" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              Популярные браузеры
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {browsers.map((browser, i) => (
                <div 
                  key={browser.name}
                  className={`p-4 rounded-xl bg-black/30 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${400 + i * 100}ms` }}
                >
                  <div className="text-3xl mb-2">{browser.icon}</div>
                  <p className="font-semibold" style={{ color: browser.color }}>{browser.name}</p>
                  <p className="text-xs text-gray-500 mt-1">{browser.engine}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom info */}
      <div className={`mt-8 text-center max-w-2xl transition-all duration-700 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <p className="text-gray-500 text-sm">
          💡 Браузер — это не просто окно для сайтов. Это сложная программа, 
          которая парсит HTML, исполняет JavaScript и рисует пиксели на экране.
        </p>
      </div>
    </div>
  );
}

