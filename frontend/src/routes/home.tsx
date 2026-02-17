import ActivityBlock from "@/components/home/ActivityBlock";
import HorizontalHeading from "@/components/home/HorizontalHeading";
import InfoBlock from "@/components/home/InfoBlock";
import ParticlesBackground from "@/components/animation/ParticlesBackground";
import { AreaChart } from "@/components/retroui/charts/AreaChart";
import Animate from "@/components/servers/id/AnimateBlocks";
import Header from "@/components/structural/Header";
import HeaderSpacer from "@/components/structural/HeaderSpacer";
import type { HomeActivity } from "@/interfaces/activity.interface";
import useHistoryStore from "@/store/historyStore";
import { createFileRoute } from "@tanstack/react-router";
import $api from "@/http/axios-client";
import type { ServersShort } from "@/interfaces/servers.interface";
import React from "react";
import useSseStreaming from "@/hooks/useSseStreaming";
import type { SessionLog } from "@/interfaces/session-logs.interface";

interface IStats {
  players: number;
  serversOnline: number;
  totalServers: number;
  logs?: SessionLog[];
}

async function getGeneralStats() {
  const sessions = (await $api.get("/sessions")).data as ServersShort[];

  const playersOnline = sessions
    .map((s) => s.players)
    .reduce((prev, curr) => prev + curr, 0);
  const serversOnline = sessions.filter((s) => s.status === "online").length;
  const totalServers = sessions.length;

  return { players: playersOnline, serversOnline, totalServers };
}

export const Route = createFileRoute("/home")({
  loader: getGeneralStats,
  component: RouteComponent,
});

const INITIAL_DELAY = 0.3;
const DELAY_STEP = 0.05;
const MAX_DELAY = INITIAL_DELAY + 5 * DELAY_STEP;

function RouteComponent() {
  const { previous: prevPage } = useHistoryStore();

  const statsOnload = Route.useLoaderData();
  const [stats, setStats] = React.useState<IStats>(statsOnload);
  const onSseUpdate = (data: string) => {
    setStats(() => ({ ...JSON.parse(data) }));
  };
  useSseStreaming("/general-data/streaming", onSseUpdate);

  // ---- LOGS ----

  //

  // --------- Template Data ---------
  const chartData = [
    { time: "00:00", players: 1 },
    { time: "06:00", players: 0 },
    { time: "10:00", players: 3 },
    { time: "10:00", players: 0 },
    { time: "14:00", players: 2 },
    { time: "20:00", players: 1 },
  ];

  const activity: HomeActivity[] = [
    {
      time: "14:20",
      sign: ">",
      info: "Backup created for Terraria server “Forests”",
    },
    {
      time: "15:13",
      sign: "-",
      info: "Player x2d3z left Minecraft server “First”",
    },
    {
      time: "15:46",
      sign: "+",
      info: "Player 1urkil joined Factorio server “University Team”",
    },
  ];

  return (
    <>
      <div className="w-screen min-h-screen">
        <Header appear={prevPage === "/auth/login"} />
        <HeaderSpacer />
        <div className="w-full flex justify-center items-center mt-15">
          <div className="w-[60vw] flex flex-col justify-center items-center">
            <Animate
              delay={INITIAL_DELAY}
              maxDelay={MAX_DELAY}
              shouldAnimate
              showBlocks
              optionalStyles="self-start"
            >
              <HorizontalHeading
                title="Dashboard"
                shadow="text-shadow-[4px_0px_1px_rgba(255_204_0_/_1)]"
              />
            </Animate>

            <div className="w-full flex flex-row justify-between items-stretch gap-5 mb-20">
              <Animate
                delay={INITIAL_DELAY + DELAY_STEP}
                maxDelay={MAX_DELAY}
                shouldAnimate
                showBlocks
              >
                <div className="h-full shadow-[5px_5px_1px_rgba(0_0_0_/_1)] border-7 border-main-blue flex items-end bg-[#fcfcfe]">
                  <img src="src/assets/icon.gif" className="max-h-80" />
                </div>
              </Animate>
              <Animate
                delay={INITIAL_DELAY + 2 * DELAY_STEP}
                maxDelay={MAX_DELAY}
                shouldAnimate
                showBlocks
              >
                <div className="shadow-[5px_5px_1px_rgba(0_0_0_/_1)] border-7 border-main-yellow p-3 h-full bg-main-white">
                  <AreaChart
                    index="time"
                    categories={["players"]}
                    data={chartData}
                    className="h-full w-[35vw]"
                  />
                </div>
              </Animate>
              <Animate
                delay={INITIAL_DELAY + 3 * DELAY_STEP}
                maxDelay={MAX_DELAY}
                shouldAnimate
                showBlocks
              >
                <div className="flex flex-col justify-between gap-8">
                  <InfoBlock
                    value={`${stats.serversOnline}/${stats.totalServers}`}
                    subtitle="Servers Online"
                  />
                  <InfoBlock value={stats.players} subtitle="Total Players" />
                </div>
              </Animate>
            </div>

            <Animate
              delay={INITIAL_DELAY + 4 * DELAY_STEP}
              maxDelay={MAX_DELAY}
              shouldAnimate
              showBlocks
              optionalStyles="self-start"
            >
              <HorizontalHeading
                title="Latest Activity:"
                shadow="text-shadow-[4px_0px_1px_rgba(231_111_81_/_1)]"
              />
            </Animate>

            <Animate
              delay={INITIAL_DELAY + 5 * DELAY_STEP}
              maxDelay={MAX_DELAY}
              shouldAnimate
              showBlocks
              optionalStyles="w-full"
            >
              <ActivityBlock activity={activity} />
            </Animate>
          </div>
        </div>
      </div>
      <ParticlesBackground />
    </>
  );
}
