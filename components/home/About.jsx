'use client'

import FadeIn from '@/components/motion/FadeIn';

const focuses = [
    'Computer vision — 3D reconstruction from broadcast & phone video',
    'Robotics — vision, autonomy & trajectory optimization',
    'Product — shipped mobile & web apps',
];

export default function About() {
    return (
        <section
            id="about"
            className="w-full scroll-mt-6 border-t border-rule px-6 py-16 sm:px-10 sm:py-20 lg:px-16"
        >
            <div className="mx-auto max-w-4xl">
                <FadeIn
                    as="header"
                    when="view"
                    y={14}
                    viewport={{ once: true, amount: 0.4 }}
                >
                    <h2 className="font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
                        About
                    </h2>
                </FadeIn>

                <FadeIn
                    when="view"
                    y={18}
                    delay={0.05}
                    duration={0.5}
                    viewport={{ once: true, amount: 0.25 }}
                    className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-14"
                >
                    <div className="space-y-5">
                        <p className="text-base leading-relaxed text-paper/75 sm:text-lg">
                            I&apos;m a computer science student at the University of Michigan who likes
                            building systems end to end. I&apos;m building Mintonix, which turns badminton
                            video into 3D replays and shot analytics, I led programming for my FRC and
                            FTC robotics teams for four years, and I join Stryker&apos;s autonomy team in
                            U-M&apos;s Multidisciplinary Design Program in January 2027.
                        </p>
                        <p className="text-base leading-relaxed text-dust sm:text-[15px]">
                            Looking for summer 2027 internships in software engineering, ML / computer
                            vision, and robotics.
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
                                    B.S.E. Computer Science · University of Michigan · May 2030
                                </dd>
                            </div>
                            <div className="flex flex-wrap gap-x-3 gap-y-1">
                                <dt className="text-dust">Location</dt>
                                <dd className="text-paper/80">Ann Arbor, MI</dd>
                            </div>
                            <div className="flex flex-wrap gap-x-3 gap-y-1">
                                <dt className="text-dust">Contact</dt>
                                <dd>
                                    <a
                                        href="mailto:kaicheng@kouyang.dev"
                                        className="text-paper/80 underline-offset-4 transition-colors hover:text-tungsten hover:underline"
                                    >
                                        kaicheng@kouyang.dev
                                    </a>
                                </dd>
                            </div>
                        </dl>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
