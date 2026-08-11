'use client'

import { motion, useReducedMotion } from 'framer-motion';

export const easeOut = [0.22, 1, 0.36, 1];

const motionTags = {
    div: motion.div,
    section: motion.section,
    article: motion.article,
    header: motion.header,
    p: motion.p,
    h1: motion.h1,
    h2: motion.h2,
    span: motion.span,
    a: motion.a,
};

/**
 * Shared entrance animation. Honors prefers-reduced-motion.
 * @param {'mount' | 'view'} when — animate on mount or when scrolled into view
 */
export default function FadeIn({
    as = 'div',
    children,
    className,
    y = 16,
    delay = 0,
    duration = 0.45,
    when = 'mount',
    viewport = { once: true, amount: 0.25 },
    ...rest
}) {
    const prefersReducedMotion = useReducedMotion();
    const Component = motionTags[as] ?? motion.div;

    if (prefersReducedMotion) {
        return (
            <Component className={className} initial={false} {...rest}>
                {children}
            </Component>
        );
    }

    const motionProps =
        when === 'view'
            ? {
                  initial: { opacity: 0, y },
                  whileInView: { opacity: 1, y: 0 },
                  viewport,
              }
            : {
                  initial: { opacity: 0, y },
                  animate: { opacity: 1, y: 0 },
              };

    return (
        <Component
            className={className}
            transition={{ duration, delay, ease: easeOut }}
            {...motionProps}
            {...rest}
        >
            {children}
        </Component>
    );
}
