import React, { useEffect, useState } from 'react';
import '../styles/ServiceModal.css';

export default function ServiceModal({ service, onClose }) {
  const [imgStatus, setImgStatus] = useState('loading');

  useEffect(() => {
    if (!service) return;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    const originalHtmlOverflow = document.documentElement.style.overflow;
    const originalBodyOverflow = document.body.style.overflow;
    const originalBodyPaddingRight = document.body.style.paddingRight;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.overflow = originalBodyOverflow;
      document.body.style.paddingRight = originalBodyPaddingRight;
    };
  }, [service]);

  useEffect(() => {
    if (!service?.imagen) {
      setImgStatus('error');
      return;
    }
    setImgStatus('loading');
  }, [service?.imagen]);

  const handleClose = (e) => {
    e.stopPropagation();
    if (onClose) onClose();
  };

  if (!service) return null;

  const isLoaded = imgStatus === 'loaded';
  const imageSrc = service.imagen?.startsWith('/')
    ? service.imagen
    : `/${service.imagen}`;

  return (
    <section className="modal-backdrop" onClick={handleClose}>
      <button
        type="button"
        onClick={handleClose}
        className="close-button"
        aria-label="Cerrar modal"
      >
        ✕
      </button>

      <article
        className="service-detail-container"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="service-banner-wrapper">
          <figure className="service-figure">
            {imgStatus === 'loading' && (
              <div className="service-image-skeleton" aria-hidden="true" />
            )}

            {imgStatus === 'error' ? (
              <div className="service-image-fallback">
                Imagen no disponible
              </div>
            ) : (
              <img
                src={imageSrc}
                alt={service.titulo || 'Servicio'}
                className={`service-image ${isLoaded ? 'is-loaded' : 'is-loading'}`}
                loading="eager"
                decoding="async"
                onLoad={() => setImgStatus('loaded')}
                onError={() => setImgStatus('error')}
              />
            )}
          </figure>
        </div>

        <div className="service-body-content">
          <header className="service-header">
            <h1 className="service-title">
              {service.titulo || 'Título del Servicio'}
            </h1>
          </header>

          <main className="service-main-content">
            <section className="service-text-section">
              <header>
                <h2>{service.subtitulo}</h2>
              </header>
              <p
                dangerouslySetInnerHTML={{
                  __html: service?.descripcion
                    ? service.descripcion
                        .replace(/(¿[^?]+\?)/g, '<strong>$1</strong>')
                        .replace(/(Adicionales:)/g, '<strong>$1</strong>')
                        .replace(/(Maqueta simple:|Maqueta completa:)/g, '<strong>$1</strong>')
                        .replace(/\n/g, '<br />')
                    : ''
                }}
              />
            </section>

            <aside className="service-explanation-sidebar">
              <header>
                <h2>¿Quién es {service.titulo}?</h2>
              </header>
              <p>
                {service.historia}
              </p>
            </aside>
          </main>
        </div>
      </article>
    </section>
  );
}