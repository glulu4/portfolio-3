import type {Transition, Variants} from "framer-motion";

/**
 * Shared motion tokens so every animation on the site uses the same
 * easing curve and timing scale instead of ad-hoc durations.
 */

/** Gentle ease-out curve — fast start, soft landing. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Symmetric curve used when something enters and leaves. */
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

export const DURATION = {
    fast: 0.25,
    base: 0.45,
    slow: 0.7,
} as const;

/** Stagger delay between siblings in a list. */
export const STAGGER = 0.07;

export const fadeUpTransition: Transition = {
    duration: DURATION.base,
    ease: EASE_OUT,
};

/** Fades in while sliding up a few pixels. */
export const fadeUp: Variants = {
    hidden: {opacity: 0, y: 16},
    visible: {opacity: 1, y: 0, transition: fadeUpTransition},
    exit: {opacity: 0, y: -12, transition: {duration: DURATION.fast, ease: EASE_IN_OUT}},
};

/** Parent wrapper that staggers its `fadeUp` children. */
export const staggerContainer: Variants = {
    hidden: {opacity: 0},
    visible: {
        opacity: 1,
        transition: {staggerChildren: STAGGER, delayChildren: 0.1},
    },
    exit: {
        opacity: 0,
        transition: {duration: DURATION.fast, ease: EASE_IN_OUT},
    },
};
