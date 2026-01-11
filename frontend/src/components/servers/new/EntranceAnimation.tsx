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
      transition={{ duration: 0.75, delay: props.delay }}
      className="flex justify-center items-center relative"
    >
      {props.children}
    </motion.div>
  );
}
