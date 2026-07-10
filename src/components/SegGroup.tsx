import { useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import type { CSSProperties, ReactNode } from 'react';
import styles from './SegGroup.module.css';

export interface SegOption<T extends string | number> {
  value: T;
  label: ReactNode;
}

interface SegGroupProps<T extends string | number> {
  options: SegOption<T>[];
  value: T | null;
  onSelect: (value: T) => void;
  className?: string;
  itemClassName?: string;
  /** Inline style for the sliding pill (background / border / radius). */
  indicatorStyle?: CSSProperties;
  /** Style applied to the active item's label (colour). */
  activeStyle?: CSSProperties;
  gap?: number;
}

interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Segmented control whose active pill slides between buttons.
 *
 * The pill is a single element in the group's coordinate space, sized/positioned
 * from the active button's OFFSET box (offsetLeft/Top/Width/Height). Offset
 * metrics are relative to the group and immune to ancestor CSS transforms, so
 * the pill lands correctly even while a parent screen is mid-slide. Buttons stay
 * transparent; the pill sits above the group background but below the label.
 */
export function SegGroup<T extends string | number>({
  options,
  value,
  onSelect,
  className,
  itemClassName,
  indicatorStyle,
  activeStyle,
  gap = 4,
}: SegGroupProps<T>) {
  const itemRefs = useRef<Map<T, HTMLButtonElement>>(new Map());
  const [rect, setRect] = useState<Rect | null>(null);
  const animate = useRef(false);

  useLayoutEffect(() => {
    const el = value != null ? itemRefs.current.get(value) : undefined;
    if (!el) {
      setRect(null);
      animate.current = false;
      return;
    }
    setRect({
      left: el.offsetLeft,
      top: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
    });
  }, [value, options]);

  return (
    <div className={`${styles.group} ${className ?? ''}`} style={{ gap }}>
      {rect && (
        <motion.span
          className={styles.indicator}
          style={indicatorStyle}
          initial={{ left: rect.left, top: rect.top, width: rect.width, height: rect.height }}
          animate={{ left: rect.left, top: rect.top, width: rect.width, height: rect.height }}
          transition={
            animate.current
              ? { type: 'spring', stiffness: 520, damping: 40, mass: 0.85 }
              : { duration: 0 }
          }
          onAnimationComplete={() => {
            animate.current = true;
          }}
        />
      )}
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={String(opt.value)}
            ref={(el) => {
              if (el) itemRefs.current.set(opt.value, el);
              else itemRefs.current.delete(opt.value);
            }}
            onClick={() => {
              animate.current = true;
              onSelect(opt.value);
            }}
            className={`${styles.item} ${itemClassName ?? ''}`}
          >
            <span className={styles.label} style={active ? activeStyle : undefined}>
              {opt.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
