import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";

interface Props {
  show: boolean;
  children: ReactNode;
  exitDelay?: number;
}

export default function ExitAnimationWrapper({
  show,
  children,
  exitDelay = 0,
}: Props) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          transition={{
            duration: 0.3,
            delay: exitDelay,
            type: "tween",
            ease: "backIn",
          }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
