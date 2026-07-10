import { motion } from 'motion/react';
import type { HTMLMotionProps } from 'motion/react';
import { riseItem, staggerContainer } from './variants';

// Thin primitives so screens read cleanly and never import motion directly.

type DivProps = HTMLMotionProps<'div'>;

/**
 * Stagger container: mounts in `hidden`, animates to `show`, releasing children
 * (any <Rise> inside) in sequence. Wrap a group of rows/cards.
 */
export function Stagger({ children, ...rest }: DivProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      exit="exit"
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** A single item that rises in. Must live under a <Stagger>. */
export function Rise({ children, ...rest }: DivProps) {
  return (
    <motion.div variants={riseItem} {...rest}>
      {children}
    </motion.div>
  );
}
