import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Toast({ message, type = 'success', onClose }) {
  const toastRef = useRef(null);

  useEffect(() => {
    if (!message) return;

    const el = toastRef.current;
    gsap.fromTo(
      el,
      { y: 30, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.5)' }
    );

    const timer = setTimeout(() => {
      handleClose();
    }, 4500);

    return () => clearTimeout(timer);
  }, [message]);

  const handleClose = () => {
    const el = toastRef.current;
    if (!el) {
      if (onClose) onClose();
      return;
    }
    gsap.to(el, {
      y: 20,
      opacity: 0,
      scale: 0.95,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => {
        if (onClose) onClose();
      }
    });
  };

  if (!message) return null;

  const isError = type === 'error' || message.toLowerCase().includes('erro');

  return (
    <div
      ref={toastRef}
      className={`admin-toast ${isError ? 'error' : 'success'}`}
      role="alert"
      aria-live="polite"
    >
      <div className="toast-icon-wrap">
        {isError ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </div>

      <div className="toast-text-wrap">
        <span className="toast-title">{isError ? 'Atenção' : 'Sucesso'}</span>
        <span className="toast-message">{message}</span>
      </div>

      <button onClick={handleClose} className="toast-close-btn" aria-label="Fechar notificação">
        &times;
      </button>
    </div>
  );
}
