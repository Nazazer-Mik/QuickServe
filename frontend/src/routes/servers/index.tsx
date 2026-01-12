import { Button } from "@/components/retroui/Button";
import { Text } from "@/components/retroui/Text";
import ServerPreview from "@/components/servers/serverPreview";
import Header from "@/components/structural/Header";
import HeaderSpacer from "@/components/structural/HeaderSpacer";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { FaPlus } from "react-icons/fa6";
import { motion } from "motion/react";
import AnimatedList from "@/components/structural/AnimatedList";
import React from "react";
import ExitAnimationWrapper from "@/components/servers/ExitAnimationWrapper";
import useHistoryStore from "@/store/historyStore";

export const Route = createFileRoute("/servers/")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate({ from: "/servers" });
  const [pageVisible, setPageVisible] = React.useState(true);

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

  const hostNewServer = () => {
    setPageVisible(false);

    setTimeout(() => {
      navigate({ to: "/servers/new" });
    }, 1000);
  };

  return (
    <div
      className={`w-screen min-h-screen overflow-hidden bg-linear-to-br bg-size-[300%] ${pageVisible ? "from-main-white to-main-white" : "from-cyan-500 to-green-500"} transition-colors duration-600 ease-out delay-500`}
    >
      <ExitAnimationWrapper show={pageVisible} exitDelay={0.3}>
        <Header />
        <HeaderSpacer />
      </ExitAnimationWrapper>

      <div className="flex justify-center">
        <div className="w-[40vw]">
          <ExitAnimationWrapper show={pageVisible} exitDelay={0.2}>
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

                <Button className="mr-1" onClick={hostNewServer}>
                  <FaPlus className="mr-3 text-lg stroke-5" /> Host game
                </Button>
              </div>

              <hr className="h-[3px] bg-main-black mb-5" />
            </motion.div>
          </ExitAnimationWrapper>

          <ExitAnimationWrapper show={pageVisible} exitDelay={0.1}>
            <div className="mt-12 space-y-4">
              <AnimatedList list={servers} />
            </div>
          </ExitAnimationWrapper>
        </div>
      </div>
    </div>
  );
}
