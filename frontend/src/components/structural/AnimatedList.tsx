import { motion } from "motion/react";

interface AnimatedListProps {
  list: any[];
}

export default function AnimatedList({ list }: AnimatedListProps) {
  return list.map((item, i) => (
    <motion.div
      initial={{ opacity: 0, translateY: "-20px" }} // -15px
      animate={{ opacity: 1, translateY: 0 }}
      transition={{
        type: "tween",
        duration: 0.25, //0.8
        delay: 0.3 + i * 0.15 - i * 0.05,
      }}
    >
      {item}
    </motion.div>
  ));
}
