import type { PointerEvent, ReactNode } from 'react';
import { m, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

interface TiltProps {
  children: ReactNode;
  className?: string;
  max?: number;
}

const SPRING = { stiffness: 150, damping: 18 };

export default function Tilt({ children, className, max = 6 }: TiltProps) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), SPRING);
  const rotateY = useSpring(useMotionValue(0), SPRING);

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(x * max * 2);
    rotateX.set(-y * max * 2);
  };

  const onPointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <m.div
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </m.div>
  );
}
