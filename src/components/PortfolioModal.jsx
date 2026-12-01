import { useState, useEffect, useEffectEvent } from 'react';
import '../styles/Modal.css';

function useLockBodyScroll(isLocked) {
  useEffect(() => {
    if (!isLocked) return;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [isLocked]);
}

function ModalContent({ project, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loadedMap, setLoadedMap] = useState({});

  const images = project.images || (project.image ? [project.image] : []);
  const isCurrentLoaded = Boolean(loadedMap[currentIndex]);

  useLockBodyScroll(true);

  const handleEscape = useEffectEvent((e) => {
    if (e.key === 'Escape') onClose();
  });

  useEffect(() => {
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  const advanceSlide = useEffectEvent(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  });

  useEffect(() => {
    if (images.length <= 1 || !isCurrentLoaded) return;
    const id = setInterval(advanceSlide, 4000);
    return () => clearInterval(id);
  }, [images.length, currentIndex, isCurrentLoaded]);

  const markAsLoaded = (index) => {
    setLoadedMap((prev) => (prev[index] ? prev : { ...prev, [index]: true }));
  };

  const formattedExcerpt = (project.excerpt ?? '').replace(
    /\*\*(.*?)\*\*/g,
    '<strong>$1</strong>'
  );

  return (
    <dialog className="modal-overlay" open onClick={onClose}>
      <article className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Cerrar ventana"
        >
          &times;
        </button>

        <figure className="modal-image-wrapper">
          <section className="modal-carousel">
            {!isCurrentLoaded && (
              <div className="modal-skeleton" aria-hidden="true" />
            )}

            <section
              className="carousel-track"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {images.map((img, index) => {
                const nextIndex = (currentIndex + 1) % images.length;
                const shouldLoad =
                  index === currentIndex ||
                  index === nextIndex ||
                  Boolean(loadedMap[index]);

                return (
                  <img
                    key={`${project.id ?? project.title}-${index}`}
                    src={shouldLoad ? img : undefined}
                    alt={`${project.title} imagen ${index + 1}`}
                    className={`modal-image ${loadedMap[index] ? 'is-loaded' : 'is-loading'}`}
                    fetchPriority={index === currentIndex ? 'high' : 'auto'}
                    onLoad={() => markAsLoaded(index)}
                    onError={() => markAsLoaded(index)}
                  />
                );
              })}
            </section>

            {images.length > 1 && (
              <nav className="carousel-dots">
                {images.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`dot ${currentIndex === index ? 'active' : ''}`}
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Ver imagen ${index + 1}`}
                  />
                ))}
              </nav>
            )}
          </section>
        </figure>

        <section className="modal-content">
          <header className="card-meta">
            <span className="category-tag">{project.category}</span>
            <address className="client-tag">{project.client}</address>
          </header>

          <h2 className="modal-title">{project.title}</h2>
          <p
            className="modal-excerpt"
            dangerouslySetInnerHTML={{ __html: formattedExcerpt }}
          />
        </section>
      </article>
    </dialog>
  );
}

export default function Modal({ project, onClose }) {
  if (!project) return null;

  const modalKey = project.id ?? project.title ?? 'modal';
  return <ModalContent key={modalKey} project={project} onClose={onClose} />;
}