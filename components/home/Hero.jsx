'use client'

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

export default function Hero() {
    const [text, setText] = useState('');
    const [typed, setTyped] = useState(false);
    const prefersReducedMotion = useReducedMotion();
    const fullText = 'Full Stack Software Engineer';

    useEffect(() => {
        if (prefersReducedMotion) {
            setText(fullText);
            setTyped(true);
            return;
        }

        let index = 0;
        const intervalId = setInterval(() => {
            index++;
            setText(fullText.slice(0, index));
            if (index >= fullText.length) {
                clearInterval(intervalId);
                setTyped(true);
            }
        }, 48);

        return () => clearInterval(intervalId);
    }, [prefersReducedMotion]);

    return (
        <section className="relative flex min-h-[100svh] w-full flex-col justify-center px-6 pb-24 pt-16 sm:px-10 lg:px-16">
            <div className="mx-auto grid w-full max-w-4xl items-center gap-10 sm:gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
                <div className="order-2 min-w-0 lg:order-1">
                    <motion.p
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-sm text-dust sm:text-base"
                    >
                        Hi, I&apos;m
                    </motion.p>

                    <motion.h1
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-2 font-display text-[clamp(2.75rem,10vw,5.75rem)] font-bold leading-[0.95] tracking-tight text-paper"
                    >
                        Kaicheng
                    </motion.h1>

                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.45, delay: 0.25 }}
                        className="mt-6 flex min-h-[1.75rem] items-center sm:min-h-[2rem]"
                    >
                        <p className="text-lg text-paper/80 sm:text-xl md:text-2xl">
                            {text}
                            <motion.span
                                aria-hidden
                                className="ml-0.5 inline-block w-px bg-tungsten align-middle"
                                style={{ height: '0.9em' }}
                                animate={
                                    prefersReducedMotion
                                        ? { opacity: 1 }
                                        : { opacity: typed ? [1, 0, 1] : 1 }
                                }
                                transition={
                                    typed
                                        ? { duration: 0.9, repeat: Infinity, ease: 'easeInOut' }
                                        : { duration: 0.1 }
                                }
                            />
                        </p>
                    </motion.div>

                    <motion.p
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="mt-6 max-w-lg text-base leading-relaxed text-dust sm:text-lg"
                    >
                        I build end-to-end systems—from athlete mobile apps to monocular vision
                        research.
                    </motion.p>

                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: 0.55 }}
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
                            href="#projects"
                            className="underline-offset-4 transition-colors hover:text-paper hover:underline"
                        >
                            Projects
                        </a>
                        <span className="text-rule" aria-hidden>
                            ·
                        </span>
                        <a
                            href="mailto:hello@example.com"
                            className="underline-offset-4 transition-colors hover:text-paper hover:underline"
                        >
                            Contact
                        </a>
                    </motion.div>
                </div>

                <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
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
                </motion.div>
            </div>

            <motion.a
                href="#about"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.45 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-dust transition-colors hover:text-paper"
                aria-label="Scroll to about"
            >
                <motion.span
                    animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="block h-7 w-px bg-dust/60"
                />
            </motion.a>
        </section>
    );
}
