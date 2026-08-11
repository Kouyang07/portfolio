'use client'

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function TypewriterRole({
    text = 'Full Stack Software Engineer',
    className = 'text-lg text-paper/80 sm:text-xl md:text-2xl',
}) {
    const prefersReducedMotion = useReducedMotion();
    const [displayed, setDisplayed] = useState('');
    const [done, setDone] = useState(false);

    useEffect(() => {
        if (prefersReducedMotion) {
            setDisplayed(text);
            setDone(true);
            return;
        }

        setDisplayed('');
        setDone(false);
        let index = 0;
        const intervalId = setInterval(() => {
            index += 1;
            setDisplayed(text.slice(0, index));
            if (index >= text.length) {
                clearInterval(intervalId);
                setDone(true);
            }
        }, 48);

        return () => clearInterval(intervalId);
    }, [text, prefersReducedMotion]);

    return (
        <p className={className}>
            {displayed}
            <motion.span
                aria-hidden
                className="ml-0.5 inline-block w-px bg-tungsten align-middle"
                style={{ height: '0.9em' }}
                animate={
                    prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: done ? [1, 0, 1] : 1 }
                }
                transition={
                    done
                        ? { duration: 0.9, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: 0.1 }
                }
            />
        </p>
    );
}
