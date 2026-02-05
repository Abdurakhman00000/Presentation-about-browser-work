'use client';

import { useEffect, useState } from 'react';

const devToolsTabs = [
  {
    name: 'Elements',
    icon: '🏗️',
    color: '#00f0ff',
    description: 'Просмотр и редактирование DOM и CSS в реальном времени',
    features: ['Инспекция элементов', 'Изменение стилей', 'Поиск по DOM'],
  },
  {
    name: 'Console',
    icon: '💻',
    color: '#b026ff',
    description: 'Выполнение JavaScript и просмотр логов и ошибок',
    features: ['console.log()', 'Отладка ошибок', 'Выполнение кода'],
  },
  {
    name: 'Network',
    icon: '🌐',
    color: '#ff2cf1',
    description: 'Мониторинг сетевых запросов и загрузки ресурсов',
    features: ['HTTP запросы', 'Время загрузки', 'Заголовки'],
  },
];

export default function Slide6DevTools() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    // Auto-switch tabs
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % devToolsTabs.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-4 md:p-8">
      {/* Title */}
      <div className={`text-center mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
        <h2 
          className="text-3xl md:text-5xl font-bold mb-4 neon-text"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          DevTools
        </h2>
        <p className="text-gray-400 text-base md:text-lg max-w-2xl">
          Инструменты разработчика — ваш лучший друг при создании веб-приложений
        </p>
      </div>

      {/* DevTools mockup */}
      <div className={`glass max-w-4xl w-full transition-all duration-700 delay-200 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        {/* Browser chrome */}
        <div className="flex items-center gap-2 p-3 border-b border-gray-700/50">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <div className="flex-1 mx-4">
            <div className="bg-black/30 rounded-lg px-4 py-1.5 text-sm text-gray-400 flex items-center gap-2">
              <span className="text-green-400">🔒</span>
              <span>https://example.com</span>
            </div>
          </div>
          <div className="text-gray-500 text-sm">F12</div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-700/50 overflow-x-auto">
          {devToolsTabs.map((tab, i) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(i)}
              className={`px-4 md:px-6 py-3 text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                activeTab === i 
                  ? 'border-b-2 bg-black/30' 
                  : 'text-gray-500 hover:text-gray-300'
              }`}
              style={{ 
                borderColor: activeTab === i ? tab.color : 'transparent',
                color: activeTab === i ? tab.color : undefined 
              }}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.name}
            </button>
          ))}
          <div className="px-4 py-3 text-sm text-gray-600">Sources</div>
          <div className="px-4 py-3 text-sm text-gray-600">Performance</div>
          <div className="px-4 py-3 text-sm text-gray-600">...</div>
        </div>

        {/* Tab content */}
        <div className="p-6 min-h-[280px]">
          {devToolsTabs.map((tab, i) => (
            <div 
              key={tab.name}
              className={`transition-all duration-500 ${
                activeTab === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 absolute pointer-events-none'
              }`}
            >
              {activeTab === i && (
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Description */}
                  <div className="flex-1">
                    <div 
                      className="text-2xl font-bold mb-3"
                      style={{ color: tab.color, fontFamily: "'Orbitron', sans-serif" }}
                    >
                      {tab.icon} {tab.name}
                    </div>
                    <p className="text-gray-300 mb-6">{tab.description}</p>
                    
                    <div className="space-y-3">
                      {tab.features.map((feature, j) => (
                        <div 
                          key={feature}
                          className={`flex items-center gap-3 p-3 rounded-lg bg-black/30 border border-gray-700/50 transition-all duration-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'}`}
                          style={{ transitionDelay: `${400 + j * 100}ms` }}
                        >
                          <div 
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: tab.color }}
                          />
                          <span className="text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Mock panel */}
                  <div className="flex-1 bg-black/40 rounded-lg p-4 border border-gray-700/50">
                    {tab.name === 'Elements' && (
                      <div className="code-block text-xs overflow-hidden" style={{ fontFamily: "'Fira Code', monospace" }}>
                        <div className="text-gray-500">&lt;!DOCTYPE html&gt;</div>
                        <div><span className="text-cyan-400">&lt;html&gt;</span></div>
                        <div className="pl-4"><span className="text-purple-400">&lt;head&gt;</span>...<span className="text-purple-400">&lt;/head&gt;</span></div>
                        <div className="pl-4 bg-cyan-400/10 border-l-2 border-cyan-400">
                          <span className="text-pink-400">&lt;body&gt;</span>
                        </div>
                        <div className="pl-8"><span className="text-gray-400">&lt;div class=&quot;</span><span className="text-green-400">container</span><span className="text-gray-400">&quot;&gt;</span></div>
                        <div className="pl-12 text-gray-500">...</div>
                      </div>
                    )}
                    {tab.name === 'Console' && (
                      <div className="code-block text-xs" style={{ fontFamily: "'Fira Code', monospace" }}>
                        <div><span className="text-gray-500">&gt;</span> <span className="text-cyan-400">console</span>.<span className="text-yellow-400">log</span>(<span className="text-green-400">&quot;Hello!&quot;</span>)</div>
                        <div className="text-white pl-2">Hello!</div>
                        <div><span className="text-gray-500">&gt;</span> <span className="text-cyan-400">document</span>.<span className="text-yellow-400">title</span></div>
                        <div className="text-green-400 pl-2">&quot;Example&quot;</div>
                        <div className="text-red-400">⚠ Warning: ...</div>
                        <div className="animate-pulse text-gray-500">&gt; _</div>
                      </div>
                    )}
                    {tab.name === 'Network' && (
                      <div className="text-xs">
                        <div className="flex gap-4 text-gray-500 border-b border-gray-700 pb-2 mb-2">
                          <span>Name</span>
                          <span>Status</span>
                          <span>Type</span>
                          <span>Time</span>
                        </div>
                        {[
                          { name: 'index.html', status: '200', type: 'document', time: '45ms' },
                          { name: 'styles.css', status: '200', type: 'stylesheet', time: '23ms' },
                          { name: 'app.js', status: '200', type: 'script', time: '89ms' },
                          { name: 'api/data', status: '200', type: 'fetch', time: '156ms' },
                        ].map((req, j) => (
                          <div key={req.name} className={`flex gap-4 py-1 ${j === 3 ? 'text-cyan-400' : 'text-gray-300'}`}>
                            <span className="truncate w-24">{req.name}</span>
                            <span className="text-green-400">{req.status}</span>
                            <span className="text-gray-500">{req.type}</span>
                            <span>{req.time}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Keyboard shortcut hint */}
      <div className={`mt-6 flex items-center gap-4 transition-all duration-700 delay-600 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <span className="text-gray-500 text-sm">Открыть DevTools:</span>
        <kbd className="px-3 py-1.5 bg-gray-800 rounded text-sm border border-gray-700 text-cyan-400">F12</kbd>
        <span className="text-gray-600">или</span>
        <kbd className="px-3 py-1.5 bg-gray-800 rounded text-sm border border-gray-700 text-cyan-400">Ctrl + Shift + I</kbd>
      </div>
    </div>
  );
}

