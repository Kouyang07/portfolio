'use client'

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

export default function ProjectDetail({ project }) {
    const prefersReducedMotion = useReducedMotion();

    return (
        <main className="min-h-screen bg-void">
            <div className="mx-auto max-w-2xl px-6 pb-20 pt-12 sm:px-8 sm:pt-16">
                <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.35 }}
                >
                    <Link
                        href="/#projects"
                        className="text-sm text-dust transition-colors hover:text-paper"
                    >
                        ← Projects
                    </Link>
                </motion.div>

                <motion.header
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-10"
                >
                    <p className="text-sm text-dust">
                        {project.type}
                        <span className="mx-2 text-rule">·</span>
                        <time>{project.date}</time>
                    </p>

                    <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-paper sm:text-5xl">
                        {project.name}
                    </h1>

                    {project.summary && (
                        <p className="mt-5 text-lg leading-relaxed text-dust">
                            {project.summary}
                        </p>
                    )}

                    <p className="mt-5 text-sm text-dust/80">
                        {project.tech.join('  ·  ')}
                    </p>

                    {project.externalUrl && (
                        <a
                            href={project.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-8 inline-block text-sm text-tungsten transition-colors hover:text-paper"
                        >
                            Open link →
                        </a>
                    )}
                </motion.header>

                {project.image && (
                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: 0.1 }}
                        className="relative mt-10 aspect-[16/9] overflow-hidden bg-plate"
                    >
                        <Image
                            src={project.image}
                            alt={project.name}
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 672px"
                            className="object-cover"
                        />
                    </motion.div>
                )}

                <div className="mt-12 space-y-10">
                    {project.details?.map((section, index) => (
                        <motion.section
                            key={section.title}
                            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.4,
                                delay: 0.12 + index * 0.05,
                            }}
                        >
                            <h2 className="font-display text-lg font-semibold text-paper sm:text-xl">
                                {section.title}
                            </h2>
                            <p className="mt-2.5 text-base leading-relaxed text-dust">
                                {section.body}
                            </p>
                        </motion.section>
                    ))}
                </div>

                {project.highlights?.length > 0 && (
                    <motion.section
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.25 }}
                        className="mt-12 border-t border-rule pt-10"
                    >
                        <h2 className="text-sm font-medium text-paper">Highlights</h2>
                        <ul className="mt-4 space-y-2.5">
                            {project.highlights.map((point) => (
                                <li
                                    key={point}
                                    className="text-sm leading-relaxed text-dust sm:text-base"
                                >
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </motion.section>
                )}

                <div className="mt-16 border-t border-rule pt-8">
                    <Link
                        href="/#projects"
                        className="text-sm text-dust transition-colors hover:text-paper"
                    >
                        ← Back to projects
                    </Link>
                </div>
            </div>
        </main>
    );
}
