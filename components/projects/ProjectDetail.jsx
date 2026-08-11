'use client'

import Link from 'next/link';
import FadeIn from '@/components/motion/FadeIn';
import ProjectImage from '@/components/projects/ProjectImage';

export default function ProjectDetail({ project }) {
    return (
        <main className="min-h-screen bg-void">
            <div className="mx-auto max-w-2xl px-6 pb-20 pt-12 sm:px-8 sm:pt-16">
                <FadeIn y={0} duration={0.35}>
                    <Link
                        href="/#projects"
                        className="text-sm text-dust transition-colors hover:text-paper"
                    >
                        ← Projects
                    </Link>
                </FadeIn>

                <FadeIn
                    as="header"
                    y={16}
                    delay={0.05}
                    duration={0.5}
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
                        <p className="mt-5 text-lg leading-relaxed text-dust">{project.summary}</p>
                    )}

                    <p className="mt-5 text-sm text-dust/80">{project.tech.join('  ·  ')}</p>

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
                </FadeIn>

                {project.image && (
                    <FadeIn y={12} delay={0.1} duration={0.45} className="mt-10">
                        <ProjectImage
                            project={project}
                            variant="detail"
                            priority
                            sizes="(max-width: 768px) 100vw, 672px"
                        />
                    </FadeIn>
                )}

                <div className="mt-12 space-y-10">
                    {project.details?.map((section, index) => (
                        <FadeIn
                            as="section"
                            key={section.title}
                            y={12}
                            delay={0.12 + index * 0.05}
                            duration={0.4}
                        >
                            <h2 className="font-display text-lg font-semibold text-paper sm:text-xl">
                                {section.title}
                            </h2>
                            <p className="mt-2.5 text-base leading-relaxed text-dust">
                                {section.body}
                            </p>
                        </FadeIn>
                    ))}
                </div>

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
