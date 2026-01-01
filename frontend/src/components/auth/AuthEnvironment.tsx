import { type ReactNode } from "react";
import RectBg from "../animation/RectBg";
import { motion, type AnimationScope } from "motion/react";

interface EnvProps {
  children: ReactNode;
  transitionActive: boolean;
  blockScope: AnimationScope<any>;
}

export default function AuthEnvironment({
  children,
  transitionActive,
  blockScope,
}: EnvProps) {
  return (
    <div className="w-screen h-screen">
      <RectBg active={transitionActive} />

      <motion.div
        ref={blockScope}
        className="absolute top-[-50vh] left-[50vw] -translate-50"
        animate={{ top: "50vh" }}
        transition={{ type: "spring", bounce: 0.4, duration: 1.1 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
