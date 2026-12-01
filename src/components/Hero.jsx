import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Hero.css';

const smoothEase = [0.22, 1, 0.36, 1];

export default function Hero() {
    return (
        <section className="hero-section">
            <article className="hero-container">

                <header className="hero-header">
                    <motion.h1
                        className="hero-title"
                        initial={{ opacity: 0, y: -32 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.25, ease: smoothEase }}
                    >
                        <em>Quienquiera</em> Servicios Editoriales
                    </motion.h1>

                    <motion.h3
                        className="hero-description"
                        initial={{ opacity: 0, y: -22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.15, delay: 0.25, ease: smoothEase }}
                    >
                        <p>Un espacio donde quienquiera pueda publicarse</p>
                    </motion.h3>

                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0, y: -18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.1, delay: 0.45, ease: smoothEase }}
                    >
                        Servicios editoriales: edición integral, maquetación e informes de lectura.
                    </motion.p>
                </header>

                <motion.nav
                    className="hero-actions"
                    aria-label="Acciones principales"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.0, delay: 0.65, ease: smoothEase }}
                >
                    <a href="#contacto" className="btn btn-primary">
                        Dejanos tu consulta
                    </a>
                    <a href="#servicios" className="btn btn-secondary">
                        Ver servicios
                    </a>
                </motion.nav>

            </article>
        </section>
    );
}