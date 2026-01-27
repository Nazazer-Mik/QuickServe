import { Text } from "@/components/retroui/Text";
import { Textarea } from "@/components/retroui/Textarea";
import ActionPanel from "@/components/servers/id/ActionPanel";
import GameTitle from "@/components/servers/id/GameTitle";
import PlayerCounter from "@/components/servers/id/PlayerCounter";
import StatsCard from "@/components/servers/id/StatsCard";
import Header from "@/components/structural/Header";
import HeaderSpacer from "@/components/structural/HeaderSpacer";
import $api from "@/http/axios-client";
import type { SessionDataWithTimes } from "@/interfaces/servers.interface";
import { ServerTime } from "@/services/server-time.service";
import useHistoryStore from "@/store/historyStore";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import type { ReactNode } from "react";

async function getGeneralInfo(
  sessionId: string,
): Promise<SessionDataWithTimes> {
  const { data } = await $api.get(`/sessions/static/${sessionId}`);
  return data;
}

export const Route = createFileRoute("/servers/$sessionId")({
  loader: ({ params }) => getGeneralInfo(params.sessionId),
  component: RouteComponent,
});

const INITIAL_DELAY = 0.3;
const DELAY_STEP = 0.15;

function Animate({
  children,
  delay,
  animate,
  optionalStyles,
}: {
  children: ReactNode;
  delay: number;
  animate: boolean;
  optionalStyles?: string;
}) {
  return (
    <motion.div
      initial={{ scale: animate ? 0.3 : 1, opacity: animate ? 0 : 1 }}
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
  const generalInfo = Route.useLoaderData();

  // Animations
  const { previous: prevPage } = useHistoryStore();
  const shouldAnimate = prevPage === "/servers";

  return (
    <motion.div
      className="w-full min-h-screen overflow-x-hidden"
      initial={{ backgroundColor: shouldAnimate ? "#f5f5f5" : "#989898" }}
      animate={{ backgroundColor: "#989898" }}
      transition={{ duration: 1 }}
    >
      <Header />
      <HeaderSpacer />
      <div className="w-full flex justify-center items-center mt-15">
        <div className="flex flex-row justify-center gap-10 w-[60vw]">
          <div className="w-full">
            <Animate delay={INITIAL_DELAY} animate={shouldAnimate}>
              <GameTitle
                title={generalInfo.title}
                game={generalInfo.game}
                version={generalInfo.version}
                status="online"
              />
            </Animate>

            <div className="flex flex-row justify-between items-stretch gap-5">
              <Animate
                delay={INITIAL_DELAY + DELAY_STEP}
                animate={shouldAnimate}
              >
                <ActionPanel />
              </Animate>
              <Animate
                delay={INITIAL_DELAY + 2 * DELAY_STEP}
                optionalStyles="w-full"
                animate={shouldAnimate}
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
                  animate={shouldAnimate}
                >
                  <StatsCard description="uptime" color="bg-main-red">
                    <Text
                      as={"h3"}
                      className="p-6 text-center font-[Black_Ops_One] text-4xl text-nowrap"
                    >
                      {ServerTime.convertUptimeToBig(generalInfo.uptime)}
                    </Text>
                  </StatsCard>
                </Animate>

                <Animate
                  delay={INITIAL_DELAY + 4 * DELAY_STEP}
                  optionalStyles="w-full"
                  animate={shouldAnimate}
                >
                  <StatsCard description="created" color="bg-main-yellow">
                    <Text as={"h3"} className="p-4 py-8 text-center text-3xl">
                      {ServerTime.convertDateToShort(
                        new Date(generalInfo.created_time),
                      )}
                    </Text>
                  </StatsCard>
                </Animate>
              </div>
            </div>
          </div>
          <Animate
            delay={INITIAL_DELAY + 5 * DELAY_STEP}
            optionalStyles="relative"
            animate={shouldAnimate}
          >
            <PlayerCounter players={3} maxPlayers={10} active={true} />
          </Animate>
        </div>
      </div>
    </motion.div>
  );
}
