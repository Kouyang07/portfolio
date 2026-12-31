'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { FiArrowUpRight, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';

function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = theme;
    try {
        localStorage.setItem('theme', theme);
    } catch {
        // The palette still changes when storage is disabled.
    }
}

export default function Header() {
    const [open, setOpen] = useState(false);

    const menu = useRef(null);

    useEffect(() => {
        if (!open) return;
        function close(event) {
            if (event.key === 'Escape') {
                setOpen(false);
                menu.current.focus();
            } else if (!event.target.closest('.site-header')) {
                setOpen(false);
            }
        }
        document.addEventListener('keydown', close);
        document.addEventListener('pointerdown', close);
        document.addEventListener('focusin', close);
        return () => {
            document.removeEventListener('keydown', close);
            document.removeEventListener('pointerdown', close);
            document.removeEventListener('focusin', close);
        };
    }, [open]);

    return (
        <header className="site-header wrap">
            <Link className="wordmark" href="/" aria-label="Kaicheng Ouyang home" onClick={() => setOpen(false)}>
                KO<span>.</span>
            </Link>
            <button ref={menu} className="menu icon-button" aria-label={open ? 'Close menu' : 'Open menu'}
                aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
                {open ? <FiX /> : <FiMenu />}
            </button>
            <nav id="navigation" aria-label="Main" className={open ? 'is-open' : ''}>
                {['Projects', 'Experience'].map(label => (
                    <Link key={label} href={`/#${label.toLowerCase()}`} onClick={() => setOpen(false)}>
                        {label}
                    </Link>
                ))}
            </nav>
            <div className="header-actions">
                <button onClick={toggleTheme} className="theme icon-button" aria-label="Toggle light and dark mode">
                    <FiSun aria-hidden />
                    <FiMoon aria-hidden />
                </button>
                <a className="pill contact" href="mailto:kaicheng@kouyang.dev" onClick={() => setOpen(false)}>
                    Get in touch <FiArrowUpRight aria-hidden />
                </a>
            </div>
        </header>
    );
}
