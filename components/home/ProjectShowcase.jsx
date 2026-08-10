'use client'

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { notableProjects } from '@/data/projectsData';

function ProjectCard({ project, index }) {
    const prefersReducedMotion = useReducedMotion();

    return (
        <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15, margin: '0px 0px -24px 0px' }}
            transition={{
                duration: 0.55,
                delay: Math.min(index * 0.04, 0.12),
                ease: [0.22, 1, 0.36, 1],
            }}
            className="border-t border-rule py-10 sm:py-12"
        >
            <div
                className={`grid gap-8 ${
                    project.image ? 'lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12' : ''
                }`}
            >
                {project.image && (
                    <div className="relative aspect-[16/10] overflow-hidden bg-void sm:aspect-[5/3] lg:aspect-auto lg:min-h-[280px]">
                        <Image
                            src={project.image}
                            alt={project.name}
                            fill
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            className={project.imageFit === 'contain' ? 'object-contain' : 'object-cover'}
                        />
                    </div>
                )}

                <div className="flex min-w-0 flex-col">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                        <div>
                            <p className="text-sm text-dust">
                                {project.type}
                                <span className="mx-2 text-rule">·</span>
                                <time>{project.date}</time>
                            </p>
                            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
                                {project.name}
                            </h3>
                        </div>
                        <Link
                            href={`/projects/${project.id}`}
                            className="shrink-0 text-sm text-dust underline-offset-4 transition-colors hover:text-tungsten hover:underline"
                        >
                            View
                        </Link>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-dust sm:text-[15px]">
                        {project.tech.join('  ·  ')}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                        {project.highlights.map((point) => (
                            <li
                                key={point}
                                className="text-sm leading-relaxed text-paper/70 sm:text-base"
                            >
                                {point}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </motion.article>
    );
}

export default function ProjectShowcase() {
    return (
        <section id="projects" className="w-full scroll-mt-6 px-6 pb-20 pt-4 sm:px-10 sm:pt-6 lg:px-16">
            <div className="mx-auto max-w-4xl">
                <motion.header
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.45 }}
                    className="mb-2"
                >
                    <h2 className="font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
                        Notable projects
                    </h2>
                </motion.header>

                <div>
                    {notableProjects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                    <div className="border-t border-rule" aria-hidden />
                </div>
            </div>
        </section>
    );
}
