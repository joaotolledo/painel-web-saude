import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function DeleteModal({
  isOpen,
  article,
  onConfirm,
  onCancel,
  isDeleting
}) {
  const dialogRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      if (cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          { opacity: 0, scale: 0.92, y: 15 },
          { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: 'back.out(1.6)' }
        );
      }
    } else {
      if (dialog.open) {
        dialog.close();
      }
    }
  }, [isOpen]);

  // Fallback for browsers that don't support closedby yet
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClickOutside = (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isInside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!isInside && onCancel) {
        onCancel();
      }
    };

    dialog.addEventListener('click', handleClickOutside);
    return () => dialog.removeEventListener('click', handleClickOutside);
  }, [onCancel]);

  if (!isOpen && !dialogRef.current?.open) return null;

  return (
    <dialog
      ref={dialogRef}
      className="delete-modal-dialog"
      closedby="any"
      aria-labelledby="delete-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        if (onCancel) onCancel();
      }}
    >
      <div ref={cardRef} className="delete-modal-content">
        <div className="delete-modal-icon-wrap">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="12" y1="9" x2="12" y2="13" strokeLinecap="round"/>
            <line x1="12" y1="17" x2="12.01" y2="17" strokeLinecap="round"/>
          </svg>
        </div>

        <h3 id="delete-dialog-title" className="delete-modal-title">
          Excluir Artigo Permanentemente?
        </h3>

        <p className="delete-modal-desc">
          Esta ação removerá o artigo <strong className="highlighted-article-title">"{article?.titulo}"</strong> diretamente do banco de dados Supabase e não poderá ser desfeita.
        </p>

        <div className="delete-modal-actions">
          <button
            type="button"
            onClick={onCancel}
            disabled={isDeleting}
            className="btn-modal-cancel"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="btn-modal-confirm"
          >
            {isDeleting ? (
              <>
                <span className="spinner-sm" />
                <span>Excluindo...</span>
              </>
            ) : (
              <span>Sim, Excluir Artigo</span>
            )}
          </button>
        </div>
      </div>
    </dialog>
  );
}
