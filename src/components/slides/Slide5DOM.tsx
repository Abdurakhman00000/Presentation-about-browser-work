'use client';

import { useEffect, useState } from 'react';

interface TreeNodeProps {
  label: string;
  color: string;
  children?: React.ReactNode;
  delay: number;
  isVisible: boolean;
}

const TreeNode = ({ label, color, children, delay, isVisible }: TreeNodeProps) => (
  <div className="flex flex-col items-center">
    <div 
      className={`dom-node transition-all duration-500 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}
      style={{ 
        transitionDelay: `${delay}ms`,
        borderColor: color,
        boxShadow: `0 0 10px ${color}40`
      }}
    >
      <span style={{ color }}>{label}</span>
    </div>
    {children && (
      <div className="flex flex-col items-center">
        <div 
          className={`w-0.5 h-6 transition-all duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
          style={{ backgroundColor: color, transitionDelay: `${delay + 100}ms` }}
        />
        <div className="flex gap-8 relative">
          {/* Horizontal connector */}
          {Array.isArray(children) && (children as React.ReactNode[]).length > 1 && (
            <div 
              className={`absolute top-0 h-0.5 transition-all duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
              style={{ 
                backgroundColor: color, 
                left: '25%', 
                right: '25%',
                transitionDelay: `${delay + 150}ms`
              }}
            />
          )}
          {children}
        </div>
      </div>
    )}
  </div>
);

const LeafNode = ({ label, color, delay, isVisible }: { label: string; color: string; delay: number; isVisible: boolean }) => (
  <div className="flex flex-col items-center">
    <div 
      className={`w-0.5 h-6 transition-all duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      style={{ backgroundColor: color, transitionDelay: `${delay}ms` }}
    />
    <div 
      className={`dom-node transition-all duration-500 hover:scale-110 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}
      style={{ 
        transitionDelay: `${delay + 100}ms`,
        borderColor: color,
        boxShadow: `0 0 10px ${color}40`
      }}
    >
      <span style={{ color }}>{label}</span>
    </div>
  </div>
);

export default function Slide5DOM() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const cyan = '#00f0ff';
  const purple = '#b026ff';
  const pink = '#ff2cf1';

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-4 md:p-8 overflow-auto">
      {/* Title */}
      <div className={`text-center mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
        <h2 
          className="text-3xl md:text-5xl font-bold mb-4 neon-text-purple"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          DOM-дерево
        </h2>
        <p className="text-gray-400 text-base md:text-lg max-w-2xl">
          Document Object Model — объектное представление HTML-документа
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-center justify-center w-full max-w-6xl">
        {/* DOM Tree visualization */}
        <div className={`glass p-6 md:p-8 flex-1 min-w-0 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <h3 className="text-lg font-semibold mb-6 text-center text-cyan-400" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Структура DOM
          </h3>
          
          <div className="flex justify-center overflow-x-auto pb-4">
            <TreeNode label="document" color={cyan} delay={100} isVisible={isVisible}>
              <TreeNode label="html" color={cyan} delay={300} isVisible={isVisible}>
                <div className="flex gap-6 md:gap-12">
                  <TreeNode label="head" color={purple} delay={500} isVisible={isVisible}>
                    <div className="flex gap-4">
                      <LeafNode label="title" color={purple} delay={700} isVisible={isVisible} />
                      <LeafNode label="meta" color={purple} delay={800} isVisible={isVisible} />
                    </div>
                  </TreeNode>
                  <TreeNode label="body" color={pink} delay={600} isVisible={isVisible}>
                    <div className="flex gap-4">
                      <LeafNode label="header" color={pink} delay={900} isVisible={isVisible} />
                      <LeafNode label="main" color={pink} delay={1000} isVisible={isVisible} />
                      <LeafNode label="footer" color={pink} delay={1100} isVisible={isVisible} />
                    </div>
                  </TreeNode>
                </div>
              </TreeNode>
            </TreeNode>
          </div>
        </div>

        {/* Code representation */}
        <div className={`glass p-6 flex-1 min-w-0 max-w-md transition-all duration-700 delay-400 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <h3 className="text-lg font-semibold mb-4 text-purple-400" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            HTML код
          </h3>
          
          <div className="code-block text-sm overflow-x-auto">
            <pre style={{ fontFamily: "'Fira Code', monospace" }}>
              <code>
                <span className="text-gray-500">&lt;!</span>
                <span className="text-purple-400">DOCTYPE html</span>
                <span className="text-gray-500">&gt;</span>{'\n'}
                <span className="text-cyan-400">&lt;html&gt;</span>{'\n'}
                {'  '}<span className="text-purple-400">&lt;head&gt;</span>{'\n'}
                {'    '}<span className="text-gray-400">&lt;title&gt;</span>
                <span className="text-green-400">Сайт</span>
                <span className="text-gray-400">&lt;/title&gt;</span>{'\n'}
                {'    '}<span className="text-gray-400">&lt;meta .../&gt;</span>{'\n'}
                {'  '}<span className="text-purple-400">&lt;/head&gt;</span>{'\n'}
                {'  '}<span className="text-pink-400">&lt;body&gt;</span>{'\n'}
                {'    '}<span className="text-gray-400">&lt;header&gt;</span>...
                <span className="text-gray-400">&lt;/header&gt;</span>{'\n'}
                {'    '}<span className="text-gray-400">&lt;main&gt;</span>...
                <span className="text-gray-400">&lt;/main&gt;</span>{'\n'}
                {'    '}<span className="text-gray-400">&lt;footer&gt;</span>...
                <span className="text-gray-400">&lt;/footer&gt;</span>{'\n'}
                {'  '}<span className="text-pink-400">&lt;/body&gt;</span>{'\n'}
                <span className="text-cyan-400">&lt;/html&gt;</span>
              </code>
            </pre>
          </div>

          <div className="mt-4 p-3 bg-black/30 rounded-lg border border-gray-700/50">
            <p className="text-xs text-gray-400">
              💡 DOM позволяет JavaScript динамически изменять содержимое, 
              структуру и стили страницы
            </p>
          </div>
        </div>
      </div>

      {/* DOM methods */}
      <div className={`mt-6 flex flex-wrap justify-center gap-3 transition-all duration-700 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        {[
          'getElementById()',
          'querySelector()',
          'createElement()',
          'appendChild()',
        ].map((method, i) => (
          <span 
            key={method}
            className="px-3 py-1 text-xs md:text-sm bg-black/30 rounded-full border border-cyan-400/30 text-cyan-400"
            style={{ fontFamily: "'Fira Code', monospace", animationDelay: `${800 + i * 100}ms` }}
          >
            {method}
          </span>
        ))}
      </div>
    </div>
  );
}

