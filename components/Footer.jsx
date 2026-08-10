'use client'

import { FaGithub, FaLinkedin } from 'react-icons/fa';

const links = [
    {
        href: 'mailto:hello@example.com',
        label: 'Email',
        external: false,
    },
    {
        href: 'https://github.com/Kouyang07',
        label: 'GitHub',
        external: true,
        icon: FaGithub,
    },
    {
        href: 'https://www.linkedin.com/in/example',
        label: 'LinkedIn',
        external: true,
        icon: FaLinkedin,
    },
    {
        href: '/resume.pdf',
        label: 'Resume',
        external: true,
    },
];

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="mt-auto w-full border-t border-rule">
            <div className="mx-auto flex max-w-4xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-8 lg:px-16">
                <div className="space-y-1">
                    <p className="text-sm text-dust">© {year} Kaicheng Ouyang</p>
                    <a
                        href="mailto:hello@example.com"
                        className="text-sm text-paper/70 underline-offset-4 transition-colors hover:text-tungsten hover:underline"
                    >
                        hello@example.com
                    </a>
                </div>

                <nav aria-label="Contact and profiles" className="flex flex-wrap items-center gap-x-5 gap-y-3">
                    {links.map((link) => {
                        const Icon = link.icon;
                        return (
                            <a
                                key={link.label}
                                href={link.href}
                                {...(link.external
                                    ? { target: '_blank', rel: 'noopener noreferrer' }
                                    : {})}
                                aria-label={link.label}
                                className="inline-flex items-center gap-2 text-sm text-dust transition-colors hover:text-paper"
                            >
                                {Icon ? <Icon className="h-4 w-4" aria-hidden /> : null}
                                <span>{link.label}</span>
                            </a>
                        );
                    })}
                </nav>
            </div>
        </footer>
    );
}
