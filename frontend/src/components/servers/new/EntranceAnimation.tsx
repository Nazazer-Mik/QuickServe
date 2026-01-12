import { motion } from "motion/react";
import type { ReactNode } from "react";

export function EntranceAnimation(props: {
  delay: number;
  children: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, translateY: "20px" }}
      animate={{ opacity: 1, translateY: 0 }}
      exit={{ opacity: 0, translateY: "-20px", transitionDuration: 0.5 }}
      transition={{ duration: 0.5, delay: props.delay }}
      className="flex justify-center items-center relative mb-15"
    >
      {props.children}
    </motion.div>
  );
}
