'use client'

import { FaGithub } from 'react-icons/fa';

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="mt-auto w-full border-t border-rule">
            <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-6 py-8 sm:px-10 lg:px-16">
                <p className="text-sm text-dust">© {year} Kaicheng Ouyang</p>

                <a
                    href="https://github.com/Kouyang07"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="text-dust transition-colors hover:text-paper"
                >
                    <FaGithub className="h-5 w-5" />
                </a>
            </div>
        </footer>
    );
}
