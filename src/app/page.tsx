'use client';

import React, { useEffect, useState } from 'react';

export default function Home() {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
            
            // Détection de la section active
            const sections = ['hero', 'about', 'experience', 'projects', 'skills', 'education', 'contact'];
            const current = sections.find(section => {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    return rect.top <= 100 && rect.bottom >= 100;
                }
                return false;
            });
            if (current) setActiveSection(current);
        };
        
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <style>{`
                :root {
                    --color-bg: #0a0118;
                    --color-bg-secondary: #130828;
                    --color-bg-darker: #050010;
                    --color-primary: #7c3aed;
                    --color-primary-light: #a78bfa;
                    --color-accent-cyan: #22d3ee;
                    --color-accent-pink: #f472b6;
                    --color-accent-emerald: #10b981;
                    --color-text-primary: #ffffff;
                    --color-text-secondary: #e2e8f0;
                    --color-text-muted: #94a3b8;
                    --gradient-primary: linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%);
                    --gradient-text: linear-gradient(135deg, #a78bfa, #22d3ee);
                    --space-xs: 0.5rem;
                    --space-sm: 0.75rem;
                    --space-md: 1rem;
                    --space-lg: 1.5rem;
                    --space-xl: 2rem;
                    --space-2xl: 3rem;
                    --space-3xl: 4rem;
                    --font-size-xs: 0.75rem;
                    --font-size-sm: 0.875rem;
                    --font-size-base: 1rem;
                    --font-size-lg: 1.125rem;
                    --font-size-xl: 1.25rem;
                    --font-size-2xl: 1.5rem;
                    --font-size-3xl: 2rem;
                    --font-size-4xl: 2.5rem;
                    --font-size-5xl: 3rem;
                    --radius-sm: 0.375rem;
                    --radius-md: 0.5rem;
                    --radius-lg: 0.75rem;
                    --radius-xl: 1rem;
                    --radius-full: 9999px;
                    --font-display: 'Inter', -apple-system, system-ui, sans-serif;
                }

                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    font-family: var(--font-display);
                    background: var(--color-bg);
                    color: var(--color-text-primary);
                    line-height: 1.6;
                    overflow-x: hidden;
                }

                .navbar {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    z-index: 1000;
                    padding: 1rem 0;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }

                .navbar.scrolled {
                    background: rgba(10, 1, 24, 0.95);
                    backdrop-filter: blur(20px);
                    border-bottom: 1px solid rgba(124, 58, 237, 0.2);
                    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
                }

                .nav-container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 2rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .nav-logo {
                    font-size: 1.5rem;
                    font-weight: 700;
                    background: var(--gradient-text);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    text-decoration: none;
                    transition: transform 0.3s ease;
                }

                .nav-logo:hover {
                    transform: scale(1.05);
                }

                .nav-links {
                    display: flex;
                    gap: 2rem;
                    list-style: none;
                }

                .nav-link {
                    color: var(--color-text-secondary);
                    text-decoration: none;
                    font-weight: 500;
                    transition: color 0.3s ease;
                    position: relative;
                }

                .nav-link::after {
                    content: '';
                    position: absolute;
                    bottom: -4px;
                    left: 0;
                    width: 0;
                    height: 2px;
                    background: var(--gradient-primary);
                    transition: width 0.3s ease;
                }

                .nav-link:hover,
                .nav-link.active {
                    color: var(--color-primary-light);
                }

                .nav-link:hover::after,
                .nav-link.active::after {
                    width: 100%;
                }

                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 2rem;
                }

                section {
                    padding: var(--space-3xl) 0;
                    position: relative;
                }

                .section-header {
                    text-align: center;
                    margin-bottom: var(--space-3xl);
                }

                .section-label {
                    display: inline-block;
                    padding: 0.5rem 1rem;
                    background: rgba(124, 58, 237, 0.1);
                    border: 1px solid rgba(124, 58, 237, 0.3);
                    border-radius: var(--radius-full);
                    color: var(--color-primary-light);
                    font-size: var(--font-size-sm);
                    font-weight: 600;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                    margin-bottom: var(--space-md);
                }

                .section-title {
                    font-size: var(--font-size-4xl);
                    font-weight: 700;
                    color: var(--color-text-primary);
                    margin-bottom: var(--space-md);
                }

                .section-title-gradient {
                    background: var(--gradient-text);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                h1 {
                    font-size: clamp(2.5rem, 8vw, 5rem);
                    font-weight: 800;
                    line-height: 1.1;
                }

                .card {
                    background: rgba(19, 8, 40, 0.6);
                    border: 1px solid rgba(124, 58, 237, 0.2);
                    border-radius: var(--radius-xl);
                    padding: var(--space-xl);
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    position: relative;
                    overflow: hidden;
                }

                .card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(124, 58, 237, 0.1) 0%, transparent 50%);
                    opacity: 0;
                    transition: opacity 0.3s ease;
                    pointer-events: none;
                }

                .card:hover::before {
                    opacity: 1;
                }

                .card:hover {
                    transform: translateY(-8px);
                    border-color: rgba(124, 58, 237, 0.5);
                    box-shadow: 0 20px 60px rgba(124, 58, 237, 0.3);
                }

                .glass {
                    backdrop-filter: blur(20px);
                    background: rgba(19, 8, 40, 0.4);
                }

                .btn {
                    display: inline-flex;
                    align-items: center;
                    gap: var(--space-sm);
                    padding: 1rem 2rem;
                    font-size: var(--font-size-base);
                    font-weight: 600;
                    text-decoration: none;
                    border-radius: var(--radius-lg);
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    position: relative;
                    overflow: hidden;
                }

                .btn::before {
                    content: '';
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    width: 0;
                    height: 0;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.1);
                    transform: translate(-50%, -50%);
                    transition: width 0.6s ease, height 0.6s ease;
                }

                .btn:hover::before {
                    width: 300px;
                    height: 300px;
                }

                .btn-primary {
                    background: var(--gradient-primary);
                    color: white;
                    border: 2px solid transparent;
                }

                .btn-primary:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 30px rgba(124, 58, 237, 0.4);
                }

                .btn-outline {
                    background: transparent;
                    color: var(--color-primary-light);
                    border: 2px solid var(--color-primary);
                }

                .btn-outline:hover {
                    background: rgba(124, 58, 237, 0.1);
                    transform: translateY(-2px);
                }

                .badge {
                    display: inline-flex;
                    align-items: center;
                    gap: var(--space-xs);
                    padding: 0.5rem 1rem;
                    background: rgba(124, 58, 237, 0.15);
                    border: 1px solid rgba(124, 58, 237, 0.3);
                    border-radius: var(--radius-full);
                    color: var(--color-primary-light);
                    font-size: var(--font-size-sm);
                    font-weight: 500;
                    transition: all 0.3s ease;
                }

                .badge:hover {
                    background: rgba(124, 58, 237, 0.25);
                    transform: scale(1.05);
                }

                .grid {
                    display: grid;
                    gap: var(--space-xl);
                }

                .grid-2 {
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                }

                .grid-3 {
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                }

                .bg-glow {
                    position: absolute;
                    border-radius: 50%;
                    filter: blur(80px);
                    pointer-events: none;
                    animation: float 8s ease-in-out infinite;
                }

                .bg-glow-1 {
                    width: 500px;
                    height: 500px;
                    background: radial-gradient(circle, rgba(124, 58, 237, 0.15) 0%, transparent 70%);
                    top: -200px;
                    left: -200px;
                    animation-delay: 0s;
                }

                .bg-glow-2 {
                    width: 400px;
                    height: 400px;
                    background: radial-gradient(circle, rgba(34, 211, 238, 0.1) 0%, transparent 70%);
                    top: 50%;
                    right: -150px;
                    animation-delay: 2s;
                }

                .bg-glow-3 {
                    width: 450px;
                    height: 450px;
                    background: radial-gradient(circle, rgba(244, 114, 182, 0.1) 0%, transparent 70%);
                    bottom: -200px;
                    left: 50%;
                    transform: translateX(-50%);
                    animation-delay: 4s;
                }

                .project-card-image {
                    height: 200px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 4rem;
                    position: relative;
                    overflow: hidden;
                }

                .project-card-image::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background: rgba(0, 0, 0, 0.3);
                    backdrop-filter: blur(10px);
                }

                .project-card:hover .project-card-image {
                    transform: scale(1.05);
                    transition: transform 0.4s ease;
                }

                .timeline {
                    position: relative;
                }

                .timeline::before {
                    content: '';
                    position: absolute;
                    left: 0;
                    top: 0;
                    bottom: 0;
                    width: 2px;
                    background: linear-gradient(180deg, var(--color-primary) 0%, var(--color-accent-cyan) 100%);
                }

                .timeline-item {
                    position: relative;
                    padding-left: var(--space-2xl);
                    margin-bottom: var(--space-xl);
                }

                .timeline-item::before {
                    content: '';
                    position: absolute;
                    left: -6px;
                    top: 0;
                    width: 14px;
                    height: 14px;
                    border-radius: 50%;
                    background: var(--gradient-primary);
                    box-shadow: 0 0 20px rgba(124, 58, 237, 0.6);
                }

                .skill-item {
                    display: flex;
                    align-items: center;
                    gap: var(--space-sm);
                    padding: var(--space-sm);
                    background: rgba(124, 58, 237, 0.05);
                    border-radius: var(--radius-md);
                    transition: all 0.3s ease;
                }

                .skill-item:hover {
                    background: rgba(124, 58, 237, 0.1);
                    transform: translateX(8px);
                }

                .contact-icon {
                    width: 50px;
                    height: 50px;
                    background: var(--gradient-primary);
                    border-radius: var(--radius-md);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.5rem;
                }

                .animate-fade-in-up {
                    animation: fadeInUp 0.8s ease forwards;
                }

                .animate-border-glow {
                    animation: borderGlow 3s ease-in-out infinite;
                }

                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes float {
                    0%, 100% {
                        transform: translateY(0) translateX(0);
                    }
                    33% {
                        transform: translateY(-30px) translateX(20px);
                    }
                    66% {
                        transform: translateY(20px) translateX(-20px);
                    }
                }

                @keyframes pulse {
                    0%, 100% {
                        opacity: 1;
                        transform: scale(1);
                    }
                    50% {
                        opacity: 0.5;
                        transform: scale(1.2);
                    }
                }

                @keyframes borderGlow {
                    0%, 100% {
                        border-color: rgba(124, 58, 237, 0.3);
                        box-shadow: 0 0 20px rgba(124, 58, 237, 0.2);
                    }
                    50% {
                        border-color: rgba(124, 58, 237, 0.6);
                        box-shadow: 0 0 40px rgba(124, 58, 237, 0.4);
                    }
                }

                @media (max-width: 768px) {
                    .nav-links {
                        display: none;
                    }

                    .section-title {
                        font-size: var(--font-size-3xl);
                    }

                    .grid-2,
                    .grid-3 {
                        grid-template-columns: 1fr;
                    }

                    .timeline::before {
                        left: 0;
                    }
                }
            `}</style>

            {/* Navigation */}
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="nav-container">
                    <a href="#" className="nav-logo">M.EA</a>
                    <ul className="nav-links">
                        <li><a href="#about" className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}>À Propos</a></li>
                        <li><a href="#experience" className={`nav-link ${activeSection === 'experience' ? 'active' : ''}`}>Expérience</a></li>
                        <li><a href="#projects" className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}>Projets</a></li>
                        <li><a href="#skills" className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`}>Compétences</a></li>
                        <li><a href="#contact" className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}>Contact</a></li>
                    </ul>
                </div>
            </nav>

            <main>
                {/* Hero Section */}
                <section id="hero" style={{
                    minHeight: '100vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                    paddingTop: '80px'
                }}>
                    <div className="bg-glow bg-glow-1" />
                    <div className="bg-glow bg-glow-2" />
                    <div className="bg-glow bg-glow-3" />

                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundImage: `
              linear-gradient(rgba(124, 58, 237, 0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(124, 58, 237, 0.03) 1px, transparent 1px)
            `,
                        backgroundSize: '50px 50px',
                        maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)'
                    }} />

                    <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                        <div style={{ opacity: 0 }} className="animate-fade-in-up">
                            <div style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 'var(--space-xs)',
                                padding: '8px 20px',
                                background: 'rgba(16, 185, 129, 0.1)',
                                border: '1px solid rgba(16, 185, 129, 0.3)',
                                borderRadius: 'var(--radius-full)',
                                marginBottom: 'var(--space-xl)',
                                fontSize: 'var(--font-size-sm)',
                                color: 'var(--color-accent-emerald)'
                            }}>
                                <span style={{
                                    width: '8px',
                                    height: '8px',
                                    background: 'var(--color-accent-emerald)',
                                    borderRadius: '50%',
                                    animation: 'pulse 2s ease-in-out infinite'
                                }} />
                                Disponible pour opportunités
                            </div>

                            <p style={{
                                fontSize: 'var(--font-size-xl)',
                                color: 'var(--color-accent-cyan)',
                                marginBottom: 'var(--space-md)',
                                fontWeight: 500,
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase'
                            }}>
                                Bonjour, je suis
                            </p>

                            <h1 style={{
                                marginBottom: 'var(--space-md)',
                                background: 'linear-gradient(135deg, #fff 0%, var(--color-accent-cyan) 50%, var(--color-accent-pink) 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text'
                            }}>
                                Mehdi El Abed
                            </h1>

                            <h2 style={{
                                fontSize: 'var(--font-size-3xl)',
                                color: 'var(--color-text-secondary)',
                                marginBottom: 'var(--space-lg)',
                                fontWeight: 600,
                                fontFamily: 'var(--font-display)'
                            }}>
                                Technicien en{' '}
                                <span style={{
                                    background: 'var(--gradient-primary)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text'
                                }}>IoT</span>
                            </h2>

                            <p style={{
                                fontSize: 'var(--font-size-lg)',
                                color: 'var(--color-text-muted)',
                                maxWidth: '600px',
                                margin: '0 auto var(--space-2xl)',
                                lineHeight: '1.8'
                            }}>
                                Développeur Full-Stack & Mobile passionné par l'Internet des Objets
                                et les technologies innovantes. Créateur d'expériences numériques modernes.
                            </p>

                            <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
                                <a href="#contact" className="btn btn-primary">
                                    <span>✉️</span> Me Contacter
                                </a>
                                <a href="#projects" className="btn btn-outline">
                                    <span>🚀</span> Voir Mes Projets
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* About Section */}
                <section id="about" style={{ position: 'relative' }}>
                    <div className="bg-glow" style={{
                        width: '400px',
                        height: '400px',
                        background: 'radial-gradient(circle, rgba(34, 211, 238, 0.15) 0%, transparent 70%)',
                        position: 'absolute',
                        top: '0',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        filter: 'blur(80px)'
                    }} />

                    <div className="container">
                        <div className="section-header">
                            <span className="section-label">À Propos</span>
                            <h2 className="section-title">
                                Qui suis-je<span className="section-title-gradient">?</span>
                            </h2>
                        </div>

                        <div className="card glass animate-border-glow" style={{ maxWidth: '900px', margin: '0 auto' }}>
                            <p style={{ fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-xl)', lineHeight: '1.9' }}>
                                Étudiant passionné en <strong style={{ color: 'var(--color-primary-light)' }}>Licence en Ingénierie des Systèmes Informatiques</strong>,
                                spécialisé en Internet des Objets (IoT) à l'ISITCOM Hammam Sousse. Je combine expertise technique
                                en développement web, mobile et IoT pour créer des solutions innovantes et connectées.
                            </p>

                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                                gap: 'var(--space-lg)'
                            }}>
                                <div className="card" style={{ padding: 'var(--space-md)', background: 'rgba(124, 58, 237, 0.1)' }}>
                                    <div className="contact-icon" style={{ marginBottom: 'var(--space-sm)' }}>📧</div>
                                    <h3 style={{ fontSize: 'var(--font-size-base)', marginBottom: 'var(--space-xs)', color: 'var(--color-text-muted)' }}>Email</h3>
                                    <a href="mailto:mehdielabed86@gmail.com" style={{ fontSize: 'var(--font-size-sm)', wordBreak: 'break-all', color: 'var(--color-text-primary)', textDecoration: 'none' }}>
                                        mehdielabed86@gmail.com
                                    </a>
                                </div>

                                <div className="card" style={{ padding: 'var(--space-md)', background: 'rgba(34, 211, 238, 0.1)' }}>
                                    <div className="contact-icon" style={{ marginBottom: 'var(--space-sm)', background: 'linear-gradient(135deg, #22d3ee, #3b82f6)' }}>📱</div>
                                    <h3 style={{ fontSize: 'var(--font-size-base)', marginBottom: 'var(--space-xs)', color: 'var(--color-text-muted)' }}>Téléphone</h3>
                                    <p style={{ color: 'var(--color-text-primary)' }}>22 900 603</p>
                                </div>

                                <div className="card" style={{ padding: 'var(--space-md)', background: 'rgba(244, 114, 182, 0.1)' }}>
                                    <div className="contact-icon" style={{ marginBottom: 'var(--space-sm)', background: 'linear-gradient(135deg, #f472b6, #c026d3)' }}>📍</div>
                                    <h3 style={{ fontSize: 'var(--font-size-base)', marginBottom: 'var(--space-xs)', color: 'var(--color-text-muted)' }}>Localisation</h3>
                                    <p style={{ color: 'var(--color-text-primary)' }}>Ksibet Sousse, Tunisie</p>
                                </div>

                                <div className="card" style={{ padding: 'var(--space-md)', background: 'rgba(16, 185, 129, 0.1)' }}>
                                    <div className="contact-icon" style={{ marginBottom: 'var(--space-sm)', background: 'linear-gradient(135deg, #10b981, #22d3ee)' }}>💻</div>
                                    <h3 style={{ fontSize: 'var(--font-size-base)', marginBottom: 'var(--space-xs)', color: 'var(--color-text-muted)' }}>GitHub</h3>
                                    <a href="https://github.com/mehdielabed" target="_blank" rel="noopener noreferrer" style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', textDecoration: 'none' }}>
                                        github.com/mehdielabed
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Experience Section */}
                <section id="experience" style={{ background: 'rgba(3, 0, 20, 0.5)', position: 'relative' }}>
                    <div className="bg-glow" style={{
                        width: '500px',
                        height: '500px',
                        background: 'radial-gradient(circle, rgba(124, 58, 237, 0.1) 0%, transparent 70%)',
                        position: 'absolute',
                        bottom: '0',
                        right: '0',
                        filter: 'blur(80px)'
                    }} />

                    <div className="container">
                        <div className="section-header">
                            <span className="section-label">Parcours</span>
                            <h2 className="section-title">
                                Expérience <span className="section-title-gradient">Professionnelle</span>
                            </h2>
                        </div>

                        <div className="timeline" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            <div className="timeline-item">
                                <div className="card">
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'start',
                                        marginBottom: 'var(--space-lg)',
                                        flexWrap: 'wrap',
                                        gap: 'var(--space-md)'
                                    }}>
                                        <div>
                                            <div style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: 'var(--space-sm)',
                                                marginBottom: 'var(--space-sm)'
                                            }}>
                                                <div style={{
                                                    width: '50px',
                                                    height: '50px',
                                                    background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                                                    borderRadius: 'var(--radius-md)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '1.5rem'
                                                }}>🏛️</div>
                                                <div>
                                                    <h3 style={{ color: 'var(--color-primary-light)', marginBottom: '2px' }}>
                                                        La Poste Tunisienne
                                                    </h3>
                                                    <p style={{ fontSize: 'var(--font-size-lg)', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                                                        Stage Technique (3 mois)
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <span className="badge" style={{ marginBottom: 'var(--space-xs)' }}>
                                                📅 Juil - Sept 2023
                                            </span>
                                            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
                                                📍 Ksibet Sousse
                                            </p>
                                        </div>
                                    </div>

                                    <div style={{ display: 'grid', gap: 'var(--space-sm)' }}>
                                        {[
                                            'Analyse et compréhension du système informatique',
                                            'Étude de l\'architecture de la base de données',
                                            'Participation aux opérations du service caisse',
                                            'Développement de compétences techniques et relationnelles'
                                        ].map((item, index) => (
                                            <div key={index} className="skill-item">
                                                <span style={{ color: 'var(--color-accent-cyan)', fontSize: '1.2rem' }}>→</span>
                                                <span>{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Projects Section */}
                <section id="projects" style={{ position: 'relative' }}>
                    <div className="bg-glow" style={{
                        width: '600px',
                        height: '600px',
                        background: 'radial-gradient(circle, rgba(244, 114, 182, 0.1) 0%, transparent 70%)',
                        position: 'absolute',
                        top: '50%',
                        left: '-200px',
                        transform: 'translateY(-50%)',
                        filter: 'blur(100px)'
                    }} />

                    <div className="container">
                        <div className="section-header">
                            <span className="section-label">Portfolio</span>
                            <h2 className="section-title">
                                Mes <span className="section-title-gradient">Projets</span>
                            </h2>
                        </div>

                        <div className="grid grid-2">
                            <div className="card project-card">
                                <div className="project-card-image" style={{
                                    background: 'linear-gradient(135deg, #7c3aed 0%, #3b82f6 50%, #22d3ee 100%)',
                                    marginBottom: 'var(--space-lg)',
                                    borderRadius: 'var(--radius-lg)',
                                    position: 'relative'
                                }}>
                                    <img 
                                        src="/images/chrono_carto_logo.png" 
                                        alt="ChronoCarto Logo" 
                                        style={{ 
                                            width: '120px', 
                                            height: '120px', 
                                            objectFit: 'contain',
                                            position: 'relative',
                                            zIndex: 1,
                                            filter: 'drop-shadow(0 4px 20px rgba(0, 0, 0, 0.3))'
                                        }} 
                                    />
                                </div>

                                <div style={{ marginBottom: 'var(--space-md)' }}>
                                    <span className="badge" style={{ marginBottom: 'var(--space-sm)' }}>
                                        🔧 Développeur Full-Stack
                                    </span>
                                </div>

                                <h3 style={{
                                    marginBottom: 'var(--space-sm)',
                                    background: 'var(--gradient-text)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text'
                                }}>
                                    Application Web Éducatif
                                </h3>

                                <a
                                    href="https://www.chronocarto.tn"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: 'var(--space-xs)',
                                        marginBottom: 'var(--space-lg)',
                                        padding: '6px 12px',
                                        background: 'rgba(34, 211, 238, 0.1)',
                                        borderRadius: 'var(--radius-sm)',
                                        fontSize: 'var(--font-size-sm)',
                                        color: 'var(--color-accent-cyan)',
                                        textDecoration: 'none'
                                    }}
                                >
                                    🌐 www.chronocarto.tn
                                    <span style={{ fontSize: '0.8em' }}>↗</span>
                                </a>

                                <div style={{ display: 'grid', gap: 'var(--space-sm)' }}>
                                    {[
                                        'Plateforme pédagogique pour gestion des cours',
                                        'Planification & communication enseignants-étudiants',
                                        'Quiz interactifs et suivi des progrès'
                                    ].map((item, index) => (
                                        <div key={index} style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--space-sm)',
                                            fontSize: 'var(--font-size-sm)',
                                            color: 'var(--color-text-secondary)'
                                        }}>
                                            <span style={{ color: 'var(--color-accent-emerald)' }}>✓</span>
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="card project-card">
                                <div className="project-card-image" style={{
                                    background: 'linear-gradient(135deg, #f97316 0%, #ef4444 50%, #dc2626 100%)',
                                    marginBottom: 'var(--space-lg)',
                                    borderRadius: 'var(--radius-lg)',
                                    position: 'relative'
                                }}>
                                    <img 
                                        src="/images/fire_logo.png" 
                                        alt="Fire Detection Logo" 
                                        style={{ 
                                            width: '120px', 
                                            height: '120px', 
                                            objectFit: 'contain',
                                            position: 'relative',
                                            zIndex: 1,
                                            filter: 'drop-shadow(0 4px 20px rgba(0, 0, 0, 0.3))'
                                        }} 
                                    />
                                </div>

                                <div style={{ marginBottom: 'var(--space-md)' }}>
                                    <span className="badge" style={{
                                        background: 'rgba(34, 211, 238, 0.15)',
                                        borderColor: 'rgba(34, 211, 238, 0.3)',
                                        color: 'var(--color-accent-cyan)'
                                    }}>
                                        📱 Développeur Mobile & IoT
                                    </span>
                                </div>

                                <h3 style={{
                                    marginBottom: 'var(--space-lg)',
                                    background: 'linear-gradient(135deg, #f97316, #ef4444)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text'
                                }}>
                                    Détection d'Incendies IoT
                                </h3>

                                <div style={{ display: 'grid', gap: 'var(--space-sm)' }}>
                                    {[
                                        'Application mobile connectée à des capteurs IoT',
                                        'Alertes en temps réel en cas d\'incendie',
                                        'Système de prévention et intervention rapide'
                                    ].map((item, index) => (
                                        <div key={index} style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--space-sm)',
                                            fontSize: 'var(--font-size-sm)',
                                            color: 'var(--color-text-secondary)'
                                        }}>
                                            <span style={{ color: 'var(--color-accent-emerald)' }}>✓</span>
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Skills Section */}
                <section id="skills" style={{ background: 'rgba(3, 0, 20, 0.5)', position: 'relative' }}>
                    <div className="bg-glow" style={{
                        width: '500px',
                        height: '500px',
                        background: 'radial-gradient(circle, rgba(34, 211, 238, 0.1) 0%, transparent 70%)',
                        position: 'absolute',
                        top: '0',
                        right: '-100px',
                        filter: 'blur(80px)'
                    }} />

                    <div className="container">
                        <div className="section-header">
                            <span className="section-label">Expertise</span>
                            <h2 className="section-title">
                                Mes <span className="section-title-gradient">Compétences</span>
                            </h2>
                        </div>

                        <div className="grid grid-3">
                            {[
                                {
                                    icon: '🌐',
                                    title: 'Développement Web',
                                    color: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                                    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js'],
                                    badgeColor: 'primary'
                                },
                                {
                                    icon: '💾',
                                    title: 'Base de données',
                                    color: 'linear-gradient(135deg, #10b981, #22d3ee)',
                                    skills: ['PHP', 'MySQL', 'SQL'],
                                    badgeColor: 'emerald'
                                },
                                {
                                    icon: '📱',
                                    title: 'Développement Mobile',
                                    color: 'linear-gradient(135deg, #22d3ee, #3b82f6)',
                                    skills: ['Flutter', 'Dart', 'Android Studio'],
                                    badgeColor: 'cyan'
                                },
                                {
                                    icon: '🔌',
                                    title: 'Internet des Objets',
                                    color: 'linear-gradient(135deg, #f472b6, #c026d3)',
                                    skills: ['Capteurs', 'Microcontrôleurs'],
                                    badgeColor: 'pink'
                                },
                                {
                                    icon: '📄',
                                    title: 'Pack Office',
                                    color: 'linear-gradient(135deg, #f59e0b, #ef4444)',
                                    skills: ['Word', 'PowerPoint', 'Excel'],
                                    badgeColor: 'orange'
                                },
                                {
                                    icon: '🌍',
                                    title: 'Langues',
                                    color: 'linear-gradient(135deg, #8b5cf6, #a855f7)',
                                    skills: ['Arabe', 'Français', 'Anglais', 'Espagnol'],
                                    badgeColor: 'primary'
                                }
                            ].map((category, idx) => (
                                <div key={idx} className="card" style={{ textAlign: 'center' }}>
                                    <div style={{
                                        width: '80px',
                                        height: '80px',
                                        background: category.color,
                                        borderRadius: 'var(--radius-xl)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '2.5rem',
                                        margin: '0 auto var(--space-lg)',
                                        boxShadow: `0 0 30px ${category.color.includes('3b82f6') ? 'rgba(59, 130, 246, 0.3)' : 
                                                     category.color.includes('10b981') ? 'rgba(16, 185, 129, 0.3)' : 
                                                     category.color.includes('22d3ee') ? 'rgba(34, 211, 238, 0.3)' :
                                                     category.color.includes('f472b6') ? 'rgba(244, 114, 182, 0.3)' :
                                                     category.color.includes('f59e0b') ? 'rgba(245, 158, 11, 0.3)' :
                                                     'rgba(139, 92, 246, 0.3)'}`
                                    }}>{category.icon}</div>
                                    <h3 style={{ 
                                        marginBottom: 'var(--space-md)', 
                                        color: category.badgeColor === 'emerald' ? 'var(--color-accent-emerald)' :
                                               category.badgeColor === 'cyan' ? 'var(--color-accent-cyan)' :
                                               category.badgeColor === 'pink' ? 'var(--color-accent-pink)' :
                                               category.badgeColor === 'orange' ? '#fbbf24' :
                                               'var(--color-primary-light)'
                                    }}>
                                        {category.title}
                                    </h3>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)', justifyContent: 'center' }}>
                                        {category.skills.map(skill => (
                                            <span key={skill} className="badge" style={category.badgeColor !== 'primary' ? {
                                                background: category.badgeColor === 'emerald' ? 'rgba(16, 185, 129, 0.15)' :
                                                           category.badgeColor === 'cyan' ? 'rgba(34, 211, 238, 0.15)' :
                                                           category.badgeColor === 'pink' ? 'rgba(244, 114, 182, 0.15)' :
                                                           'rgba(245, 158, 11, 0.15)',
                                                borderColor: category.badgeColor === 'emerald' ? 'rgba(16, 185, 129, 0.3)' :
                                                            category.badgeColor === 'cyan' ? 'rgba(34, 211, 238, 0.3)' :
                                                            category.badgeColor === 'pink' ? 'rgba(244, 114, 182, 0.3)' :
                                                            'rgba(245, 158, 11, 0.3)',
                                                color: category.badgeColor === 'emerald' ? 'var(--color-accent-emerald)' :
                                                      category.badgeColor === 'cyan' ? 'var(--color-accent-cyan)' :
                                                      category.badgeColor === 'pink' ? 'var(--color-accent-pink)' :
                                                      '#fbbf24'
                                            } : {}}>{skill}</span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Education Section */}
                <section id="education" style={{ position: 'relative' }}>
                    <div className="bg-glow" style={{
                        width: '400px',
                        height: '400px',
                        background: 'radial-gradient(circle, rgba(124, 58, 237, 0.15) 0%, transparent 70%)',
                        position: 'absolute',
                        top: '50%',
                        left: '-100px',
                        transform: 'translateY(-50%)',
                        filter: 'blur(80px)'
                    }} />

                    <div className="container">
                        <div className="section-header">
                            <span className="section-label">Éducation</span>
                            <h2 className="section-title">
                                Formation <span className="section-title-gradient">Académique</span>
                            </h2>
                        </div>

                        <div className="timeline" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            <div className="timeline-item">
                                <div className="card">
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'start',
                                        marginBottom: 'var(--space-md)',
                                        flexWrap: 'wrap',
                                        gap: 'var(--space-md)'
                                    }}>
                                        <div>
                                            <div style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: 'var(--space-sm)',
                                                marginBottom: 'var(--space-sm)'
                                            }}>
                                                <div style={{
                                                    width: '50px',
                                                    height: '50px',
                                                    background: 'linear-gradient(135deg, #7c3aed, #3b82f6)',
                                                    borderRadius: 'var(--radius-md)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '1.5rem'
                                                }}>🎓</div>
                                                <div>
                                                    <h3 style={{ color: 'var(--color-primary-light)', marginBottom: '2px', fontSize: 'var(--font-size-xl)' }}>
                                                        Licence en Ingénierie des Systèmes Informatiques
                                                    </h3>
                                                    <p style={{ fontSize: 'var(--font-size-base)', fontWeight: 600, color: 'var(--color-accent-cyan)' }}>
                                                        Spécialisé en Internet des Objets (IoT)
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="badge">📅 2022 - 2025</span>
                                    </div>
                                    <p style={{ fontSize: 'var(--font-size-lg)', color: 'var(--color-text-secondary)' }}>
                                        Institut Supérieur d'Informatique et des Technologies de Communication (ISITCOM)
                                    </p>
                                    <p style={{ color: 'var(--color-text-muted)', marginTop: 'var(--space-xs)' }}>
                                        📍 Hammam Sousse
                                    </p>
                                </div>
                            </div>

                            <div className="timeline-item">
                                <div className="card">
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'start',
                                        marginBottom: 'var(--space-md)',
                                        flexWrap: 'wrap',
                                        gap: 'var(--space-md)'
                                    }}>
                                        <div>
                                            <div style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: 'var(--space-sm)',
                                                marginBottom: 'var(--space-sm)'
                                            }}>
                                                <div style={{
                                                    width: '50px',
                                                    height: '50px',
                                                    background: 'linear-gradient(135deg, #10b981, #22d3ee)',
                                                    borderRadius: 'var(--radius-md)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '1.5rem'
                                                }}>📐</div>
                                                <h3 style={{ color: 'var(--color-accent-emerald)', fontSize: 'var(--font-size-xl)' }}>
                                                    Baccalauréat en Mathématiques
                                                </h3>
                                            </div>
                                        </div>
                                        <span className="badge" style={{
                                            background: 'rgba(16, 185, 129, 0.15)',
                                            borderColor: 'rgba(16, 185, 129, 0.3)',
                                            color: 'var(--color-accent-emerald)'
                                        }}>📅 2022</span>
                                    </div>
                                    <p style={{ fontSize: 'var(--font-size-lg)', color: 'var(--color-text-secondary)' }}>
                                        Lycée Zaouiet, Ksiba et Thrayet
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" style={{ background: 'rgba(3, 0, 20, 0.5)', position: 'relative' }}>
                    <div className="bg-glow" style={{
                        width: '600px',
                        height: '600px',
                        background: 'radial-gradient(circle, rgba(124, 58, 237, 0.15) 0%, transparent 70%)',
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        filter: 'blur(100px)'
                    }} />

                    <div className="container">
                        <div className="section-header">
                            <span className="section-label">Contact</span>
                            <h2 className="section-title">
                                Travaillons <span className="section-title-gradient">Ensemble</span>
                            </h2>
                        </div>

                        <div className="card glass animate-border-glow" style={{
                            maxWidth: '700px',
                            margin: '0 auto',
                            textAlign: 'center',
                            padding: 'var(--space-2xl)'
                        }}>
                            <p style={{
                                fontSize: 'var(--font-size-xl)',
                                marginBottom: 'var(--space-xl)',
                                lineHeight: '1.8'
                            }}>
                                Vous avez un projet innovant ou une opportunité passionnante ?
                                <br />
                                <span style={{ color: 'var(--color-primary-light)' }}>
                                    N'hésitez pas à me contacter !
                                </span>
                            </p>

                            <div style={{ display: 'flex', gap: 'var(--space-lg)', justifyContent: 'center', flexWrap: 'wrap' }}>
                                <a href="mailto:mehdielabed86@gmail.com" className="btn btn-primary" style={{ minWidth: '180px' }}>
                                    📧 Envoyer un Email
                                </a>
                                <a
                                    href="https://github.com/mehdielabed"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-outline"
                                    style={{ minWidth: '180px' }}
                                >
                                    💻 Voir GitHub
                                </a>
                            </div>

                            <div style={{ marginTop: 'var(--space-2xl)', paddingTop: 'var(--space-xl)', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
                                <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-md)' }}>
                                    Centres d'intérêt
                                </p>
                                <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
                                    <span className="badge">💻 Programming</span>
                                    <span className="badge">🎮 Gaming</span>
                                    <span className="badge">⚽ Football</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer style={{
                    background: 'var(--color-bg-darker)',
                    padding: 'var(--space-xl) 0',
                    textAlign: 'center',
                    borderTop: '1px solid rgba(124, 58, 237, 0.2)'
                }}>
                    <div className="container">
                        <p style={{
                            color: 'var(--color-text-muted)',
                            fontSize: 'var(--font-size-sm)'
                        }}>
                        </p>
                    </div>
                </footer>
            </main>
        </>
    );
}