import type {ReactNode} from 'react';
import {motion} from 'motion/react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({children, delay = 0, className}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{opacity: 0, y: 32}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, margin: '0px 0px -80px 0px'}}
      transition={{duration: 0.6, delay, ease: 'easeOut'}}
    >
      {children}
    </motion.div>
  );
}
