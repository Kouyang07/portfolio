'use client'

import FadeIn from '@/components/motion/FadeIn';
import { experience, skills } from '@/data/resumeData';

function ExperienceEntry({ entry, index }) {
    return (
        <FadeIn
            as="article"
            when="view"
            y={20}
            delay={Math.min(index * 0.04, 0.12)}
            duration={0.5}
            viewport={{ once: true, amount: 0.2 }}
            className="border-t border-rule py-8 sm:py-10"
        >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-xl font-semibold tracking-tight text-paper sm:text-2xl">
                    {entry.role}
                </h3>
                <p className="text-sm text-dust">
                    <time>{entry.date}</time>
                </p>
            </div>
            <p className="mt-1.5 text-sm text-dust sm:text-[15px]">{entry.org}</p>

            <ul className="mt-5 space-y-2.5">
                {entry.points.map((point) => (
                    <li key={point} className="text-sm leading-relaxed text-paper/70 sm:text-base">
                        {point}
                    </li>
                ))}
            </ul>

            {entry.awards && (
                <p className="mt-5 text-sm leading-relaxed text-dust">
                    <span className="text-paper/80">Awards</span>
                    <span className="mx-2 text-rule">·</span>
                    {entry.awards.join('  ·  ')}
                </p>
            )}
        </FadeIn>
    );
}

export default function Experience() {
    return (
        <section
            id="experience"
            className="w-full scroll-mt-6 border-t border-rule px-6 pb-16 pt-16 sm:px-10 sm:pt-20 lg:px-16"
        >
            <div className="mx-auto max-w-4xl">
                <FadeIn
                    as="header"
                    when="view"
                    y={14}
                    viewport={{ once: true, amount: 0.5 }}
                    className="mb-2"
                >
                    <h2 className="font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
                        Experience
                    </h2>
                </FadeIn>

                <div>
                    {experience.map((entry, index) => (
                        <ExperienceEntry key={entry.org} entry={entry} index={index} />
                    ))}
                </div>

                <FadeIn
                    when="view"
                    y={18}
                    duration={0.5}
                    viewport={{ once: true, amount: 0.2 }}
                    className="border-t border-rule pt-8 sm:pt-10"
                >
                    <h3 className="font-display text-xl font-semibold tracking-tight text-paper sm:text-2xl">
                        Skills
                    </h3>
                    <dl className="mt-6 space-y-3 text-sm sm:text-[15px]">
                        {skills.map((group) => (
                            <div
                                key={group.label}
                                className="grid gap-x-6 gap-y-1 sm:grid-cols-[10rem_minmax(0,1fr)]"
                            >
                                <dt className="text-dust">{group.label}</dt>
                                <dd className="leading-relaxed text-paper/75">
                                    {group.items.join('  ·  ')}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </FadeIn>
            </div>
        </section>
    );
}
