import { Text } from "@/components/retroui/Text";
import { Textarea } from "@/components/retroui/Textarea";
import ActionPanel from "@/components/servers/id/ActionPanel";
import GameTitle from "@/components/servers/id/GameTitle";
import PlayerCounter from "@/components/servers/id/PlayerCounter";
import StatsCard from "@/components/servers/id/StatsCard";
import Header from "@/components/structural/Header";
import HeaderSpacer from "@/components/structural/HeaderSpacer";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import type { ReactNode } from "react";

export const Route = createFileRoute("/servers/$sessionId")({
  component: RouteComponent,
});

const INITIAL_DELAY = 0.5;
const DELAY_STEP = 0.15;

function Animate({
  children,
  delay,
  optionalStyles,
}: {
  children: ReactNode;
  delay: number;
  optionalStyles?: string;
}) {
  return (
    <motion.div
      initial={{ scale: 0.3, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", duration: 0.8, bounce: 0.3, delay }}
      className={optionalStyles}
    >
      {children}
    </motion.div>
  );
}

function RouteComponent() {
  const { sessionId } = Route.useParams();

  return (
    <motion.div
      className="w-full min-h-screen overflow-x-hidden"
      initial={{ backgroundColor: "#f5f5f5" }}
      animate={{ backgroundColor: "#989898" }}
      transition={{ duration: 1 }}
    >
      <Header />
      <HeaderSpacer />
      <div className="w-full flex justify-center items-center mt-15">
        <div className="flex flex-row justify-center gap-10 w-[60vw]">
          <div className="w-full">
            <Animate delay={INITIAL_DELAY}>
              <GameTitle
                title="University Team"
                game="Minecraft"
                version="1.21.2"
                status="crashed"
              />
            </Animate>

            <div className="flex flex-row justify-between items-stretch gap-5">
              <Animate delay={INITIAL_DELAY + DELAY_STEP}>
                <ActionPanel />
              </Animate>
              <Animate
                delay={INITIAL_DELAY + 2 * DELAY_STEP}
                optionalStyles="w-full"
              >
                <Textarea
                  className={`bg-main-black border-main-white border-4 text-main-yellow font-[Source_Code_Pro] 
                    resize-none text-sm shadow-[5px_5px_1px_rgba(0_0_0_/_1)] w-full h-full`}
                  value={"$> console.log('text'); \n$> text"}
                  disabled
                />
              </Animate>
              <div className="flex flex-col justify-between items-center">
                <Animate
                  delay={INITIAL_DELAY + 3 * DELAY_STEP}
                  optionalStyles="w-full"
                >
                  <StatsCard description="uptime" color="bg-main-red">
                    <Text
                      as={"h3"}
                      className="p-6 text-center font-[Black_Ops_One] text-4xl text-nowrap"
                    >
                      01 D <br />
                      19 H <br />
                      31 M
                    </Text>
                  </StatsCard>
                </Animate>

                <Animate
                  delay={INITIAL_DELAY + 4 * DELAY_STEP}
                  optionalStyles="w-full"
                >
                  <StatsCard description="created" color="bg-main-yellow">
                    <Text as={"h3"} className="p-4 py-8 text-center text-3xl">
                      18 Sep 2026
                    </Text>
                  </StatsCard>
                </Animate>
              </div>
            </div>
          </div>
          <Animate
            delay={INITIAL_DELAY + 5 * DELAY_STEP}
            optionalStyles="relative"
          >
            <PlayerCounter players={3} maxPlayers={10} />
          </Animate>
        </div>
      </div>
    </motion.div>
  );
}
