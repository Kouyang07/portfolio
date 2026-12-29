'use client'

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import FadeIn from '@/components/motion/FadeIn';
import TypewriterRole from '@/components/home/TypewriterRole';

export default function Hero() {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section className="relative flex min-h-[100svh] w-full flex-col justify-center px-6 pb-24 pt-16 sm:px-10 lg:px-16">
            <div className="mx-auto grid w-full max-w-4xl items-center gap-10 sm:gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
                <div className="order-2 min-w-0 lg:order-1">
                    <FadeIn as="p" y={10} duration={0.5} className="text-sm text-dust sm:text-base">
                        Hi, I&apos;m
                    </FadeIn>

                    <FadeIn
                        as="h1"
                        y={20}
                        delay={0.05}
                        duration={0.7}
                        className="mt-2 font-display text-[clamp(2.75rem,10vw,5.75rem)] font-bold leading-[0.95] tracking-tight text-paper"
                    >
                        Kaicheng
                    </FadeIn>

                    <FadeIn y={0} delay={0.25} duration={0.45} className="mt-6 min-h-[1.75rem] sm:min-h-[2rem]">
                        <TypewriterRole />
                    </FadeIn>

                    <FadeIn
                        as="p"
                        y={12}
                        delay={0.4}
                        duration={0.5}
                        className="mt-6 max-w-lg text-base leading-relaxed text-dust sm:text-lg"
                    >
                        I like to dabble in everything—from robotics to monocular vision research.
                    </FadeIn>

                    <FadeIn
                        y={10}
                        delay={0.55}
                        duration={0.45}
                        className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-dust"
                    >
                        <a
                            href="#about"
                            className="underline-offset-4 transition-colors hover:text-paper hover:underline"
                        >
                            About
                        </a>
                        <span className="text-rule" aria-hidden>
                            ·
                        </span>
                        <a
                            href="#experience"
                            className="underline-offset-4 transition-colors hover:text-paper hover:underline"
                        >
                            Experience
                        </a>
                        <span className="text-rule" aria-hidden>
                            ·
                        </span>
                        <a
                            href="#projects"
                            className="underline-offset-4 transition-colors hover:text-paper hover:underline"
                        >
                            Projects
                        </a>
                        <span className="text-rule" aria-hidden>
                            ·
                        </span>
                        <a
                            href="mailto:kaicheng@kouyang.dev"
                            className="underline-offset-4 transition-colors hover:text-paper hover:underline"
                        >
                            Contact
                        </a>
                    </FadeIn>
                </div>

                <FadeIn
                    y={20}
                    delay={0.15}
                    duration={0.7}
                    className="relative order-1 mx-auto w-full max-w-[240px] sm:max-w-[280px] lg:order-2 lg:mx-0 lg:max-w-none"
                >
                    <div className="relative aspect-[4/5] overflow-hidden bg-plate ring-1 ring-rule">
                        <Image
                            src="/portrait.jpg"
                            alt="Kaicheng Ouyang"
                            fill
                            priority
                            sizes="(max-width: 1024px) 280px, 380px"
                            className="object-cover object-center"
                        />
                    </div>
                </FadeIn>
            </div>

            <FadeIn
                as="a"
                y={0}
                delay={0.9}
                duration={0.45}
                href="#about"
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-dust transition-colors hover:text-paper"
                aria-label="Scroll to about"
            >
                <motion.span
                    animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="block h-7 w-px bg-dust/60"
                />
            </FadeIn>
        </section>
    );
}
