import type { ReactNode } from "react";
import { motion } from "motion/react";

interface AnimateProps {
  children: ReactNode;
  delay: number;
  optionalStyles?: string;
  maxDelay: number;
  shouldAnimate: boolean;
  showBlocks: boolean;
}

export default function Animate(props: AnimateProps) {
  const {
    children,
    delay,
    optionalStyles,
    maxDelay,
    shouldAnimate,
    showBlocks,
  } = props;
  const invertedDelay = maxDelay - delay;

  return (
    <motion.div
      initial={{
        scale: shouldAnimate ? 0.3 : 1,
        opacity: shouldAnimate ? 0 : 1,
      }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{
        scale: 0.3,
        opacity: 0,
        transition: {
          type: "tween",
          ease: "backIn",
          duration: 0.6,
        },
      }}
      transition={{
        type: "spring",
        duration: 0.8,
        bounce: 0.3,
        delay: showBlocks ? delay : invertedDelay,
      }}
      className={optionalStyles}
    >
      {children}
    </motion.div>
  );
}
