import React from "react";
import { motion } from "motion/react";
import { Text } from "./retroui/Text";

export default function Placeholder(props: {
  itemName: string;
  icon?: React.ReactNode;
}) {
  return (
    <motion.div
      className="flex-1 flex justify-center items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.75 }}
    >
      <Text
        className={`text-xl font-semibold text-main-black py-4 px-2 
        border-b-5 border-r-5 border-main-black/80 bg-main-black/5 hover:bg-main-black/20 ease-out duration-150 select-none`}
      >
        <div className="flex flex-row gap-3 items-center mx-5">
          <div className="font-[Doto] text-xl text-main-black font-bold">
            {"<"} There are no {props.itemName} here yet {">"}
          </div>
          {props.icon}
        </div>
      </Text>
    </motion.div>
  );
}
