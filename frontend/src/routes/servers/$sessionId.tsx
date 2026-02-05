import { Text } from "@/components/retroui/Text";
import { Textarea } from "@/components/retroui/Textarea";
import ActionPanel from "@/components/servers/id/ActionPanel";
import Animate from "@/components/servers/id/AnimateBlocks";
import GameTitle from "@/components/servers/id/GameTitle";
import PlayerCounter from "@/components/servers/id/PlayerCounter";
import StatsCard from "@/components/servers/id/StatsCard";
import Header from "@/components/structural/Header";
import HeaderSpacer from "@/components/structural/HeaderSpacer";
import $api from "@/http/axios-client";
import type {
  SessionDataWithTimes,
  SessionStatus,
} from "@/interfaces/servers.interface";
import type { SessionLog } from "@/interfaces/session-logs.interface";
import { ServerTime } from "@/services/server-time.service";
import useHistoryStore from "@/store/historyStore";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import React from "react";

interface UpdatableStats {
  players: number;
  status: SessionStatus;
  saved: boolean;
  logs: SessionLog[];
}

async function getGeneralInfo(
  sessionId: string,
): Promise<SessionDataWithTimes & UpdatableStats> {
  const { data } = await $api.get(`/sessions/static/${sessionId}`);
  return data;
}

function formatLogs(logs: SessionLog[]) {
  return logs.length ? logs.map((l) => "$> " + l.message).join("\n") : "$> ";
}

export const Route = createFileRoute("/servers/$sessionId")({
  loader: ({ params }) => getGeneralInfo(params.sessionId),
  component: RouteComponent,
});

const INITIAL_DELAY = 0.3;
const DELAY_STEP = 0.15;
const MAX_DELAY = INITIAL_DELAY + 5 * DELAY_STEP;

function RouteComponent() {
  const { sessionId } = Route.useParams();
  const generalInfo = Route.useLoaderData();

  // -------- Animations --------
  const { previous: prevPage } = useHistoryStore();

  // Check if coming from another page
  const shouldAnimate = prevPage === "/servers";
  const navigate = useNavigate({ from: "/servers/$sessionId" });

  // Animations on exit
  const [showBlocks, setShowBlocks] = React.useState(true);

  const back = () => {
    setShowBlocks(false);
  };

  // -------- SSE Part --------
  const esHandle = React.useRef<null | EventSource>(null);
  const [stats, setStats] = React.useState<UpdatableStats>({
    players: generalInfo.players,
    status: generalInfo.status,
    saved: generalInfo.saved,
    logs: generalInfo.logs,
  });

  const connectSSE = () => {
    if (!esHandle.current) {
      esHandle.current = new EventSource(
        import.meta.env.VITE_ENDPOINT_ADDRESS +
          "/sessions/streaming/" +
          sessionId,
        { withCredentials: true },
      );
    }

    esHandle.current.onmessage = (ev) => {
      setStats((prev) => ({ ...JSON.parse(ev.data), logs: prev.logs }));
    };

    esHandle.current.onerror = (ev) => {
      console.log("SSE ERROR!");
      console.log(ev);
    };
  };

  const disconnectSSE = () => {
    if (esHandle.current) {
      esHandle.current.close();
      esHandle.current = null;
    }
  };

  React.useEffect(() => {
    connectSSE();

    return disconnectSSE;
  }, []);

  return (
    <motion.div
      className="w-full min-h-screen overflow-x-hidden"
      initial={{
        backgroundColor: shouldAnimate ? "#f5f5f5" : "#989898",
      }}
      animate={{ backgroundColor: showBlocks ? "#989898" : "#f5f5f5" }}
      transition={{ duration: 0.5 }}
    >
      <Header />
      <HeaderSpacer />
      <div className="w-full flex justify-center items-center mt-15">
        <div className="flex flex-row justify-center gap-10 w-[60vw]">
          <div className="w-full">
            <AnimatePresence>
              {showBlocks && (
                <Animate
                  delay={INITIAL_DELAY}
                  maxDelay={MAX_DELAY}
                  shouldAnimate
                  showBlocks
                >
                  <GameTitle
                    title={generalInfo.title}
                    game={generalInfo.game}
                    version={generalInfo.version}
                    status={stats.status}
                    back={back}
                  />
                </Animate>
              )}
            </AnimatePresence>

            <div className="flex flex-row justify-between items-stretch gap-5">
              <AnimatePresence>
                {showBlocks && (
                  <Animate
                    delay={INITIAL_DELAY + DELAY_STEP}
                    maxDelay={MAX_DELAY}
                    shouldAnimate
                    showBlocks
                  >
                    <ActionPanel
                      status={stats.status}
                      sessionId={sessionId}
                      hasSave={stats.saved}
                      game={generalInfo.game}
                    />
                  </Animate>
                )}
              </AnimatePresence>
              <AnimatePresence>
                {showBlocks && (
                  <Animate
                    delay={INITIAL_DELAY + 2 * DELAY_STEP}
                    optionalStyles="w-full"
                    maxDelay={MAX_DELAY}
                    shouldAnimate
                    showBlocks
                  >
                    <Textarea
                      className={`bg-main-black border-main-white border-4 text-main-yellow font-[Source_Code_Pro] 
                    resize-none text-sm shadow-[5px_5px_1px_rgba(0_0_0_/_1)] w-full h-full`}
                      value={formatLogs(stats.logs)}
                      disabled
                    />
                  </Animate>
                )}
              </AnimatePresence>

              <div className="flex flex-col justify-between items-center gap-5">
                <AnimatePresence>
                  {showBlocks && (
                    <Animate
                      delay={INITIAL_DELAY + 3 * DELAY_STEP}
                      optionalStyles="w-full"
                      maxDelay={MAX_DELAY}
                      shouldAnimate
                      showBlocks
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
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {showBlocks && (
                    <Animate
                      delay={INITIAL_DELAY + 4 * DELAY_STEP}
                      optionalStyles="w-full"
                      maxDelay={MAX_DELAY}
                      shouldAnimate
                      showBlocks
                    >
                      <div className="w-full h-5 bg-main-black border-5 border-x-0 border-main-white shadow-[5px_5px_1px_rgba(0_0_0_/_1)]" />
                    </Animate>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {showBlocks && (
                    <Animate
                      delay={INITIAL_DELAY + 5 * DELAY_STEP}
                      optionalStyles="w-full"
                      maxDelay={MAX_DELAY}
                      shouldAnimate
                      showBlocks
                    >
                      <StatsCard description="created" color="bg-main-yellow">
                        <Text
                          as={"h3"}
                          className="p-4 py-8 text-center text-3xl"
                        >
                          {ServerTime.convertDateToShort(
                            new Date(generalInfo.created_time),
                          )}
                        </Text>
                      </StatsCard>
                    </Animate>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
          <AnimatePresence onExitComplete={() => navigate({ to: "/servers" })}>
            {showBlocks && (
              <Animate
                delay={INITIAL_DELAY + 5 * DELAY_STEP}
                optionalStyles="relative"
                maxDelay={MAX_DELAY}
                shouldAnimate
                showBlocks
              >
                <PlayerCounter
                  players={stats.players}
                  maxPlayers={generalInfo.max_players!}
                  active={true}
                />
              </Animate>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
