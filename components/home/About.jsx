'use client'

import { motion, useReducedMotion } from 'framer-motion';

const focuses = [
    'End-to-end product — mobile and web that ship',
    'Applied ML & vision — research that becomes systems',
    'Real-time control — robotics under match pressure',
];

export default function About() {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section
            id="about"
            className="w-full scroll-mt-6 border-t border-rule px-6 py-16 sm:px-10 sm:py-20 lg:px-16"
        >
            <div className="mx-auto max-w-4xl">
                <motion.header
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.45 }}
                >
                    <h2 className="font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
                        About
                    </h2>
                </motion.header>

                <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-14"
                >
                    <div className="space-y-5">
                        <p className="text-base leading-relaxed text-paper/75 sm:text-lg">
                            I&apos;m a full-stack engineer who likes building systems end to end—from
                            athlete-facing mobile apps and LLM pipelines to monocular vision research
                            and competition robotics. I care about work that is both technically deep
                            and actually shipped.
                        </p>
                        <p className="text-base leading-relaxed text-dust sm:text-[15px]">
                            Currently open to full-stack, mobile, and applied AI roles. Comfortable
                            owning a feature from product surface through API, data, and deploy.
                        </p>
                    </div>

                    <div className="space-y-8">
                        <ul className="space-y-2.5">
                            {focuses.map((item) => (
                                <li
                                    key={item}
                                    className="text-sm leading-relaxed text-paper/70 sm:text-[15px]"
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <dl className="space-y-3 border-t border-rule pt-6 text-sm">
                            <div className="flex flex-wrap gap-x-3 gap-y-1">
                                <dt className="text-dust">Education</dt>
                                <dd className="text-paper/80">
                                    B.S. Computer Science · University Name · 2025
                                </dd>
                            </div>
                            <div className="flex flex-wrap gap-x-3 gap-y-1">
                                <dt className="text-dust">Location</dt>
                                <dd className="text-paper/80">Bay Area · open to remote</dd>
                            </div>
                            <div className="flex flex-wrap gap-x-3 gap-y-1">
                                <dt className="text-dust">Contact</dt>
                                <dd>
                                    <a
                                        href="mailto:hello@example.com"
                                        className="text-paper/80 underline-offset-4 transition-colors hover:text-tungsten hover:underline"
                                    >
                                        hello@example.com
                                    </a>
                                </dd>
                            </div>
                        </dl>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
