import type { HomeActivity } from "@/interfaces/activity.interface";
import { AnimatePresence, motion } from "motion/react";

export default function ActivityLine({
  details,
  opacity,
  visible,
}: {
  details: HomeActivity;
  opacity: number;
  visible: boolean;
}) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="grid grid-cols-[50px_20px_1fr] items-center gap-2 text-lg text-main-black"
          style={{ opacity }}
          transition={{
            duration: 0.3,
          }}
          animate={{ opacity }}
          exit={{ opacity: 0, translateY: "-50px", height: 0 }}
        >
          <div>{details.time}</div>
          <div className="text-center">{details.sign}</div>
          <div className="w-[98%] whitespace-nowrap text-nowrap overflow-hidden text-ellipsis">
            {details.info}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
