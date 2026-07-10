import type { Variants, Transition } from 'motion/react';

// One source of truth for motion. Screens compose these instead of hand-rolling
// keyframes, so timing stays consistent across the whole app.

export const EASE_OUT: Transition['ease'] = [0.22, 1, 0.36, 1];

// Container that releases its children one after another (rise-in stagger).
export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.05, delayChildren: 0.04 },
  },
  exit: {
    transition: { staggerChildren: 0.02, staggerDirection: -1 },
  },
};

// A single row/card rising from below.
export const riseItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 420, damping: 34, mass: 0.9 },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.16, ease: EASE_OUT },
  },
};

// Directional slide for tab changes. dir = +1 enters from the right (moving to a
// tab further right), dir = -1 enters from the left. Exit leaves the opposite way.
export const slideVariants: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 36 : -36 }),
  center: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 380, damping: 36, mass: 0.9 },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? -36 : 36,
    transition: { duration: 0.2, ease: EASE_OUT },
  }),
};
