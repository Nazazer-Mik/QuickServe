import { motion } from "motion/react";
import { RiArrowLeftLine } from "react-icons/ri";

export default function BackButton(props: { onClick: () => void }) {
  return (
    <motion.div
      onClick={props.onClick}
      className="absolute top-[50%] -left-15 translate-y-[-50%] cursor-pointer"
    >
      <RiArrowLeftLine className="relative w-10 h-10 stroke-[1] text-main-white hover:text-main-yellow ease-out duration-200 z-2" />
      <RiArrowLeftLine className="absolute w-10 h-10 stroke-[1] text-main-black translate-y-[-93%] translate-x-[7%] z-1" />
    </motion.div>
  );
}
