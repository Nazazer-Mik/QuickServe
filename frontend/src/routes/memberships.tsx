import { Text } from "@/components/retroui/Text";
import { motion } from "motion/react";
import Header from "@/components/structural/Header";
import HeaderSpacer from "@/components/structural/HeaderSpacer";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/memberships")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="w-screen min-h-screen flex flex-col">
      <Header />
      <HeaderSpacer />

      <motion.div
        className="flex-1 flex justify-center items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.75 }}
      >
        <Text className="text-xl font-semibold text-main-black py-4 px-2 border-b-5 border-r-5 border-main-black/80 bg-main-black/5 hover:bg-main-black/20 ease-out duration-150 select-none">
          There is no charge for using this service so far! Enjoy... 😉
        </Text>
      </motion.div>

      <div className="absolute inset-0 bg-main-white -z-10"></div>
    </div>
  );
}
