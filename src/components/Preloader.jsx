import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const logoRef = useRef(null);
  const subtitleRef = useRef(null);
  const barRef = useRef(null);
  const counterRef = useRef(null);
  const badgeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (onComplete) onComplete();
        }
      });

      // 1. Initial states
      gsap.set(logoRef.current, { opacity: 0, y: 25, scale: 0.96 });
      gsap.set(badgeRef.current, { opacity: 0, y: 15 });
      gsap.set(subtitleRef.current, { opacity: 0, y: 15 });
      gsap.set(barRef.current, { width: '0%' });
      if (counterRef.current) counterRef.current.innerText = '0%';

      // 2. Entrance sequence
      tl.to(badgeRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out'
      })
      .to(logoRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.3')
      .to(subtitleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out'
      }, '-=0.4');

      // 3. Progress bar 0% -> 100% and numeric counter
      const progressObj = { value: 0 };
      tl.to(progressObj, {
        value: 100,
        duration: 2.2,
        ease: 'power2.inOut',
        onUpdate: () => {
          const currentVal = Math.round(progressObj.value);
          if (counterRef.current) {
            counterRef.current.innerText = `${currentVal}%`;
          }
          if (barRef.current) {
            barRef.current.style.width = `${currentVal}%`;
          }
        }
      }, '-=0.2');

      // Small pause at 100%
      tl.to({}, { duration: 0.25 });

      // 4. Slide out preloader
      tl.to(containerRef.current, {
        yPercent: -100,
        duration: 1.0,
        ease: 'power4.inOut'
      });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  const handleSkip = () => {
    gsap.to(containerRef.current, {
      yPercent: -100,
      duration: 0.5,
      ease: 'power3.inOut',
      onComplete: () => {
        if (onComplete) onComplete();
      }
    });
  };

  return (
    <div
      ref={containerRef}
      className="preloader-overlay"
      aria-label="Carregando Painel Administrativo"
      role="dialog"
      aria-modal="true"
    >
      <div className="preloader-glow-circle" />

      <div className="preloader-content">
        <div ref={badgeRef} className="preloader-badge">
          <span className="preloader-badge-dot" />
          Ambiente Administrativo Seguro
        </div>

        <div ref={logoRef} className="preloader-brand">
          <div className="preloader-icon-wrapper">
            <svg
              className="preloader-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              <path d="M12 5v14" />
            </svg>
          </div>
          <h1 className="preloader-title">Minha Saúde Feminina</h1>
        </div>

        <p ref={subtitleRef} className="preloader-subtitle">
          Painel Admin &bull; Gestão de Conteúdo &bull; Supabase Live
        </p>

        {/* Progress Bar Container */}
        <div className="preloader-progress-box">
          <div className="preloader-progress-track">
            <div ref={barRef} className="preloader-progress-bar">
              <span className="preloader-progress-glow" />
            </div>
          </div>
          <div className="preloader-counter-row">
            <span className="preloader-status-text">Inicializando serviços...</span>
            <span ref={counterRef} className="preloader-counter">0%</span>
          </div>
        </div>

        <button onClick={handleSkip} className="preloader-skip-btn" title="Pular animação">
          Pular introdução &rarr;
        </button>
      </div>
    </div>
  );
}
