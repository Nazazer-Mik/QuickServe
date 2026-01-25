import { motion } from "motion/react";

interface AnimatedListProps {
  list: any[];
  ids: number[];
}

export default function AnimatedList({ list, ids }: AnimatedListProps) {
  return list.map((item, i) => (
    <motion.div
      key={ids[i]}
      initial={{ opacity: 0, translateY: "-20px" }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{
        type: "tween",
        duration: 0.3,
        delay: 0.3 + i * 0.15 - i * 0.05,
      }}
    >
      {item}
    </motion.div>
  ));
}
