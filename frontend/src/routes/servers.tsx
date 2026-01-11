import { Button } from "@/components/retroui/Button";
import { Text } from "@/components/retroui/Text";
import ServerPreview from "@/components/servers/serverPreview";
import Header from "@/components/structural/Header";
import HeaderSpacer from "@/components/structural/HeaderSpacer";
import { createFileRoute } from "@tanstack/react-router";
import { FaPlus } from "react-icons/fa6";
import { motion } from "motion/react";
import AnimatedList from "@/components/structural/AnimatedList";

export const Route = createFileRoute("/servers")({
  component: RouteComponent,
});

function RouteComponent() {
  const servers = [
    <ServerPreview
      game="Minecraft"
      version="v1.23.5"
      players={{ current: 2, max: 10 }}
      enabled
    />,
    <ServerPreview
      game="Factorio"
      version="v2.0.72"
      enabled={true}
      players={{ current: 0, max: 15 }}
    />,
    <ServerPreview game="Terraria" version="v1.3.21" enabled={false} />,
    <ServerPreview game="Factorio" version="v2.0.71" enabled={false} />,
    <ServerPreview game="Minecraft" version="v1.17.0" enabled={false} />,
  ];

  return (
    <div className="w-screen min-h-screen bg-main-white">
      <Header />
      <HeaderSpacer />

      <div className="flex justify-center">
        <div className="w-[40vw]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75 }}
          >
            <div className="w-full mt-5 mb-5 pl-5 flex justify-between items-center">
              <Text
                as="h5"
                className="uppercase text-transparent bg-clip-text bg-linear-to-r from-teal-500 to-emerald-500"
              >
                Your game servers
              </Text>
              <Button className="mr-1">
                <FaPlus className="mr-3 text-lg stroke-5" /> Host game
              </Button>
            </div>

            <hr className="h-[3px] bg-main-black mb-5" />
          </motion.div>

          <div className="mt-12 space-y-4">
            <AnimatedList list={servers} />
          </div>
        </div>
      </div>
    </div>
  );
}
