'use client';

import { useState, useEffect, useCallback } from 'react';
import Slide1Welcome from '@/components/slides/Slide1Welcome';
import Slide2Browser from '@/components/slides/Slide2Browser';
import Slide3V8 from '@/components/slides/Slide3V8';
import Slide4CodePath from '@/components/slides/Slide4CodePath';
import Slide5DOM from '@/components/slides/Slide5DOM';
import Slide6DevTools from '@/components/slides/Slide6DevTools';

const slides = [
  { id: 1, component: Slide1Welcome, title: 'Приветствие' },
  { id: 2, component: Slide2Browser, title: 'Браузер' },
  { id: 3, component: Slide3V8, title: 'V8' },
  { id: 4, component: Slide4CodePath, title: 'Путь кода' },
  { id: 5, component: Slide5DOM, title: 'DOM' },
  { id: 6, component: Slide6DevTools, title: 'DevTools' },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  const goToSlide = useCallback((index: number, dir?: 'next' | 'prev') => {
    if (index < 0 || index >= slides.length || isTransitioning) return;
    
    setDirection(dir || (index > currentSlide ? 'next' : 'prev'));
    setIsTransitioning(true);
    
    setTimeout(() => {
      setCurrentSlide(index);
      setIsTransitioning(false);
    }, 300);
  }, [currentSlide, isTransitioning]);

  const nextSlide = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      goToSlide(currentSlide + 1, 'next');
    }
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      goToSlide(currentSlide - 1, 'prev');
    }
  }, [currentSlide, goToSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        prevSlide();
      } else if (e.key >= '1' && e.key <= '6') {
        goToSlide(parseInt(e.key) - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, goToSlide]);

  const CurrentSlideComponent = slides[currentSlide].component;

  return (
    <main className="relative w-screen h-screen overflow-hidden gradient-bg cyber-grid">
      {/* Ambient glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
      
      {/* Slide container */}
      <div 
        className={`w-full h-full transition-all duration-300 ${
          isTransitioning 
            ? direction === 'next' 
              ? 'opacity-0 translate-x-10' 
              : 'opacity-0 -translate-x-10'
            : 'opacity-100 translate-x-0'
        }`}
      >
        <CurrentSlideComponent />
      </div>

      {/* Navigation buttons */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4">
        <button 
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="nav-btn flex items-center gap-2"
          aria-label="Предыдущий слайд"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="hidden sm:inline">Назад</span>
        </button>

        {/* Progress dots */}
        <div className="flex gap-2 px-4">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => goToSlide(index)}
              className={`progress-dot ${currentSlide === index ? 'active' : ''}`}
              aria-label={`Слайд ${index + 1}: ${slide.title}`}
              title={slide.title}
            />
          ))}
        </div>

        <button 
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="nav-btn flex items-center gap-2"
          aria-label="Следующий слайд"
        >
          <span className="hidden sm:inline">Далее</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Slide counter */}
      <div className="absolute top-6 right-6 glass px-4 py-2 text-sm">
        <span className="text-cyan-400 font-bold">{currentSlide + 1}</span>
        <span className="text-gray-500"> / {slides.length}</span>
      </div>

      {/* Slide title */}
      <div className="absolute top-6 left-6 glass px-4 py-2">
        <span className="text-sm text-gray-400">{slides[currentSlide].title}</span>
      </div>

      {/* Keyboard hints (show on first slide) */}
      {currentSlide === 0 && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 text-center text-gray-600 text-xs animate-pulse">
          Нажмите <kbd className="px-1 py-0.5 bg-gray-800 rounded mx-1">→</kbd> или <kbd className="px-1 py-0.5 bg-gray-800 rounded mx-1">Space</kbd> для продолжения
        </div>
      )}
    </main>
  );
}
